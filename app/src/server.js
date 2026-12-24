'use strict';

const path = require('node:path');
const express = require('express');
const db = require('./db');
const { fetchAndExtract } = require('./indexer');

const PORT = Number(process.env.PORT || 8080);
const ACCESS_KEY = process.env.BACKFLIP_ACCESS_KEY || '';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '5mb' }));

// Optional simple access-key guard for mutating API routes when deployed publicly
function requireWriteAuth(req, res, next) {
  if (!ACCESS_KEY) return next();
  const provided = req.headers['x-backflip-key'] || req.query.key || '';
  if (provided === ACCESS_KEY) return next();
  return res.status(401).json({ error: 'Unauthorized: missing or invalid x-backflip-key' });
}

// Health check for Google Cloud Run
app.get('/healthz', (_req, res) => {
  res.json({ ok: true, dbPath: db.DB_PATH });
});

// Full application state (personal + community)
app.get('/api/state', (_req, res) => {
  res.json(db.getFullState());
});

// Real SQLite FTS5 BM25 full-text search
app.get('/api/search', (req, res) => {
  const q = String(req.query.q || '').trim();
  const scope = String(req.query.scope || 'all');
  const limit = Math.min(100, Math.max(1, Number(req.query.limit || 50)));
  if (!q) return res.json({ query: '', scope, results: [] });

  const results = db.searchBookmarks(q, scope, limit);
  res.json({ query: q, scope, results });
});

// Live URL preview & readability extractor
app.post('/api/fetch-preview', requireWriteAuth, async (req, res) => {
  const url = String(req.body?.url || '').trim();
  if (!url) return res.status(400).json({ error: 'URL is required' });
  try {
    const extracted = await fetchAndExtract(url);
    res.json(extracted);
  } catch (err) {
    res.status(422).json({ error: err.message || 'Could not fetch URL' });
  }
});

