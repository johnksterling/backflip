(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     STATE & API CLIENT
     -------------------------------------------------------------------------- */
  let state = {
    hotTopics: [],
    personalFolders: [],
    personalBookmarks: [],
    communityFolders: [],
    flippedCommunityIds: []
  };

  const ui = {
    activeView: 'explore',
    selectedTopic: 'all',
    hotSort: 'flips',
    publicFilter: 'all',
    publicTopic: 'all',
    publicSort: 'followers',
    selectedPersonalFolder: '__all__',
    personalSort: 'newest',
    searchQuery: '',
    searchScope: 'all',
    expandedSnapshotIds: new Set(),
    popoverBookmark: null
  };

  let searchTimer = null;

  async function api(path, options = {}) {
    const res = await fetch(path, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  async function refreshState() {
    state = await api('/api/state');
    renderAll();
  }

  /* --------------------------------------------------------------------------
     HELPERS
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getDomain(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return url || '';
    }
  }

  function getFolderPath(folderId) {
    const parts = [];
    let cur = state.personalFolders.find(f => f.id === folderId);
    let guard = 0;
    while (cur && guard < 10) {
      parts.unshift(cur.name);
      cur = cur.parentId ? state.personalFolders.find(f => f.id === cur.parentId) : null;
      guard++;
    }
    return parts.join(' / ') || 'Unfiled';
  }

  function getDescendantFolderIds(folderId) {
    const ids = [folderId];
    for (const f of state.personalFolders) {
      if (f.parentId === folderId) {
        ids.push(...getDescendantFolderIds(f.id));
      }
    }
    return ids;
  }

  function getBookmarksInPersonalFolder(folderId, includeChildren = true) {
    const ids = includeChildren ? getDescendantFolderIds(folderId) : [folderId];
    return state.personalBookmarks.filter(b => ids.includes(b.folderId));
  }

  function getAllPublicFolders() {
    const ownPublic = state.personalFolders
      .filter(f => f.visibility === 'public')
      .map(f => ({
        id: f.id,
        title: f.name,
        ownerHandle: 'you',
        ownerName: 'You',
        topic: f.topic || 'productivity',
        description: f.description || 'Public folder published from My Backflip.',
        followers: f.followers || 0,
        followedByMe: false,
        isMine: true,
        bookmarks: getBookmarksInPersonalFolder(f.id, true)
      }));
    return [...state.communityFolders.map(cf => ({ ...cf, isMine: false })), ...ownPublic];
  }

  function getAllTrendingBookmarks() {
    const items = [];
    for (const cf of state.communityFolders) {
      for (const bm of cf.bookmarks) {
        items.push({ ...bm, folderId: cf.id, folderTitle: cf.title, topic: cf.topic, ownerHandle: cf.ownerHandle });
      }
    }
    return items;
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  function highlightMatches(text, query) {
    const safe = escapeHtml(text || '');
    const tokens = String(query || '').trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return safe;
    const escaped = tokens.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const re = new RegExp(`(${escaped.join('|')})`, 'gi');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function formatFtsSnippet(rawSnippet) {
    return escapeHtml(rawSnippet || '')
      .replace(/\[\[H\]\]/g, '<mark>')
      .replace(/\[\[\/H\]\]/g, '</mark>');
  }

  function findCommunityBookmarkById(id) {
    for (const cf of state.communityFolders) {
      const found = cf.bookmarks.find(b => b.id === id);
      if (found) return { ...found, folderTitle: cf.title, ownerHandle: cf.ownerHandle };
    }
    return null;
  }

  function buildFolderOptionsHtml(selectedId = '') {
    const roots = state.personalFolders.filter(f => !f.parentId);
    const lines = [];
    function walk(folder, depth) {
      const prefix = depth > 0 ? '\u00A0\u00A0'.repeat(depth) + '↳ ' : '';
      lines.push(`<option value="${escapeHtml(folder.id)}" ${folder.id === selectedId ? 'selected' : ''}>${prefix}${escapeHtml(folder.name)}</option>`);
      for (const child of state.personalFolders.filter(f => f.parentId === folder.id)) {
        walk(child, depth + 1);
      }
    }
    roots.forEach(r => walk(r, 0));
    return lines.join('');
  }

  /* --------------------------------------------------------------------------
     MASTER RENDER
     -------------------------------------------------------------------------- */
  function renderAll() {
    renderNavCounts();
    renderActiveView();
    if (ui.searchQuery.trim()) {
      runLiveSearch();
    }
  }

  function renderNavCounts() {
    const publicFolders = getAllPublicFolders();
    const routineCount = state.personalBookmarks.filter(b => b.inDailyRoutine).length;
    document.getElementById('nav-public-count').textContent = publicFolders.length;
    document.getElementById('nav-personal-count').textContent = state.personalBookmarks.length;
    document.getElementById('nav-routine-count').textContent = routineCount;
  }

  function switchView(viewName) {
    ui.activeView = viewName;
    document.querySelectorAll('.nav-tab').forEach(btn => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });
    document.querySelectorAll('.view-panel').forEach(sec => {
      sec.hidden = sec.dataset.viewPanel !== viewName;
    });
    renderActiveView();
  }

  function renderActiveView() {
    if (ui.activeView === 'explore') renderExploreView();
    else if (ui.activeView === 'public-folders') renderPublicDirectoryView();
    else if (ui.activeView === 'my-backflip') renderMyBackflipView();
    else if (ui.activeView === 'daily-routine') renderDailyRoutineView();
  }

  /* --------------------------------------------------------------------------
     VIEW 1: EXPLORE COMMUNITY
     -------------------------------------------------------------------------- */
  function renderExploreView() {
    const publicFolders = getAllPublicFolders();
    const totalFlips = getAllTrendingBookmarks().reduce((sum, b) => sum + (b.flipCount || 0), 0);

    document.getElementById('community-stats').innerHTML = `
      <div class="stat-pill"><span class="stat-num">${publicFolders.length}</span><span class="stat-label">Public Folders</span></div>
      <div class="stat-pill"><span class="stat-num">${state.personalBookmarks.length}</span><span class="stat-label">My Bookmarks</span></div>
      <div class="stat-pill"><span class="stat-num">${totalFlips.toLocaleString()}</span><span class="stat-label">Community Flips</span></div>
    `;

    document.getElementById('hot-topics-pills').innerHTML = state.hotTopics.map(t => `
      <button type="button" class="topic-pill ${ui.selectedTopic === t.id ? 'is-active' : ''}" data-topic-id="${escapeHtml(t.id)}">
        ${escapeHtml(t.label)}
      </button>
    `).join('');

    let trending = getAllTrendingBookmarks();
    if (ui.selectedTopic !== 'all') {
      trending = trending.filter(b => b.topic === ui.selectedTopic);
    }
    trending.sort((a, b) => ui.hotSort === 'recent'
      ? new Date(b.savedAt) - new Date(a.savedAt)
      : (b.flipCount || 0) - (a.flipCount || 0));

    const hotFeed = document.getElementById('whats-hot-feed');
    if (!trending.length) {
      hotFeed.innerHTML = `<div class="empty-state"><h3>No trending links in this topic</h3></div>`;
    } else {
      hotFeed.innerHTML = trending.map((bm, idx) => {
        const isFlipped = state.flippedCommunityIds.includes(bm.id);
        return `
          <article class="hot-item">
            <div class="hot-rank">${idx + 1}</div>
            <div class="hot-body">
              <div class="bm-title-row">
                <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="bm-title">${escapeHtml(bm.title)}</a>
                <span class="bm-url">${escapeHtml(getDomain(bm.url))}</span>
              </div>
              <p class="bm-desc">${escapeHtml(bm.description)}</p>
              <div class="hot-meta-row">
                <span class="meta-chip">&#128193; ${escapeHtml(bm.folderTitle)}</span>
                <span class="meta-chip">by @${escapeHtml(bm.ownerHandle)}</span>
                <span class="meta-chip">&#128293; ${bm.flipCount} flips</span>
              </div>
            </div>
            <div class="hot-actions">
              <button type="button" class="btn-flip ${isFlipped ? 'is-flipped' : ''}" data-flip-community-id="${escapeHtml(bm.id)}">
                ${isFlipped ? '&#10003; Flipped!' : '+ Flip to My Folders'}
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    const spotlight = state.communityFolders.find(f => f.spotlight) || state.communityFolders[0];
    if (spotlight) {
      document.getElementById('spotlight-card').innerHTML = `
        <div class="panel-header">
          <div class="panel-title-group">
            <span class="panel-badge-purple">Backflip Spotlight</span>
            <h3 class="panel-title">${escapeHtml(spotlight.ownerName)}</h3>
          </div>
        </div>
        <div class="spotlight-body">
          <div class="curator-handle">@${escapeHtml(spotlight.ownerHandle)}</div>
          <p class="spotlight-bio">${escapeHtml(spotlight.ownerBio || spotlight.description)}</p>
          <div class="spotlight-folder-preview">
            <strong>Featured Folder:</strong> ${escapeHtml(spotlight.title)} (${spotlight.bookmarks.length} links &bull; ${spotlight.followers} followers)
          </div>
          <div style="display:flex; gap:8px; margin-top:12px;">
            <button type="button" class="btn btn-purple btn-sm" data-tour-folder="${escapeHtml(spotlight.id)}">&#127916; Tour It!</button>
            <button type="button" class="btn btn-secondary btn-sm" data-follow-folder="${escapeHtml(spotlight.id)}">
              ${spotlight.followedByMe ? '&#10003; Following' : '+ Follow Folder'}
            </button>
          </div>
        </div>
      `;
    }

    const indexedCount = state.personalBookmarks.filter(b => b.indexedText && b.indexedText.length > 0).length;
    document.getElementById('activity-summary-card').innerHTML = `
      <div class="panel-header">
        <div class="panel-title-group">
          <span class="panel-badge-orange">FTS5 Engine</span>
          <h3 class="panel-title">Your Live Full-Text Index</h3>
        </div>
      </div>
      <div class="spotlight-body">
        <p class="spotlight-bio">
          <strong>${indexedCount} / ${state.personalBookmarks.length}</strong> personal bookmarks have indexed full-text snapshots in SQLite FTS5.
          Paste any URL into <strong>+ Backflip It!</strong> to crawl, extract readable text, and search inside the page immediately.
        </p>
      </div>
    `;

    const exploreFolders = publicFolders
      .filter(f => ui.selectedTopic === 'all' || f.topic === ui.selectedTopic)
      .slice(0, 6);
    document.getElementById('explore-folders-grid').innerHTML = exploreFolders.map(renderPublicFolderCard).join('');
  }

  function renderPublicFolderCard(folder) {
    const previewLinks = (folder.bookmarks || []).slice(0, 3);
    return `
      <article class="folder-card">
        <div class="folder-card-top">
          <div>
            <span class="${folder.isMine ? 'badge-yours' : 'badge-topic'}">${folder.isMine ? 'Published by You' : escapeHtml(folder.topic)}</span>
            <h3 class="folder-card-title">${escapeHtml(folder.title)}</h3>
            <div class="folder-card-owner">by @${escapeHtml(folder.ownerHandle)} &bull; ${folder.bookmarks.length} links &bull; ${folder.followers} followers</div>
          </div>
        </div>
        <p class="folder-card-desc">${escapeHtml(folder.description)}</p>
        <ul class="folder-preview-list">
          ${previewLinks.map(b => `
            <li>
              <a href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.title)}</a>
              <span class="preview-domain">${escapeHtml(getDomain(b.url))}</span>
            </li>
          `).join('')}
        </ul>
        <div class="folder-card-actions">
          <button type="button" class="btn btn-purple btn-xs" data-tour-folder="${escapeHtml(folder.id)}">&#127916; Tour It!</button>
          ${folder.isMine
            ? `<button type="button" class="btn btn-secondary btn-xs" data-share-folder="${escapeHtml(folder.id)}">&#128279; Share Link</button>`
            : `<button type="button" class="btn btn-secondary btn-xs" data-follow-folder="${escapeHtml(folder.id)}">${folder.followedByMe ? '&#10003; Following' : '+ Follow'}</button>
               <button type="button" class="btn btn-outline-purple btn-xs" data-clone-folder="${escapeHtml(folder.id)}">Clone Folder</button>`
          }
        </div>
      </article>
    `;
  }

  /* --------------------------------------------------------------------------
     VIEW 2: PUBLIC FOLDERS DIRECTORY
     -------------------------------------------------------------------------- */
  function renderPublicDirectoryView() {
    const topicSelect = document.getElementById('public-topic-filter');
    topicSelect.innerHTML = state.hotTopics.map(t =>
      `<option value="${escapeHtml(t.id)}" ${ui.publicTopic === t.id ? 'selected' : ''}>${escapeHtml(t.label)}</option>`
    ).join('');

    let folders = getAllPublicFolders();
    if (ui.publicFilter === 'following') folders = folders.filter(f => f.followedByMe);
    else if (ui.publicFilter === 'mine') folders = folders.filter(f => f.isMine);

    if (ui.publicTopic !== 'all') folders = folders.filter(f => f.topic === ui.publicTopic);

    if (ui.publicSort === 'links') folders.sort((a, b) => b.bookmarks.length - a.bookmarks.length);
    else folders.sort((a, b) => (b.followers || 0) - (a.followers || 0));

    const grid = document.getElementById('public-directory-grid');
    grid.innerHTML = folders.length
      ? folders.map(renderPublicFolderCard).join('')
      : `<div class="empty-state"><h3>No public folders match this filter</h3></div>`;
  }

  /* --------------------------------------------------------------------------
     VIEW 3: MY BACKFLIP
     -------------------------------------------------------------------------- */
  function renderMyBackflipView() {
    const publicCount = state.personalFolders.filter(f => f.visibility === 'public').length;
    const routineCount = state.personalBookmarks.filter(b => b.inDailyRoutine).length;

    document.getElementById('sidebar-all-count').textContent = state.personalBookmarks.length;
    document.getElementById('sidebar-routine-count').textContent = routineCount;
    document.getElementById('sidebar-public-count').textContent = publicCount;

    document.querySelectorAll('.sidebar-special-item').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.folderSelect === ui.selectedPersonalFolder);
    });

    // Folder tree
    const treeEl = document.getElementById('personal-folder-tree');
    const roots = state.personalFolders.filter(f => !f.parentId);
    function renderNode(folder, depth) {
      const count = getBookmarksInPersonalFolder(folder.id, true).length;
      const visIcon = folder.visibility === 'public' ? '🌐' : folder.visibility === 'unlisted' ? '🔗' : '🔒';
      const children = state.personalFolders.filter(f => f.parentId === folder.id);
      return `
        <button type="button" class="folder-tree-item ${ui.selectedPersonalFolder === folder.id ? 'is-active' : ''}"
                style="padding-left:${10 + depth * 16}px"
                data-folder-select="${escapeHtml(folder.id)}">
          <span class="folder-tree-name">&#128193; ${escapeHtml(folder.name)}</span>
          <span class="folder-tree-meta">${visIcon} <span class="sidebar-badge">${count}</span></span>
        </button>
        ${children.map(c => renderNode(c, depth + 1)).join('')}
      `;
    }
    treeEl.innerHTML = roots.map(r => renderNode(r, 0)).join('');

    // Following list
    const following = state.communityFolders.filter(f => f.followedByMe);
    document.getElementById('sidebar-following-count').textContent = following.length;
    document.getElementById('sidebar-following-list').innerHTML = following.length
      ? following.map(f => `
          <button type="button" class="sidebar-following-item" data-tour-folder="${escapeHtml(f.id)}">
            <span>&#128193; ${escapeHtml(f.title)}</span>
            <span class="sidebar-badge">${f.bookmarks.length}</span>
          </button>
        `).join('')
      : `<div style="font-size:12px; color:var(--bf-text-muted); padding:4px 8px;">Not following any folders yet.</div>`;

    // Workspace header & filtered bookmarks
    let bookmarks = [];
    let headerHtml = '';
    const sel = ui.selectedPersonalFolder;

    if (sel === '__all__') {
      bookmarks = [...state.personalBookmarks];
      headerHtml = `<div><h1 class="workspace-title">&#128218; All Bookmarks</h1><p class="workspace-desc">Every personal bookmark in your SQLite FTS5 directory.</p></div>`;
    } else if (sel === '__routine__') {
      bookmarks = state.personalBookmarks.filter(b => b.inDailyRoutine);
      headerHtml = `<div><h1 class="workspace-title">&#9749; My Daily Routine</h1><p class="workspace-desc">Sites pinned for your morning launchpad.</p></div>`;
    } else if (sel === '__public__') {
      const pubIds = state.personalFolders.filter(f => f.visibility === 'public').map(f => f.id);
      bookmarks = state.personalBookmarks.filter(b => pubIds.includes(b.folderId));
      headerHtml = `<div><h1 class="workspace-title">&#127760; My Public Folders</h1><p class="workspace-desc">Bookmarks visible in the Backflip Public Directory.</p></div>`;
    } else {
      const folder = state.personalFolders.find(f => f.id === sel);
      if (!folder) {
        ui.selectedPersonalFolder = '__all__';
        return renderMyBackflipView();
      }
      bookmarks = getBookmarksInPersonalFolder(folder.id, true);
      headerHtml = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; width:100%;">
          <div>
            <h1 class="workspace-title">&#128193; ${escapeHtml(getFolderPath(folder.id))}</h1>
            <p class="workspace-desc">${escapeHtml(folder.description || 'Personal bookmark folder')}</p>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <select class="compact-select" data-folder-vis="${escapeHtml(folder.id)}" aria-label="Folder visibility">
              <option value="private" ${folder.visibility === 'private' ? 'selected' : ''}>🔒 Private</option>
              <option value="unlisted" ${folder.visibility === 'unlisted' ? 'selected' : ''}>🔗 Unlisted Link</option>
              <option value="public" ${folder.visibility === 'public' ? 'selected' : ''}>🌐 Public Directory</option>
            </select>
            ${folder.visibility !== 'private' ? `<button type="button" class="btn btn-purple btn-xs" data-share-folder="${escapeHtml(folder.id)}">&#128279; Share</button>` : ''}
            <button type="button" class="btn btn-secondary btn-xs" data-edit-folder="${escapeHtml(folder.id)}">Edit</button>
            <button type="button" class="btn btn-secondary btn-xs" data-delete-folder="${escapeHtml(folder.id)}">Delete</button>
          </div>
        </div>
      `;
    }

    document.getElementById('workspace-header').innerHTML = headerHtml;

    if (ui.personalSort === 'alpha') bookmarks.sort((a, b) => a.title.localeCompare(b.title));
    else if (ui.personalSort === 'flips') bookmarks.sort((a, b) => (b.flipCount || 0) - (a.flipCount || 0));
    else bookmarks.sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));

    document.getElementById('workspace-bookmark-count').textContent = `${bookmarks.length} bookmark${bookmarks.length === 1 ? '' : 's'}`;

    const listEl = document.getElementById('personal-bookmarks-list');
    if (!bookmarks.length) {
      listEl.innerHTML = `<div class="empty-state"><h3>No bookmarks here yet</h3><p>Click <strong>+ Add Bookmark</strong> or <strong>+ Backflip It!</strong> to save and full-text index a webpage.</p></div>`;
      return;
    }

    listEl.innerHTML = bookmarks.map(bm => {
      const expanded = ui.expandedSnapshotIds.has(bm.id);
      const hasIndex = bm.indexedText && bm.indexedText.trim().length > 0;
      const statusBadge = hasIndex
        ? `<span class="meta-chip" style="color:var(--bf-purple); font-weight:700;">&#10003; FTS5 Indexed (${bm.indexedText.length.toLocaleString()} chars)</span>`
        : `<span class="meta-chip">Not indexed yet</span>`;

      return `
        <article class="personal-bm-card">
          <div class="personal-bm-main">
            <div class="bm-title-row">
              <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="bm-title">${escapeHtml(bm.title)}</a>
              <span class="bm-url">${escapeHtml(getDomain(bm.url))}</span>
            </div>
            ${bm.description ? `<p class="bm-desc">${escapeHtml(bm.description)}</p>` : ''}
            <div class="hot-meta-row" style="margin-top:6px;">
              <span class="meta-chip">&#128193; ${escapeHtml(getFolderPath(bm.folderId))}</span>
              ${(bm.tags || []).map(t => `<span class="tag-pill">#${escapeHtml(t)}</span>`).join('')}
              ${statusBadge}
            </div>
            ${expanded ? `
              <div class="search-snippet" style="margin-top:10px; max-height:180px; overflow:auto;">
                <strong>Indexed Page Snapshot:</strong><br>
                ${escapeHtml(bm.indexedText || 'No cached full text yet. Click Re-index Page to crawl this URL.')}
              </div>
            ` : ''}
          </div>
          <div class="personal-bm-actions">
            <button type="button" class="btn btn-secondary btn-xs" data-toggle-routine="${escapeHtml(bm.id)}" title="Toggle Daily Routine">
              ${bm.inDailyRoutine ? '&#9733; Routine' : '&#9734; Routine'}
            </button>
            <button type="button" class="btn btn-secondary btn-xs" data-toggle-snapshot="${escapeHtml(bm.id)}">
              ${expanded ? 'Hide Text' : 'Full Text'}
            </button>
            <button type="button" class="btn btn-outline-purple btn-xs" data-reindex-bm="${escapeHtml(bm.id)}">&#8635; Re-index</button>
            <button type="button" class="btn btn-secondary btn-xs" data-edit-bookmark="${escapeHtml(bm.id)}">Edit</button>
            <button type="button" class="btn btn-secondary btn-xs" data-delete-bookmark="${escapeHtml(bm.id)}">&times;</button>
          </div>
        </article>
      `;
    }).join('');
  }

  /* --------------------------------------------------------------------------
     VIEW 4: MY DAILY ROUTINE
     -------------------------------------------------------------------------- */
  function renderDailyRoutineView() {
    const routine = state.personalBookmarks.filter(b => b.inDailyRoutine);
    const grid = document.getElementById('daily-routine-grid');
    if (!routine.length) {
      grid.innerHTML = `<div class="empty-state"><h3>Your Daily Routine is empty</h3><p>Pin bookmarks with the &#9734; Routine button in My Backflip.</p></div>`;
      return;
    }
    grid.innerHTML = routine.map(bm => `
      <article class="routine-card">
        <div class="bm-title-row">
          <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="bm-title">${escapeHtml(bm.title)}</a>
        </div>
        <div class="bm-url">${escapeHtml(getDomain(bm.url))}</div>
        <p class="bm-desc">${escapeHtml(bm.description)}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px;">
          <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-orange btn-xs">Open Site &rarr;</a>
          <button type="button" class="btn btn-secondary btn-xs" data-toggle-routine="${escapeHtml(bm.id)}">Remove</button>
        </div>
      </article>
    `).join('');
  }

  /* --------------------------------------------------------------------------
     LIVE SQLITE FTS5 FULL-TEXT SEARCH
     -------------------------------------------------------------------------- */
  async function runLiveSearch() {
    const q = ui.searchQuery.trim();
    const section = document.getElementById('search-results-section');
    const clearBtn = document.getElementById('search-clear');

    if (!q) {
      section.hidden = true;
      clearBtn.hidden = true;
      return;
    }

    clearBtn.hidden = false;
    section.hidden = false;

    try {
      const data = await api(`/api/search?q=${encodeURIComponent(q)}&scope=${encodeURIComponent(ui.searchScope)}`);
      const results = data.results || [];
      document.getElementById('search-results-title').textContent =
        `${results.length} FTS5 result${results.length === 1 ? '' : 's'} for "${q}"`;

      const list = document.getElementById('search-results-list');
      if (!results.length) {
        list.innerHTML = `<div class="empty-state"><h3>No matches found</h3><p>Try another term (for example: <code>porter</code>, <code>sourdough</code>, <code>memex</code>, <code>transformer</code>, or words from any URL you've Backflipped).</p></div>`;
        return;
      }

      list.innerHTML = results.map(({ item, matchedInFullText, bodySnippet }) => {
        const isPersonal = item.source === 'personal';
        const isFlipped = !isPersonal && state.flippedCommunityIds.includes(item.id);

        return `
          <article class="search-result-card ${isPersonal ? 'is-personal' : ''}">
            <div style="min-width:0; flex:1;">
              <div class="search-result-meta">
                <span class="${isPersonal ? 'badge-yours' : 'badge-topic'}">${isPersonal ? 'My Backflip' : 'Community'}</span>
                <span>&#128193; ${highlightMatches(item.folderPath, q)}</span>
                ${matchedInFullText ? `<span style="color:var(--bf-purple); font-weight:700;">&#128196; Full-text match</span>` : ''}
              </div>
              <div class="bm-title-row">
                <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="bm-title">${highlightMatches(item.title, q)}</a>
                <span class="bm-url">${highlightMatches(getDomain(item.url), q)}</span>
              </div>
              <p class="bm-desc" style="margin:4px 0 0;">${highlightMatches(item.description || '', q)}</p>
              ${bodySnippet ? `<div class="search-snippet"><strong>Indexed page text:</strong> ${formatFtsSnippet(bodySnippet)}</div>` : ''}
            </div>
            <div>
              ${isPersonal
                ? `<button type="button" class="btn btn-secondary btn-xs" data-edit-bookmark="${escapeHtml(item.id)}">Edit</button>`
                : `<button type="button" class="btn-flip ${isFlipped ? 'is-flipped' : ''}" data-flip-community-id="${escapeHtml(item.id)}">
                    ${isFlipped ? '&#10003; Flipped!' : '+ Flip to My Folders'}
                  </button>`
              }
            </div>
          </article>
        `;
      }).join('');
    } catch (err) {
      showToast(`Search error: ${err.message}`);
    }
  }

  /* --------------------------------------------------------------------------
     MODALS & POPOVERS
     -------------------------------------------------------------------------- */
  function openModal(title, bodyHtml) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-backdrop').hidden = false;
  }

  function closeModal() {
    document.getElementById('modal-backdrop').hidden = true;
    document.getElementById('modal-body').innerHTML = '';
  }

  function openFlipPopover(communityBookmarkId, triggerEl) {
    const bm = findCommunityBookmarkById(communityBookmarkId);
    if (!bm) return;
    ui.popoverBookmark = bm;
    const pop = document.getElementById('flip-popover');
    document.getElementById('flip-popover-target').textContent = bm.title;
    document.getElementById('flip-folder-select').innerHTML = buildFolderOptionsHtml(state.personalFolders[0]?.id || '');
    document.getElementById('flip-new-folder').value = '';
    document.getElementById('flip-daily-routine').checked = false;

    const rect = triggerEl.getBoundingClientRect();
    pop.hidden = false;
    const top = Math.min(window.innerHeight - 320, rect.bottom + 8);
    const left = Math.max(12, Math.min(window.innerWidth - 330, rect.right - 310));
    pop.style.top = `${Math.max(12, top)}px`;
    pop.style.left = `${left}px`;
  }

  function closeFlipPopover() {
    document.getElementById('flip-popover').hidden = true;
    ui.popoverBookmark = null;
  }

  function openBackflipItModal(prefillUrl = '', prefillTitle = '') {
    const origin = window.location.origin;
    const bookmarkletCode = `javascript:(function(){window.open('${origin}/backflip-it?url='+encodeURIComponent(location.href)+'&title='+encodeURIComponent(document.title),'_blank','width=620,height=720');})();`;

    openModal('Backflip It! — Save & Full-Text Index Any Page', `
      <div style="background:var(--bf-cream); border:1px solid var(--bf-yellow); border-radius:8px; padding:10px 12px; margin-bottom:14px; font-size:13px;">
        <strong>Real Browser Bookmarklet:</strong> Drag this button to your bookmarks bar to Backflip any site on the web:
        <div style="margin-top:8px;">
          <a href="${escapeHtml(bookmarkletCode)}" class="btn btn-orange btn-xs" onclick="return false;" title="Drag me to your bookmarks bar!">&#9889; Backflip It!</a>
        </div>
      </div>

      <form id="backflip-it-form" style="display:flex; flex-direction:column; gap:10px;">
        <div>
          <label class="field-label" for="bf-url">Webpage URL *</label>
          <div style="display:flex; gap:8px;">
            <input type="url" id="bf-url" class="field-input" required placeholder="https://example.com/article" value="${escapeHtml(prefillUrl)}" style="flex:1;">
            <button type="button" class="btn btn-purple btn-sm" id="btn-fetch-preview">Fetch &amp; Preview</button>
          </div>
          <div id="bf-fetch-status" style="font-size:12px; color:var(--bf-text-muted); margin-top:4px;">
            Saving automatically crawls the page and indexes its readable text into SQLite FTS5.
          </div>
        </div>

        <div>
          <label class="field-label" for="bf-title">Title (auto-filled if blank)</label>
          <input type="text" id="bf-title" class="field-input" placeholder="Page title" value="${escapeHtml(prefillTitle)}">
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <div>
            <label class="field-label" for="bf-folder">Folder</label>
            <select id="bf-folder" class="field-input">${buildFolderOptionsHtml(state.personalFolders[0]?.id || '')}</select>
          </div>
          <div>
            <label class="field-label" for="bf-tags">Tags (comma-separated)</label>
            <input type="text" id="bf-tags" class="field-input" placeholder="reading, tech">
          </div>
        </div>

        <div>
          <label class="field-label" for="bf-desc">Notes / Description</label>
          <textarea id="bf-desc" class="field-input" rows="2" placeholder="Why did you save this page?"></textarea>
        </div>

        <div>
          <label class="field-label" for="bf-indexed-text">Extracted Full-Text Preview (optional override)</label>
          <textarea id="bf-indexed-text" class="field-input" rows="3" placeholder="Leave blank to auto-crawl & index on save, or click Fetch & Preview above..."></textarea>
        </div>

        <label class="checkbox-row">
          <input type="checkbox" id="bf-routine">
          <span>Pin to <strong>My Daily Routine</strong></span>
        </label>

        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:6px;">
          <button type="button" class="btn btn-secondary" onclick="document.getElementById('modal-close').click()">Cancel</button>
          <button type="submit" class="btn btn-orange" id="btn-bf-submit">Backflip &amp; Index Page</button>
        </div>
      </form>
    `);

    const fetchBtn = document.getElementById('btn-fetch-preview');
    const statusEl = document.getElementById('bf-fetch-status');

    async function doFetchPreview() {
      const urlVal = document.getElementById('bf-url').value.trim();
      if (!urlVal) return;
      fetchBtn.disabled = true;
      fetchBtn.textContent = 'Fetching...';
      statusEl.textContent = 'Crawling page & extracting readable full text...';
      try {
        const preview = await api('/api/fetch-preview', {
          method: 'POST',
          body: JSON.stringify({ url: urlVal })
        });
        if (!document.getElementById('bf-title').value.trim() && preview.title) {
          document.getElementById('bf-title').value = preview.title;
        }
        if (!document.getElementById('bf-desc').value.trim() && preview.description) {
          document.getElementById('bf-desc').value = preview.description;
        }
        document.getElementById('bf-indexed-text').value = preview.indexedText || '';
        statusEl.textContent = `Extracted ${(preview.indexedText || '').length.toLocaleString()} characters of readable text!`;
      } catch (err) {
        statusEl.textContent = `Preview failed (${err.message}). You can still save the bookmark!`;
      } finally {
        fetchBtn.disabled = false;
        fetchBtn.textContent = 'Fetch & Preview';
      }
    }

    fetchBtn.addEventListener('click', doFetchPreview);
    if (prefillUrl) doFetchPreview();

    document.getElementById('backflip-it-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('btn-bf-submit');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Indexing & Saving...';
      try {
        const created = await api('/api/bookmarks', {
          method: 'POST',
          body: JSON.stringify({
            url: document.getElementById('bf-url').value.trim(),
            title: document.getElementById('bf-title').value.trim(),
            folderId: document.getElementById('bf-folder').value,
            tags: document.getElementById('bf-tags').value,
            description: document.getElementById('bf-desc').value.trim(),
            indexedText: document.getElementById('bf-indexed-text').value.trim(),
            inDailyRoutine: document.getElementById('bf-routine').checked,
            autoIndex: true
          })
        });
        closeModal();
        await refreshState();
        const chars = (created.indexedText || '').length;
        showToast(chars > 0 ? `Backflipped & indexed ${chars.toLocaleString()} chars!` : 'Bookmark saved!');
      } catch (err) {
        showToast(`Error: ${err.message}`);
        submitBtn.disabled = false;
        submitBtn.textContent = 'Backflip & Index Page';
      }
    });
  }

  function openBookmarkEditorModal(bookmarkId = null, presetRoutine = false) {
    const bm = bookmarkId ? state.personalBookmarks.find(b => b.id === bookmarkId) : null;
    if (!bm) return openBackflipItModal('', '');

    openModal('Edit Bookmark', `
      <form id="edit-bm-form" style="display:flex; flex-direction:column; gap:10px;">
        <div>
          <label class="field-label" for="eb-title">Title *</label>
          <input type="text" id="eb-title" class="field-input" required value="${escapeHtml(bm.title)}">
        </div>
        <div>
          <label class="field-label" for="eb-url">URL *</label>
          <input type="url" id="eb-url" class="field-input" required value="${escapeHtml(bm.url)}">
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <div>
            <label class="field-label" for="eb-folder">Folder</label>
            <select id="eb-folder" class="field-input">${buildFolderOptionsHtml(bm.folderId)}</select>
          </div>
          <div>
            <label class="field-label" for="eb-tags">Tags</label>
            <input type="text" id="eb-tags" class="field-input" value="${escapeHtml((bm.tags || []).join(', '))}">
          </div>
        </div>
        <div>
          <label class="field-label" for="eb-desc">Description / Notes</label>
          <textarea id="eb-desc" class="field-input" rows="2">${escapeHtml(bm.description)}</textarea>
        </div>
        <div>
          <label class="field-label" for="eb-text">Indexed Full Text (SQLite FTS5)</label>
          <textarea id="eb-text" class="field-input" rows="4">${escapeHtml(bm.indexedText)}</textarea>
        </div>
        <label class="checkbox-row">
          <input type="checkbox" id="eb-routine" ${bm.inDailyRoutine || presetRoutine ? 'checked' : ''}>
          <span>Pin to <strong>My Daily Routine</strong></span>
        </label>
        <div style="display:flex; justify-content:flex-end; gap:8px;">
          <button type="button" class="btn btn-secondary" onclick="document.getElementById('modal-close').click()">Cancel</button>
          <button type="submit" class="btn btn-orange">Save Changes</button>
        </div>
      </form>
    `);

    document.getElementById('edit-bm-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await api(`/api/bookmarks/${encodeURIComponent(bm.id)}`, {
          method: 'PUT',
          body: JSON.stringify({
            title: document.getElementById('eb-title').value.trim(),
            url: document.getElementById('eb-url').value.trim(),
            folderId: document.getElementById('eb-folder').value,
            tags: document.getElementById('eb-tags').value,
            description: document.getElementById('eb-desc').value.trim(),
            indexedText: document.getElementById('eb-text').value.trim(),
            inDailyRoutine: document.getElementById('eb-routine').checked
          })
        });
        closeModal();
        await refreshState();
        showToast('Bookmark updated & FTS5 index refreshed.');
      } catch (err) {
        showToast(`Error: ${err.message}`);
      }
    });
  }

  function openFolderEditorModal(folderId = null) {
    const folder = folderId ? state.personalFolders.find(f => f.id === folderId) : null;
    const parentChoices = state.personalFolders.filter(f => !folder || f.id !== folder.id);

    openModal(folder ? 'Edit Folder' : 'Create New Folder', `
      <form id="folder-editor-form" style="display:flex; flex-direction:column; gap:10px;">
        <div>
          <label class="field-label" for="fe-name">Folder Name *</label>
          <input type="text" id="fe-name" class="field-input" required value="${escapeHtml(folder?.name || '')}" placeholder="e.g., Cloud Run & SQLite">
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <div>
            <label class="field-label" for="fe-parent">Parent Folder</label>
            <select id="fe-parent" class="field-input">
              <option value="">(Top-level folder)</option>
              ${parentChoices.map(p => `<option value="${escapeHtml(p.id)}" ${folder?.parentId === p.id ? 'selected' : ''}>${escapeHtml(getFolderPath(p.id))}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="field-label" for="fe-vis">Visibility</label>
            <select id="fe-vis" class="field-input">
              <option value="private" ${(!folder || folder.visibility === 'private') ? 'selected' : ''}>🔒 Private</option>
              <option value="unlisted" ${folder?.visibility === 'unlisted' ? 'selected' : ''}>🔗 Unlisted Link</option>
              <option value="public" ${folder?.visibility === 'public' ? 'selected' : ''}>🌐 Public Directory</option>
            </select>
          </div>
        </div>
        <div>
          <label class="field-label" for="fe-topic">Topic</label>
          <select id="fe-topic" class="field-input">
            ${state.hotTopics.filter(t => t.id !== 'all').map(t => `<option value="${escapeHtml(t.id)}" ${folder?.topic === t.id ? 'selected' : ''}>${escapeHtml(t.label)}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="field-label" for="fe-desc">Description</label>
          <textarea id="fe-desc" class="field-input" rows="2">${escapeHtml(folder?.description || '')}</textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px;">
          <button type="button" class="btn btn-secondary" onclick="document.getElementById('modal-close').click()">Cancel</button>
          <button type="submit" class="btn btn-purple">${folder ? 'Save Folder' : 'Create Folder'}</button>
        </div>
      </form>
    `);

    document.getElementById('folder-editor-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('fe-name').value.trim(),
        parentId: document.getElementById('fe-parent').value || null,
        visibility: document.getElementById('fe-vis').value,
        topic: document.getElementById('fe-topic').value,
        description: document.getElementById('fe-desc').value.trim()
      };
      try {
        if (folder) {
          await api(`/api/folders/${encodeURIComponent(folder.id)}`, { method: 'PUT', body: JSON.stringify(payload) });
          showToast('Folder updated.');
        } else {
          const created = await api('/api/folders', { method: 'POST', body: JSON.stringify(payload) });
          ui.selectedPersonalFolder = created.id;
          showToast(`Created folder "${payload.name}".`);
        }
        closeModal();
        await refreshState();
      } catch (err) {
        showToast(`Error: ${err.message}`);
      }
    });
  }

  function openTourModal(folderId) {
    const folder = getAllPublicFolders().find(f => f.id === folderId);
    if (!folder) return;
    let idx = 0;

    function renderTour() {
      const bm = folder.bookmarks[idx];
      if (!bm) {
        openModal(`Tour It! — ${folder.title}`, `<p>This folder has no bookmarks yet.</p>`);
        return;
      }
      openModal(`Tour It! — ${folder.title} (${idx + 1} of ${folder.bookmarks.length})`, `
        <div style="background:var(--bf-cream); border:1px solid var(--bf-yellow); border-radius:8px; padding:14px;">
          <div style="font-size:12px; color:var(--bf-purple); font-weight:700;">Curated by @${escapeHtml(folder.ownerHandle)}</div>
          <h3 style="margin:6px 0;"><a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="bm-title">${escapeHtml(bm.title)}</a></h3>
          <div class="bm-url" style="margin-bottom:8px;">${escapeHtml(bm.url)}</div>
          <p style="margin:0 0 10px;">${escapeHtml(bm.description)}</p>
          ${bm.indexedText ? `<div class="search-snippet"><strong>Indexed Excerpt:</strong> ${escapeHtml(bm.indexedText.slice(0, 320))}...</div>` : ''}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px;">
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-secondary btn-sm" id="tour-prev" ${idx === 0 ? 'disabled' : ''}>&larr; Prev</button>
            <button type="button" class="btn btn-secondary btn-sm" id="tour-next" ${idx >= folder.bookmarks.length - 1 ? 'disabled' : ''}>Next &rarr;</button>
          </div>
          <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-orange btn-sm">Open Site &rarr;</a>
        </div>
      `);
      document.getElementById('tour-prev')?.addEventListener('click', () => { idx--; renderTour(); });
      document.getElementById('tour-next')?.addEventListener('click', () => { idx++; renderTour(); });
    }
    renderTour();
  }

  function openShareFolderModal(folderId) {
    const folder = state.personalFolders.find(f => f.id === folderId);
    if (!folder) return;
    const shareUrl = `${window.location.origin}/shared/${encodeURIComponent(folder.id)}`;
    openModal(`Share Folder — ${folder.name}`, `
      <p style="margin-top:0;">Anyone with this URL can browse your <strong>${escapeHtml(folder.visibility)}</strong> folder:</p>
      <div style="display:flex; gap:8px; margin-bottom:14px;">
        <input type="text" id="share-url-input" class="field-input" readonly value="${escapeHtml(shareUrl)}" style="flex:1;">
        <button type="button" class="btn btn-purple btn-sm" id="btn-copy-share">Copy Link</button>
      </div>
      <div style="font-size:12px; color:var(--bf-text-muted);">
        Direct JSON endpoint: <code>/api/shared/${escapeHtml(folder.id)}</code>
      </div>
    `);
    document.getElementById('btn-copy-share').addEventListener('click', () => {
      navigator.clipboard?.writeText(shareUrl);
      showToast('Share link copied!');
    });
  }

  function openImportExportModal() {
    openModal('Import & Export Bookmarks', `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
        <div style="border:1px solid #ddd; border-radius:8px; padding:12px;">
          <h3 style="margin-top:0;">Export Your Library</h3>
          <p style="font-size:13px; color:var(--bf-text-muted);">Zero lock-in: download standard Netscape HTML or full JSON backup.</p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <a href="/api/export/html" class="btn btn-purple btn-sm" style="text-align:center;">Download Netscape bookmarks.html</a>
            <a href="/api/export/json" class="btn btn-secondary btn-sm" style="text-align:center;">Download JSON Backup</a>
          </div>
        </div>
        <div style="border:1px solid #ddd; border-radius:8px; padding:12px;">
          <h3 style="margin-top:0;">Import Bookmarks</h3>
          <p style="font-size:13px; color:var(--bf-text-muted);">Upload a browser <code>bookmarks.html</code> or Backflip JSON file.</p>
          <input type="file" id="import-file-input" accept=".html,.htm,.json" class="field-input">
        </div>
      </div>
    `);

    document.getElementById('import-file-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const text = await file.text();
      let bookmarks = [];
      if (file.name.endsWith('.json')) {
        const parsed = JSON.parse(text);
        bookmarks = parsed.personalBookmarks || parsed.bookmarks || [];
      } else {
        const doc = new DOMParser().parseFromString(text, 'text/html');
        bookmarks = Array.from(doc.querySelectorAll('a[href]')).map(a => ({
          url: a.getAttribute('href'),
          title: a.textContent.trim() || a.getAttribute('href')
        })).filter(b => /^https?:\/\//i.test(b.url));
      }
      try {
        const res = await api('/api/import', {
          method: 'POST',
          body: JSON.stringify({ bookmarks, targetFolderId: state.personalFolders[0]?.id })
        });
        closeModal();
        await refreshState();
        showToast(`Imported ${res.imported} bookmarks!`);
      } catch (err) {
        showToast(`Import failed: ${err.message}`);
      }
    });
  }

  /* --------------------------------------------------------------------------
     EVENT BINDINGS
     -------------------------------------------------------------------------- */
  function bindEvents() {
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.getElementById('brand-home-link').addEventListener('click', (e) => {
      e.preventDefault();
      switchView('explore');
    });
    document.getElementById('btn-see-all-public').addEventListener('click', () => switchView('public-folders'));
    document.getElementById('btn-publish-own-folder').addEventListener('click', () => switchView('my-backflip'));

    // Search
    const searchInput = document.getElementById('search-input');
    const searchScope = document.getElementById('search-scope');
    document.getElementById('universal-search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      ui.searchQuery = searchInput.value;
      runLiveSearch();
    });
    searchInput.addEventListener('input', () => {
      ui.searchQuery = searchInput.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(runLiveSearch, 140);
    });
    searchScope.addEventListener('change', () => {
      ui.searchScope = searchScope.value;
      if (ui.searchQuery.trim()) runLiveSearch();
    });
    const clearSearch = () => {
      ui.searchQuery = '';
      searchInput.value = '';
      document.getElementById('search-results-section').hidden = true;
      document.getElementById('search-clear').hidden = true;
    };
    document.getElementById('search-clear').addEventListener('click', clearSearch);
    document.getElementById('btn-exit-search').addEventListener('click', clearSearch);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape') {
        if (!document.getElementById('modal-backdrop').hidden) closeModal();
        else if (!document.getElementById('flip-popover').hidden) closeFlipPopover();
        else if (ui.searchQuery) clearSearch();
      }
    });

    // Header / footer CTAs
    document.getElementById('btn-backflip-it').addEventListener('click', () => openBackflipItModal());
    document.getElementById('footer-backflip-it').addEventListener('click', () => openBackflipItModal());
    document.getElementById('btn-add-bookmark').addEventListener('click', () => openBackflipItModal());
    document.getElementById('btn-add-routine-bookmark').addEventListener('click', () => openBackflipItModal());
    document.getElementById('btn-new-folder').addEventListener('click', () => openFolderEditorModal(null));
    document.getElementById('btn-import-export').addEventListener('click', openImportExportModal);
    document.getElementById('footer-import-export').addEventListener('click', openImportExportModal);

    const doReset = async () => {
      if (!confirm('Reset database back to starter demo bookmarks and folders?')) return;
      await api('/api/reset', { method: 'POST' });
      await refreshState();
      showToast('Demo data restored.');
    };
    document.getElementById('btn-reset-demo').addEventListener('click', doReset);
    document.getElementById('footer-reset-demo').addEventListener('click', doReset);

    document.getElementById('btn-launch-routine').addEventListener('click', () => {
      const routine = state.personalBookmarks.filter(b => b.inDailyRoutine);
      routine.forEach(b => window.open(b.url, '_blank', 'noopener'));
      showToast(`Launched ${routine.length} Daily Routine sites!`);
    });

    // Sorts & filters
    document.getElementById('hot-sort-select').addEventListener('change', (e) => { ui.hotSort = e.target.value; renderExploreView(); });
    document.getElementById('public-topic-filter').addEventListener('change', (e) => { ui.publicTopic = e.target.value; renderPublicDirectoryView(); });
    document.getElementById('public-sort-select').addEventListener('change', (e) => { ui.publicSort = e.target.value; renderPublicDirectoryView(); });
    document.getElementById('personal-sort-select').addEventListener('change', (e) => { ui.personalSort = e.target.value; renderMyBackflipView(); });

    // Modal & popover close
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (e) => { if (e.target.id === 'modal-backdrop') closeModal(); });
    document.getElementById('flip-popover-close').addEventListener('click', closeFlipPopover);
    document.getElementById('flip-popover-cancel').addEventListener('click', closeFlipPopover);

    // Flip popover submit
    document.getElementById('flip-popover-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!ui.popoverBookmark) return;
      try {
        let targetFolderId = document.getElementById('flip-folder-select').value;
        const newFolderName = document.getElementById('flip-new-folder').value.trim();
        if (newFolderName) {
          const createdFolder = await api('/api/folders', {
            method: 'POST',
            body: JSON.stringify({ name: newFolderName, visibility: 'private' })
          });
          targetFolderId = createdFolder.id;
        }
        const created = await api('/api/community/flip', {
          method: 'POST',
          body: JSON.stringify({ communityBookmarkId: ui.popoverBookmark.id, targetFolderId })
        });
        if (document.getElementById('flip-daily-routine').checked) {
          await api(`/api/bookmarks/${encodeURIComponent(created.id)}`, {
            method: 'PUT',
            body: JSON.stringify({ inDailyRoutine: true })
          });
        }
        closeFlipPopover();
        await refreshState();
        showToast('Flipped to My Backflip & indexed in FTS5!');
      } catch (err) {
        showToast(`Flip failed: ${err.message}`);
      }
    });

    // Global delegated clicks
    document.addEventListener('click', async (e) => {
      const target = e.target.closest('button, a');
      if (!target) return;

      if (target.dataset.topicId) {
        ui.selectedTopic = target.dataset.topicId;
        renderExploreView();
      } else if (target.dataset.publicFilter) {
        ui.publicFilter = target.dataset.publicFilter;
        document.querySelectorAll('.filter-tab').forEach(b => b.classList.toggle('is-active', b === target));
        renderPublicDirectoryView();
      } else if (target.dataset.folderSelect) {
        ui.selectedPersonalFolder = target.dataset.folderSelect;
        renderMyBackflipView();
      } else if (target.dataset.flipCommunityId) {
        openFlipPopover(target.dataset.flipCommunityId, target);
      } else if (target.dataset.tourFolder) {
        openTourModal(target.dataset.tourFolder);
      } else if (target.dataset.shareFolder) {
        openShareFolderModal(target.dataset.shareFolder);
      } else if (target.dataset.followFolder) {
        await api(`/api/community/follow/${encodeURIComponent(target.dataset.followFolder)}`, { method: 'POST' });
        await refreshState();
      } else if (target.dataset.cloneFolder) {
        const res = await api(`/api/community/clone/${encodeURIComponent(target.dataset.cloneFolder)}`, { method: 'POST' });
        await refreshState();
        showToast(`Cloned "${res.name}" (${res.count} bookmarks)!`);
      } else if (target.dataset.editFolder) {
        openFolderEditorModal(target.dataset.editFolder);
      } else if (target.dataset.deleteFolder) {
        if (!confirm('Delete this folder and its bookmarks?')) return;
        try {
          await api(`/api/folders/${encodeURIComponent(target.dataset.deleteFolder)}`, { method: 'DELETE' });
          ui.selectedPersonalFolder = '__all__';
          await refreshState();
          showToast('Folder deleted.');
        } catch (err) {
          showToast(err.message);
        }
      } else if (target.dataset.editBookmark) {
        openBookmarkEditorModal(target.dataset.editBookmark);
      } else if (target.dataset.deleteBookmark) {
        await api(`/api/bookmarks/${encodeURIComponent(target.dataset.deleteBookmark)}`, { method: 'DELETE' });
        await refreshState();
        showToast('Bookmark deleted.');
      } else if (target.dataset.toggleRoutine) {
        const bm = state.personalBookmarks.find(b => b.id === target.dataset.toggleRoutine);
        if (!bm) return;
        await api(`/api/bookmarks/${encodeURIComponent(bm.id)}`, {
          method: 'PUT',
          body: JSON.stringify({ inDailyRoutine: !bm.inDailyRoutine })
        });
        await refreshState();
      } else if (target.dataset.toggleSnapshot) {
        const id = target.dataset.toggleSnapshot;
        if (ui.expandedSnapshotIds.has(id)) ui.expandedSnapshotIds.delete(id);
        else ui.expandedSnapshotIds.add(id);
        renderMyBackflipView();
      } else if (target.dataset.reindexBm) {
        const id = target.dataset.reindexBm;
        target.disabled = true;
        target.textContent = 'Indexing...';
        try {
          const updated = await api(`/api/bookmarks/${encodeURIComponent(id)}/reindex`, { method: 'POST' });
          await refreshState();
          showToast(`Re-indexed ${(updated.indexedText || '').length.toLocaleString()} chars!`);
        } catch (err) {
          showToast(`Re-index failed: ${err.message}`);
          target.disabled = false;
          target.textContent = '↻ Re-index';
        }
      }
    });

    // Folder visibility inline select
    document.addEventListener('change', async (e) => {
      const sel = e.target;
      if (sel.dataset && sel.dataset.folderVis) {
        await api(`/api/folders/${encodeURIComponent(sel.dataset.folderVis)}`, {
          method: 'PUT',
          body: JSON.stringify({ visibility: sel.value })
        });
        await refreshState();
        showToast(`Folder visibility set to ${sel.value}.`);
      }
    });
  }

  /* --------------------------------------------------------------------------
     DEEP LINKS (/backflip-it & /shared/:folderId) & BOOTSTRAP
     -------------------------------------------------------------------------- */
  async function handleDeepLinks() {
    const pathname = window.location.pathname;
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    if (viewParam && ['explore', 'public-folders', 'my-backflip', 'daily-routine'].includes(viewParam)) {
      switchView(viewParam);
    }
    const qParam = params.get('q');
    if (qParam) {
      ui.searchQuery = qParam;
      const input = document.getElementById('search-input');
      if (input) input.value = qParam;
      await runLiveSearch();
    }

    if (pathname === '/backflip-it') {
      openBackflipItModal(params.get('url') || '', params.get('title') || '');
    } else if (pathname.startsWith('/shared/')) {
      const folderId = decodeURIComponent(pathname.slice('/shared/'.length));
      try {
        const folder = await api(`/api/shared/${encodeURIComponent(folderId)}`);
        openModal(`Shared Folder — ${folder.name}`, `
          <div style="font-size:13px; color:var(--bf-text-muted); margin-bottom:10px;">
            Curated by @${escapeHtml(folder.ownerHandle)} &bull; ${folder.bookmarks.length} bookmarks
          </div>
          <p style="margin-top:0;">${escapeHtml(folder.description)}</p>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${folder.bookmarks.map(b => `
              <div style="border:1px solid #e5e5ef; border-radius:8px; padding:10px;">
                <a href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer" class="bm-title">${escapeHtml(b.title)}</a>
                <div class="bm-url">${escapeHtml(getDomain(b.url))}</div>
                ${b.description ? `<p class="bm-desc" style="margin:4px 0 0;">${escapeHtml(b.description)}</p>` : ''}
              </div>
            `).join('')}
          </div>
        `);
      } catch (err) {
        showToast(`Could not load shared folder: ${err.message}`);
      }
    }
  }

  async function init() {
    bindEvents();
    await refreshState();
    await handleDeepLinks();
  }

  init().catch(err => {
    console.error(err);
    showToast(`Failed to connect to Backflip server: ${err.message}`);
  });
})();
