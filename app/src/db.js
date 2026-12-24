'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const { getSeedData } = require('./seed');

const DB_PATH = process.env.DATABASE_PATH || path.join(__dirname, '..', 'data', 'backflip.db');
// Use DELETE journal mode on GCS FUSE mounts (Cloud Run), WAL locally for speed
const JOURNAL_MODE = (process.env.SQLITE_JOURNAL_MODE || 'WAL').toUpperCase();

let db;

function uid(prefix = 'id') {
  return `${prefix}_${crypto.randomBytes(6).toString('hex')}`;
}

function initDb() {
  if (db) return db;
  if (DB_PATH !== ':memory:') {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  }
  db = new DatabaseSync(DB_PATH);
  db.exec(`PRAGMA journal_mode = ${JOURNAL_MODE};`);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA busy_timeout = 5000;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS folders (
      id TEXT PRIMARY KEY,
      source TEXT NOT NULL CHECK(source IN ('personal', 'community')),
      name TEXT NOT NULL,
      parent_id TEXT REFERENCES folders(id) ON DELETE CASCADE,
      owner_handle TEXT NOT NULL DEFAULT 'you',
      owner_name TEXT NOT NULL DEFAULT 'You',
      owner_bio TEXT DEFAULT '',
      visibility TEXT NOT NULL DEFAULT 'private' CHECK(visibility IN ('private', 'unlisted', 'public')),
      topic TEXT DEFAULT 'productivity',
      description TEXT DEFAULT '',
      followers INTEGER NOT NULL DEFAULT 0,
      followed_by_me INTEGER NOT NULL DEFAULT 0,
      spotlight INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      id TEXT PRIMARY KEY,
      folder_id TEXT NOT NULL REFERENCES folders(id) ON DELETE CASCADE,
      source TEXT NOT NULL CHECK(source IN ('personal', 'community')),
      curator_handle TEXT NOT NULL DEFAULT 'you',
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      description TEXT DEFAULT '',
      tags_json TEXT NOT NULL DEFAULT '[]',
      in_daily_routine INTEGER NOT NULL DEFAULT 0,
      flip_count INTEGER NOT NULL DEFAULT 1,
      indexed_text TEXT DEFAULT '',
      index_status TEXT NOT NULL DEFAULT 'seeded',
      indexed_at TEXT,
      saved_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS flipped_community (
      community_bookmark_id TEXT PRIMARY KEY,
      personal_bookmark_id TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE VIRTUAL TABLE IF NOT EXISTS bookmarks_fts USING fts5(
      bookmark_id UNINDEXED,
      source UNINDEXED,
      title,
      tags,
      folder_path,
      description,
      url,
      indexed_text,
      tokenize = 'porter unicode61 remove_diacritics 2'
    );
  `);

  const count = db.prepare('SELECT COUNT(*) AS c FROM folders').get().c;
  if (count === 0) {
    seedDatabase();
  }
  return db;
}

function getFolderPath(folderId) {
  const d = initDb();
  const parts = [];
  let curId = folderId;
  let guard = 0;
  while (curId && guard < 12) {
    const row = d.prepare('SELECT id, name, parent_id, source, owner_handle FROM folders WHERE id = ?').get(curId);
    if (!row) break;
    if (row.source === 'community') {
      parts.unshift(`${row.name} (@${row.owner_handle})`);
      break;
    }
    parts.unshift(row.name);
    curId = row.parent_id;
    guard++;
  }
  return parts.join(' / ') || 'Unfiled';
}

function syncBookmarkFts(bookmarkId) {
  const d = initDb();
  d.prepare('DELETE FROM bookmarks_fts WHERE bookmark_id = ?').run(bookmarkId);
  const bm = d.prepare('SELECT * FROM bookmarks WHERE id = ?').get(bookmarkId);
  if (!bm) return;
  let tagsStr = '';
  try {
    tagsStr = JSON.parse(bm.tags_json || '[]').join(' ');
  } catch {
    tagsStr = '';
  }
  const folderPath = getFolderPath(bm.folder_id);
  d.prepare(`
    INSERT INTO bookmarks_fts (bookmark_id, source, title, tags, folder_path, description, url, indexed_text)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    bm.id,
    bm.source,
    bm.title || '',
    tagsStr,
    folderPath,
    bm.description || '',
    bm.url || '',
    bm.indexed_text || ''
  );
}

function rebuildAllFts() {
  const d = initDb();
  d.exec('DELETE FROM bookmarks_fts');
  const rows = d.prepare('SELECT id FROM bookmarks').all();
  for (const r of rows) {
    syncBookmarkFts(r.id);
  }
}

function seedDatabase() {
  const d = initDb();
  const seed = getSeedData();
  const now = new Date().toISOString();

  d.exec('DELETE FROM flipped_community; DELETE FROM bookmarks; DELETE FROM folders; DELETE FROM bookmarks_fts;');

  const insFolder = d.prepare(`
    INSERT INTO folders (id, source, name, parent_id, owner_handle, owner_name, owner_bio, visibility, topic, description, followers, followed_by_me, spotlight, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insBm = d.prepare(`
    INSERT INTO bookmarks (id, folder_id, source, curator_handle, title, url, description, tags_json, in_daily_routine, flip_count, indexed_text, index_status, indexed_at, saved_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const f of seed.personalFolders) {
    insFolder.run(
      f.id, 'personal', f.name, f.parentId || null, 'you', 'You', '',
      f.visibility || 'private', f.topic || 'productivity', f.description || '',
      f.followers || 0, 0, 0, now
    );
  }

  for (const bm of seed.personalBookmarks) {
    insBm.run(
      bm.id, bm.folderId, 'personal', 'you', bm.title, bm.url, bm.description || '',
      JSON.stringify(bm.tags || []), bm.inDailyRoutine ? 1 : 0, bm.flipCount || 1,
      bm.indexedText || '', 'seeded', bm.savedAt || now, bm.savedAt || now
    );
  }

  for (const cf of seed.communityFolders) {
    insFolder.run(
      cf.id, 'community', cf.title, null, cf.ownerHandle, cf.ownerName, cf.ownerBio || '',
      'public', cf.topic || 'productivity', cf.description || '',
      cf.followers || 0, cf.followedByMe ? 1 : 0, cf.spotlight ? 1 : 0, now
    );
    for (const bm of cf.bookmarks) {
      insBm.run(
        bm.id, cf.id, 'community', bm.curatorHandle || cf.ownerHandle,
        bm.title, bm.url, bm.description || '', JSON.stringify(bm.tags || []),
        0, bm.flipCount || 1, bm.indexedText || '', 'seeded', bm.savedAt || now, bm.savedAt || now
      );
    }
  }

  rebuildAllFts();
}

function rowToBookmark(row) {
  let tags = [];
  try {
    tags = JSON.parse(row.tags_json || '[]');
  } catch {
    tags = [];
  }
  return {
    id: row.id,
    folderId: row.folder_id,
    source: row.source,
    curatorHandle: row.curator_handle,
    title: row.title,
    url: row.url,
    description: row.description || '',
    tags,
    inDailyRoutine: Boolean(row.in_daily_routine),
    flipCount: row.flip_count,
    indexedText: row.indexed_text || '',
    indexStatus: row.index_status || 'seeded',
    indexedAt: row.indexed_at,
    savedAt: row.saved_at
  };
}

function getFullState() {
  const d = initDb();
  const seed = getSeedData();

  const personalFolderRows = d.prepare(`
    SELECT * FROM folders WHERE source = 'personal' ORDER BY created_at ASC, name ASC
  `).all();

  const personalFolders = personalFolderRows.map(r => ({
    id: r.id,
    name: r.name,
    parentId: r.parent_id,
    visibility: r.visibility,
    topic: r.topic,
    description: r.description || '',
    followers: r.followers
  }));

  const personalBookmarks = d.prepare(`
    SELECT * FROM bookmarks WHERE source = 'personal' ORDER BY saved_at DESC
  `).all().map(rowToBookmark);

  const communityFolderRows = d.prepare(`
    SELECT * FROM folders WHERE source = 'community' ORDER BY followers DESC, name ASC
  `).all();

  const communityBookmarksByFolder = new Map();
  const allCommunityBms = d.prepare(`
    SELECT * FROM bookmarks WHERE source = 'community' ORDER BY flip_count DESC, saved_at DESC
  `).all().map(rowToBookmark);

  for (const bm of allCommunityBms) {
    if (!communityBookmarksByFolder.has(bm.folderId)) {
      communityBookmarksByFolder.set(bm.folderId, []);
    }
    communityBookmarksByFolder.get(bm.folderId).push(bm);
  }

  const communityFolders = communityFolderRows.map(r => ({
    id: r.id,
    title: r.name,
    ownerHandle: r.owner_handle,
    ownerName: r.owner_name,
    ownerBio: r.owner_bio || '',
    topic: r.topic,
    description: r.description || '',
    followers: r.followers,
    followedByMe: Boolean(r.followed_by_me),
    spotlight: Boolean(r.spotlight),
    bookmarks: communityBookmarksByFolder.get(r.id) || []
  }));

  const flippedCommunityIds = d.prepare('SELECT community_bookmark_id FROM flipped_community')
    .all()
    .map(r => r.community_bookmark_id);

  return {
    hotTopics: seed.hotTopics,
    personalFolders,
    personalBookmarks,
    communityFolders,
    flippedCommunityIds
  };
}

/**
 * Converts a user's free-text query into a safe FTS5 MATCH query with prefix matching.
 */
function buildFtsQuery(rawQuery) {
  const tokens = String(rawQuery || '')
    .trim()
    .replace(/["'()*:^~]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 0 && !['AND', 'OR', 'NOT', 'NEAR'].includes(t.toUpperCase()));

  if (!tokens.length) return null;
  // Use prefix wildcard on each token so typing "sourd" matches "sourdough"
  return tokens.map(t => `"${t}"*`).join(' ');
}

/**
 * Real SQLite FTS5 BM25-ranked full-text search across title, tags, folder_path,
 * description, url, and indexed_text with Porter stemming & snippet extraction.
 */
function searchBookmarks(rawQuery, scope = 'all', limit = 50) {
  const d = initDb();
  const ftsQuery = buildFtsQuery(rawQuery);
  if (!ftsQuery) return [];

  const scopeClause = scope === 'personal'
    ? "AND bookmarks_fts.source = 'personal'"
    : scope === 'community'
      ? "AND bookmarks_fts.source = 'community'"
      : '';

  // bm25 weights match column order: bookmark_id(0), source(0), title(5.0), tags(3.5), folder_path(2.5), description(2.0), url(1.5), indexed_text(1.2)
  // Note: SQLite bm25() returns more negative numbers for better matches -> ORDER BY rank ASC
  const sql = `
    SELECT
      b.*,
      bookmarks_fts.folder_path AS folder_path,
      bm25(bookmarks_fts, 0.0, 0.0, 5.0, 3.5, 2.5, 2.0, 1.5, 1.2) AS rank,
      snippet(bookmarks_fts, 7, '[[H]]', '[[/H]]', '...', 24) AS body_snippet
    FROM bookmarks_fts
    JOIN bookmarks b ON b.id = bookmarks_fts.bookmark_id
    WHERE bookmarks_fts MATCH ?
    ${scopeClause}
    ORDER BY rank ASC
    LIMIT ?
  `;

  try {
    const rows = d.prepare(sql).all(ftsQuery, limit);
    return rows.map(row => {
      const bm = rowToBookmark(row);
      const bodySnippet = row.body_snippet || '';
      const matchedInFullText = bodySnippet.includes('[[H]]');
      return {
        item: {
          ...bm,
          folderPath: row.folder_path
        },
        rank: row.rank,
        matchedInFullText,
        bodySnippet: matchedInFullText ? bodySnippet : ''
      };
    });
  } catch (err) {
    console.error('FTS5 search error:', err.message);
    return [];
  }
}

function createBookmark(input) {
  const d = initDb();
  const id = uid('bm');
  const now = new Date().toISOString();
  const tags = Array.isArray(input.tags)
    ? input.tags
    : String(input.tags || '').split(',').map(s => s.trim()).filter(Boolean);

  d.prepare(`
    INSERT INTO bookmarks (id, folder_id, source, curator_handle, title, url, description, tags_json, in_daily_routine, flip_count, indexed_text, index_status, indexed_at, saved_at)
    VALUES (?, ?, 'personal', 'you', ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)
  `).run(
    id,
    input.folderId,
    input.title || input.url,
    input.url,
    input.description || '',
    JSON.stringify(tags),
    input.inDailyRoutine ? 1 : 0,
    input.indexedText || '',
    input.indexStatus || (input.indexedText ? 'indexed' : 'pending'),
    input.indexedText ? now : null,
    now
  );

  syncBookmarkFts(id);
  return rowToBookmark(d.prepare('SELECT * FROM bookmarks WHERE id = ?').get(id));
}

function updateBookmark(id, input) {
  const d = initDb();
  const existing = d.prepare("SELECT * FROM bookmarks WHERE id = ? AND source = 'personal'").get(id);
  if (!existing) return null;

  const tags = input.tags !== undefined
    ? (Array.isArray(input.tags) ? input.tags : String(input.tags).split(',').map(s => s.trim()).filter(Boolean))
    : JSON.parse(existing.tags_json || '[]');

  d.prepare(`
    UPDATE bookmarks
    SET folder_id = ?,
        title = ?,
        url = ?,
        description = ?,
        tags_json = ?,
        in_daily_routine = ?,
        indexed_text = ?,
        index_status = ?,
        indexed_at = ?
    WHERE id = ?
  `).run(
    input.folderId ?? existing.folder_id,
    input.title ?? existing.title,
    input.url ?? existing.url,
    input.description ?? existing.description,
    JSON.stringify(tags),
    input.inDailyRoutine !== undefined ? (input.inDailyRoutine ? 1 : 0) : existing.in_daily_routine,
    input.indexedText !== undefined ? input.indexedText : existing.indexed_text,
    input.indexStatus ?? existing.index_status,
    input.indexedAt !== undefined ? input.indexedAt : existing.indexed_at,
    id
  );

  syncBookmarkFts(id);
  return rowToBookmark(d.prepare('SELECT * FROM bookmarks WHERE id = ?').get(id));
}

function deleteBookmark(id) {
  const d = initDb();
  const info = d.prepare("DELETE FROM bookmarks WHERE id = ? AND source = 'personal'").run(id);
  d.prepare('DELETE FROM bookmarks_fts WHERE bookmark_id = ?').run(id);
  return info.changes > 0;
}

function getBookmarkById(id) {
  const d = initDb();
  const row = d.prepare('SELECT * FROM bookmarks WHERE id = ?').get(id);
  return row ? rowToBookmark(row) : null;
}

function createFolder(input) {
  const d = initDb();
  const id = uid('fld');
  const now = new Date().toISOString();
  d.prepare(`
    INSERT INTO folders (id, source, name, parent_id, owner_handle, owner_name, visibility, topic, description, followers, created_at)
    VALUES (?, 'personal', ?, ?, 'you', 'You', ?, ?, ?, 0, ?)
  `).run(
    id,
    input.name,
    input.parentId || null,
    input.visibility || 'private',
    input.topic || 'productivity',
    input.description || '',
    now
  );
  return d.prepare('SELECT * FROM folders WHERE id = ?').get(id);
}

function updateFolder(id, input) {
  const d = initDb();
  const existing = d.prepare("SELECT * FROM folders WHERE id = ? AND source = 'personal'").get(id);
  if (!existing) return null;

  d.prepare(`
    UPDATE folders
    SET name = ?, parent_id = ?, visibility = ?, topic = ?, description = ?
    WHERE id = ?
  `).run(
    input.name ?? existing.name,
    input.parentId !== undefined ? (input.parentId || null) : existing.parent_id,
    input.visibility ?? existing.visibility,
    input.topic ?? existing.topic,
    input.description ?? existing.description,
    id
  );

  // Re-index bookmarks in this folder (and descendants) if folder name/parent changed
  if (input.name !== undefined || input.parentId !== undefined) {
    rebuildAllFts();
  }
  return d.prepare('SELECT * FROM folders WHERE id = ?').get(id);
}

function deleteFolder(id) {
  const d = initDb();
  // Ensure at least one personal folder remains
  const count = d.prepare("SELECT COUNT(*) AS c FROM folders WHERE source = 'personal'").get().c;
  if (count <= 1) {
    throw new Error('Cannot delete your last remaining folder');
  }
  const info = d.prepare("DELETE FROM folders WHERE id = ? AND source = 'personal'").run(id);
  rebuildAllFts();
  return info.changes > 0;
}

function flipCommunityBookmark(communityBookmarkId, targetFolderId) {
  const d = initDb();
  const cbm = d.prepare("SELECT * FROM bookmarks WHERE id = ? AND source = 'community'").get(communityBookmarkId);
  if (!cbm) throw new Error('Community bookmark not found');

  const now = new Date().toISOString();
  const newId = uid('bm');
  d.prepare(`
    INSERT INTO bookmarks (id, folder_id, source, curator_handle, title, url, description, tags_json, in_daily_routine, flip_count, indexed_text, index_status, indexed_at, saved_at)
    VALUES (?, ?, 'personal', 'you', ?, ?, ?, ?, 0, ?, ?, ?, ?, ?)
  `).run(
    newId,
    targetFolderId,
    cbm.title,
    cbm.url,
    cbm.description,
    cbm.tags_json,
    (cbm.flip_count || 0) + 1,
    cbm.indexed_text,
    cbm.index_status,
    cbm.indexed_at,
    now
  );

  d.prepare('UPDATE bookmarks SET flip_count = flip_count + 1 WHERE id = ?').run(communityBookmarkId);
  d.prepare(`
    INSERT OR REPLACE INTO flipped_community (community_bookmark_id, personal_bookmark_id, created_at)
    VALUES (?, ?, ?)
  `).run(communityBookmarkId, newId, now);

  syncBookmarkFts(newId);
  return rowToBookmark(d.prepare('SELECT * FROM bookmarks WHERE id = ?').get(newId));
}

function toggleFollowCommunityFolder(folderId) {
  const d = initDb();
  const f = d.prepare("SELECT * FROM folders WHERE id = ? AND source = 'community'").get(folderId);
  if (!f) return null;
  const nextFollowed = f.followed_by_me ? 0 : 1;
  const nextFollowers = Math.max(0, f.followers + (nextFollowed ? 1 : -1));
  d.prepare('UPDATE folders SET followed_by_me = ?, followers = ? WHERE id = ?').run(nextFollowed, nextFollowers, folderId);
  return { id: folderId, followedByMe: Boolean(nextFollowed), followers: nextFollowers };
}

function cloneCommunityFolder(folderId) {
  const d = initDb();
  const cf = d.prepare("SELECT * FROM folders WHERE id = ? AND source = 'community'").get(folderId);
  if (!cf) throw new Error('Community folder not found');

  const newFolderId = uid('fld');
  const now = new Date().toISOString();
  d.prepare(`
    INSERT INTO folders (id, source, name, parent_id, owner_handle, owner_name, visibility, topic, description, followers, created_at)
    VALUES (?, 'personal', ?, NULL, 'you', 'You', 'private', ?, ?, 0, ?)
  `).run(newFolderId, `${cf.name} (Cloned)`, cf.topic, cf.description, now);

  const bms = d.prepare("SELECT * FROM bookmarks WHERE folder_id = ? AND source = 'community'").all(folderId);
  for (const bm of bms) {
    const newBmId = uid('bm');
    d.prepare(`
      INSERT INTO bookmarks (id, folder_id, source, curator_handle, title, url, description, tags_json, in_daily_routine, flip_count, indexed_text, index_status, indexed_at, saved_at)
      VALUES (?, ?, 'personal', 'you', ?, ?, ?, ?, 0, ?, ?, ?, ?, ?)
    `).run(
      newBmId, newFolderId, bm.title, bm.url, bm.description, bm.tags_json,
      bm.flip_count, bm.indexed_text, bm.index_status, bm.indexed_at, now
    );
    syncBookmarkFts(newBmId);
  }

  return { folderId: newFolderId, count: bms.length, name: `${cf.name} (Cloned)` };
}

function getSharedFolder(folderId) {
  const d = initDb();
  const f = d.prepare("SELECT * FROM folders WHERE id = ? AND visibility IN ('public', 'unlisted')").get(folderId);
  if (!f) return null;
  const bookmarks = d.prepare('SELECT * FROM bookmarks WHERE folder_id = ? ORDER BY saved_at DESC').all(folderId).map(rowToBookmark);
  return {
    id: f.id,
    name: f.name,
    ownerHandle: f.owner_handle,
    ownerName: f.owner_name,
    visibility: f.visibility,
    topic: f.topic,
    description: f.description || '',
    followers: f.followers,
    bookmarks
  };
}

module.exports = {
  initDb,
  seedDatabase,
  getFullState,
  searchBookmarks,
  createBookmark,
  updateBookmark,
  deleteBookmark,
  getBookmarkById,
  createFolder,
  updateFolder,
  deleteFolder,
  flipCommunityBookmark,
  toggleFollowCommunityFolder,
  cloneCommunityFolder,
  getSharedFolder,
  DB_PATH
};