// Bookmarks CRUD + Automatic Live Full-Text Indexing
app.post('/api/bookmarks', requireWriteAuth, async (req, res) => {
  try {
    const body = req.body || {};
    const url = String(body.url || '').trim();
    const folderId = String(body.folderId || '').trim();
    if (!url || !folderId) {
      return res.status(400).json({ error: 'url and folderId are required' });
    }

    let title = String(body.title || '').trim();
    let description = String(body.description || '').trim();
    let indexedText = String(body.indexedText || '').trim();
    let indexStatus = indexedText ? 'indexed' : 'pending';

    // Automatically crawl & full-text index live URL when requested (default: true)
    if (body.autoIndex !== false && !indexedText) {
      try {
        const extracted = await fetchAndExtract(url);
        if (!title) title = extracted.title;
        if (!description) description = extracted.description;
        indexedText = extracted.indexedText;
        indexStatus = 'indexed';
      } catch {
        indexStatus = 'failed';
      }
    }

    const created = db.createBookmark({
      folderId,
      url,
      title: title || url,
      description,
      tags: body.tags || [],
      inDailyRoutine: Boolean(body.inDailyRoutine),
      indexedText,
      indexStatus
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/bookmarks/:id', requireWriteAuth, (req, res) => {
  try {
    const updated = db.updateBookmark(req.params.id, req.body || {});
    if (!updated) return res.status(404).json({ error: 'Bookmark not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/bookmarks/:id', requireWriteAuth, (req, res) => {
  const ok = db.deleteBookmark(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Bookmark not found' });
  res.json({ deleted: true });
});

app.post('/api/bookmarks/:id/reindex', requireWriteAuth, async (req, res) => {
  const existing = db.getBookmarkById(req.params.id);
  if (!existing || existing.source !== 'personal') {
    return res.status(404).json({ error: 'Personal bookmark not found' });
  }
  try {
    const extracted = await fetchAndExtract(existing.url);
    const updated = db.updateBookmark(existing.id, {
      title: existing.title || extracted.title,
      description: existing.description || extracted.description,
      indexedText: extracted.indexedText,
      indexStatus: 'indexed',
      indexedAt: new Date().toISOString()
    });
    res.json(updated);
  } catch (err) {
    db.updateBookmark(existing.id, { indexStatus: 'failed' });
    res.status(422).json({ error: err.message || 'Re-index failed' });
  }
});

// Folders CRUD
app.post('/api/folders', requireWriteAuth, (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    if (!name) return res.status(400).json({ error: 'Folder name is required' });
    const created = db.createFolder({
      name,
      parentId: req.body.parentId || null,
      visibility: req.body.visibility || 'private',
      topic: req.body.topic || 'productivity',
      description: req.body.description || ''
    });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/folders/:id', requireWriteAuth, (req, res) => {
  try {
    const updated = db.updateFolder(req.params.id, req.body || {});
    if (!updated) return res.status(404).json({ error: 'Folder not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/folders/:id', requireWriteAuth, (req, res) => {
  try {
    const ok = db.deleteFolder(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Folder not found' });
    res.json({ deleted: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Community actions: Flip, Follow, Clone
app.post('/api/community/flip', requireWriteAuth, (req, res) => {
  try {
    const { communityBookmarkId, targetFolderId } = req.body || {};
    if (!communityBookmarkId || !targetFolderId) {
      return res.status(400).json({ error: 'communityBookmarkId and targetFolderId are required' });
    }
    const created = db.flipCommunityBookmark(communityBookmarkId, targetFolderId);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/community/follow/:folderId', requireWriteAuth, (req, res) => {
  const result = db.toggleFollowCommunityFolder(req.params.folderId);
  if (!result) return res.status(404).json({ error: 'Community folder not found' });
  res.json(result);
});

app.post('/api/community/clone/:folderId', requireWriteAuth, (req, res) => {
  try {
    const result = db.cloneCommunityFolder(req.params.folderId);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Public shareable folder API
app.get('/api/shared/:folderId', (req, res) => {
  const folder = db.getSharedFolder(req.params.folderId);
  if (!folder) return res.status(404).json({ error: 'Shared folder not found or is private' });
  res.json(folder);
});

// Export Netscape bookmarks.html
app.get('/api/export/html', (_req, res) => {
  const state = db.getFullState();
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  let lines = [
    '<!DOCTYPE NETSCAPE-Bookmark-file-1>',
    '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
    '<TITLE>Backflip Bookmarks</TITLE>',
    '<H1>Backflip Bookmarks</H1>',
    '<DL><p>'
  ];

  for (const f of state.personalFolders) {
    lines.push(`  <DT><H3>${esc(f.name)}</H3>`);
    lines.push('  <DL><p>');
    for (const bm of state.personalBookmarks.filter(b => b.folderId === f.id)) {
      const addDate = Math.floor(new Date(bm.savedAt || Date.now()).getTime() / 1000);
      lines.push(`    <DT><A HREF="${esc(bm.url)}" ADD_DATE="${addDate}">${esc(bm.title)}</A>`);
      if (bm.description) lines.push(`    <DD>${esc(bm.description)}`);
    }
    lines.push('  </DL><p>');
  }
  lines.push('</DL><p>');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="backflip-bookmarks.html"');
  res.send(lines.join('\n'));
});

// Export JSON
app.get('/api/export/json', (_req, res) => {
  const state = db.getFullState();
  res.setHeader('Content-Disposition', 'attachment; filename="backflip-backup.json"');
  res.json({
    exportedAt: new Date().toISOString(),
    personalFolders: state.personalFolders,
    personalBookmarks: state.personalBookmarks
  });
});

// Bulk Import (JSON or parsed Netscape bookmarks array)
app.post('/api/import', requireWriteAuth, (req, res) => {
  try {
    const items = Array.isArray(req.body?.bookmarks) ? req.body.bookmarks : [];
    const targetFolderId = String(req.body?.targetFolderId || '').trim();
    const state = db.getFullState();
    const fallbackFolderId = targetFolderId || (state.personalFolders[0] && state.personalFolders[0].id);
    if (!fallbackFolderId) return res.status(400).json({ error: 'No target folder available' });

    let imported = 0;
    for (const item of items) {
      if (!item || !item.url) continue;
      db.createBookmark({
        folderId: fallbackFolderId,
        url: String(item.url).trim(),
        title: String(item.title || item.url).trim(),
        description: String(item.description || '').trim(),
        tags: item.tags || ['imported'],
        indexedText: String(item.indexedText || '').trim(),
        indexStatus: item.indexedText ? 'indexed' : 'pending'
      });
      imported++;
    }
    res.json({ imported });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Reset demo data
app.post('/api/reset', requireWriteAuth, (_req, res) => {
  db.seedDatabase();
  res.json({ reset: true });
});

// Serve static frontend
const publicDir = path.join(__dirname, '..', 'public');
app.use(express.static(publicDir));

// Support /shared/:folderId and /backflip-it deep links via SPA entry
app.get(['/shared/:folderId', '/backflip-it'], (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

db.initDb();
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backflip server listening on http://localhost:${PORT} (DB: ${db.DB_PATH})`);
});
