/* ==========================================================================
   Backflip Prototype 2 — Modernized Faithful Web App
   Zero-build vanilla ES6 JS with localStorage persistence, weighted
   full-text/fuzzy search, keyboard navigation, Netscape HTML I/O, and
   live "Backflip It!" bookmarklet simulator.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'backflip_proto2_modern_v1';

  /* ------------------------------------------------------------------------
     Seed Data (Folders & 20 Rich Bookmarks with Cached Full-Text Snapshots)
     ------------------------------------------------------------------------ */
  function createSeedData() {
    const folders = [
      {
        id: 'fld_tech',
        name: 'Technology',
        parentId: null,
        visibility: 'public',
        shareSlug: 'john/technology',
        description: 'Engineering standards, developer tools, and computing history.',
        createdAt: '2026-01-10T10:00:00Z'
      },
      {
        id: 'fld_tech_web',
        name: 'Web Engineering',
        parentId: 'fld_tech',
        visibility: 'public',
        shareSlug: 'john/web-engineering',
        description: 'Authoritative docs, browser internals, and clean web architecture.',
        createdAt: '2026-01-11T10:00:00Z'
      },
      {
        id: 'fld_tech_retro',
        name: 'Retro Web & History',
        parentId: 'fld_tech',
        visibility: 'public',
        shareSlug: 'john/retro-web-history',
        description: 'Late-90s & early-2000s web gems, archives, and hypertext pioneers.',
        createdAt: '2026-01-12T10:00:00Z'
      },
      {
        id: 'fld_design',
        name: 'Design & Web',
        parentId: null,
        visibility: 'public',
        shareSlug: 'john/design-and-web',
        description: 'Interaction craft, typography, and classic CSS inspiration.',
        createdAt: '2026-01-14T10:00:00Z'
      },
      {
        id: 'fld_design_ui',
        name: 'UI & Typography',
        parentId: 'fld_design',
        visibility: 'private',
        shareSlug: 'john/ui-typography',
        description: 'Personal swipe file of crisp interfaces and type systems.',
        createdAt: '2026-01-15T10:00:00Z'
      },
      {
        id: 'fld_reading',
        name: 'Reading List',
        parentId: null,
        visibility: 'private',
        shareSlug: 'john/reading-list',
        description: 'Longform essays, books, and weekend deep dives.',
        createdAt: '2026-01-16T10:00:00Z'
      },
      {
        id: 'fld_startups',
        name: 'Startups & History',
        parentId: null,
        visibility: 'public',
        shareSlug: 'john/startups-history',
        description: 'Founder essays, Silicon Valley lore, and product strategy.',
        createdAt: '2026-01-18T10:00:00Z'
      },
      {
        id: 'fld_recipes',
        name: 'Recipes & Travel',
        parentId: null,
        visibility: 'private',
        shareSlug: 'john/recipes-travel',
        description: 'Go-to kitchen staples and favorite neighborhood spots.',
        createdAt: '2026-01-20T10:00:00Z'
      },
      {
        id: 'fld_sf',
        name: 'SF & Local',
        parentId: 'fld_recipes',
        visibility: 'public',
        shareSlug: 'john/sf-local',
        description: 'San Francisco coffee, sourdough, fog walks, and local haunts.',
        createdAt: '2026-01-21T10:00:00Z'
      }
    ];

    const bookmarks = [
      {
        id: 'bm_001',
        url: 'https://developer.mozilla.org/en-US/',
        title: 'MDN Web Docs',
        description: 'Authoritative reference for HTML, CSS, DOM APIs, and modern JavaScript.',
        folderId: 'fld_tech_web',
        tags: ['reference', 'css', 'javascript'],
        savedAt: '2026-12-18T09:15:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: true,
        flipCount: 284,
        indexedText: 'Resources for Developers, by Developers. Documenting web technologies including CSS flexbox, grid subgrid layouts, ARIA accessibility attributes, Fetch API, and Service Workers since 2005.'
      },
      {
        id: 'bm_002',
        url: 'https://slashdot.org/',
        title: 'Slashdot: News for Nerds, Stuff that Matters',
        description: 'The iconic 1997 tech news community—still a nostalgic daily check-in.',
        folderId: 'fld_tech_retro',
        tags: ['news', 'retro', 'linux'],
        savedAt: '2026-12-17T08:00:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: true,
        flipCount: 196,
        indexedText: 'Slashdot serves open-source commentary, kernel discussions, karma moderation scores, and Y2K-era computing culture. CowboyNeal and CmdrTaco shaped early internet discourse.'
      },
      {
        id: 'bm_003',
        url: 'https://web.archive.org/web/20000301/http://www.backflip.com/',
        title: 'Internet Archive: Backflip.com (March 2000 Snapshot)',
        description: 'Original San Francisco launch portal with the purple frame and acrobat logo.',
        folderId: 'fld_tech_retro',
        tags: ['backflip', 'archive', 'retro'],
        savedAt: '2026-12-16T14:22:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 152,
        indexedText: 'Stop Bookmarking and Start Backflipping Your Favorite Places. Get your own Personal Directory and Search Engine. Organize Netscape Bookmarks and IE Favorites in the cloud and share Public Folders.'
      },
      {
        id: 'bm_004',
        url: 'http://hotwired.lycos.com/webmonkey/reference/html_cheatsheet/',
        title: 'Webmonkey: The Original HTML Cheatsheet (1999)',
        description: 'Classic HotWired developer guide for table layouts, framesets, and hex colors.',
        folderId: 'fld_tech_retro',
        tags: ['html', 'retro', 'reference'],
        savedAt: '2026-11-04T11:30:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'broken',
        inDailyRoutine: false,
        flipCount: 94,
        indexedText: 'Webmonkey was HotWireds legendary how-to guide for building websites in the late 1990s. Covers spacer GIFs, websafe 216-color palettes, table cellpadding, and early DHTML scripting.'
      },
      {
        id: 'bm_005',
        url: 'https://linear.app/method',
        title: 'The Linear Method — Principles for Modern Software',
        description: 'Sharp essays on speed, keyboard-first ergonomics, and purposeful product craft.',
        folderId: 'fld_design_ui',
        tags: ['design', 'product', 'craft'],
        savedAt: '2026-12-20T16:40:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 173,
        indexedText: 'Build for speed and momentum. Sub-50ms interactions, command palettes, zero clutter, and opinionated workflows help small teams ship remarkable software without bureaucracy.'
      },
      {
        id: 'bm_006',
        url: 'https://www.csszengarden.com/',
        title: 'CSS Zen Garden: The Beauty of CSS Design',
        description: 'Dave Shea’s landmark 2003 showcase proving semantic HTML + CSS separation.',
        folderId: 'fld_design',
        tags: ['css', 'retro', 'inspiration'],
        savedAt: '2026-12-01T12:00:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 211,
        indexedText: 'A demonstration of what can be accomplished visually through CSS-based design. Select any style sheet from the list to transform the exact same HTML document without touching markup.'
      },
      {
        id: 'bm_007',
        url: 'https://alistapart.com/',
        title: 'A List Apart — For People Who Make Websites',
        description: 'Jeffrey Zeldman’s foundational publication on web standards and responsive design.',
        folderId: 'fld_design',
        tags: ['web-standards', 'design', 'css'],
        savedAt: '2026-12-05T09:45:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 164,
        indexedText: 'Explores the design, development, and meaning of web content, with a special focus on web standards, fluid grids, media queries, accessibility heuristics, and editorial typography.'
      },
      {
        id: 'bm_008',
        url: 'https://pinboard.in/',
        title: 'Pinboard — Social Bookmarking for Introverts',
        description: 'Fast, no-nonsense archival bookmarking with full-text caching.',
        folderId: 'fld_tech_web',
        tags: ['bookmarks', 'indieweb', 'tools'],
        savedAt: '2026-12-19T18:05:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: true,
        flipCount: 141,
        indexedText: 'Pinboard is a fast, low-noise bookmarking site for people who value speed, plain text, RSS feeds, and archival snapshots against link rot.'
      },
      {
        id: 'bm_009',
        url: 'https://indieweb.org/',
        title: 'IndieWeb — Own Your Data & Personal Websites',
        description: 'Community building independent personal sites, microformats, and Webmentions.',
        folderId: 'fld_tech_web',
        tags: ['indieweb', 'standards'],
        savedAt: '2026-12-10T15:12:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 88,
        indexedText: 'The IndieWeb is a people-focused alternative to the corporate web. Publish on your own domain first (POSSE), syndicate elsewhere, and use open protocols like RSS and Atom.'
      },
      {
        id: 'bm_010',
        url: 'https://www.theatlantic.com/magazine/archive/1945/07/as-we-may-think/303881/',
        title: 'As We May Think — Vannevar Bush (1945)',
        description: 'The visionary essay that introduced the Memex and associative trails.',
        folderId: 'fld_reading',
        tags: ['essays', 'hypertext', 'history'],
        savedAt: '2026-12-14T21:10:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 230,
        indexedText: 'Consider a future device for individual use, which is a sort of mechanized private file and library called a memex. Users build associative trails linking documents, notes, and personal indexes.'
      },
      {
        id: 'bm_011',
        url: 'https://paulgraham.com/articles.html',
        title: 'Paul Graham Essays',
        description: 'Timeless essays on startups, Lisp, maker’s schedule, and doing things that don’t scale.',
        folderId: 'fld_startups',
        tags: ['startups', 'essays'],
        savedAt: '2026-12-12T10:30:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 267,
        indexedText: 'Maker Schedule vs Manager Schedule: a single meeting can blow a whole afternoon by breaking it into two pieces each too small to do anything hard in. Write simply and build something people want.'
      },
      {
        id: 'bm_012',
        url: 'https://news.ycombinator.com/',
        title: 'Hacker News',
        description: 'Daily pulse of software engineering, startups, and curious side projects.',
        folderId: 'fld_startups',
        tags: ['news', 'startups'],
        savedAt: '2026-12-21T07:30:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: true,
        flipCount: 312,
        indexedText: 'Show HN launches, Ask HN technical discussions, distributed systems postmortems, SQLite benchmarks, and independent founder stories curated by readers.'
      },
      {
        id: 'bm_013',
        url: 'https://practicaltypography.com/',
        title: 'Butterick’s Practical Typography',
        description: 'Concise, opinionated online book on readable digital typography and line length.',
        folderId: 'fld_design_ui',
        tags: ['typography', 'design', 'reference'],
        savedAt: '2026-12-08T13:20:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 129,
        indexedText: 'Good typography is measured by how well it reinforces the meaning of the text. Keep line length between 45 and 90 characters, use generous leading, and avoid goofy system defaults.'
      },
      {
        id: 'bm_014',
        url: 'https://www.geocities.com/SiliconValley/Park/9942/webring.html',
        title: 'GeoCities SiliconValley Indie Webring (1999)',
        description: 'Archived neighborhood directory of personal HTML pages from the dot-com boom.',
        folderId: 'fld_tech_retro',
        tags: ['retro', 'archive'],
        savedAt: '2026-10-19T19:00:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'broken',
        inDailyRoutine: false,
        flipCount: 61,
        indexedText: 'Welcome to SiliconValley/Park! Sign the guestbook, browse next and previous sites in the webring, and check out our under-construction animated GIFs and MIDI soundtracks.'
      },
      {
        id: 'bm_015',
        url: 'https://sfbay.craigslist.org/',
        title: 'craigslist: San Francisco Bay Area',
        description: 'Unchanged utilitarian hypertext classic since 1995—zero bloat, pure utility.',
        folderId: 'fld_sf',
        tags: ['sf', 'retro', 'local'],
        savedAt: '2026-12-02T11:15:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 147,
        indexedText: 'Local classifieds and forums for San Francisco Bay Area housing, vintage bicycles, community events, free furniture, and gigs in plain fast HTML.'
      },
      {
        id: 'bm_016',
        url: 'https://tartinebakery.com/san-francisco/bakery',
        title: 'Tartine Bakery — Guerrero St, San Francisco',
        description: 'Country sourdough loaves, morning buns, and Mission District neighborhood ritual.',
        folderId: 'fld_sf',
        tags: ['sf', 'food', 'sourdough'],
        savedAt: '2026-12-11T08:45:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 118,
        indexedText: 'Naturally leavened country bread with blistered dark crust and open crumb, baked fresh daily on Guerrero Street. Wild yeast fermentation meets flaky orange-cardamom morning buns.'
      },
      {
        id: 'bm_017',
        url: 'https://www.seriouseats.com/the-food-lab-best-chocolate-chip-cookies-recipe',
        title: 'Serious Eats: The Food Lab’s Best Chocolate Chip Cookies',
        description: 'Browned butter, chilled dough, and flaky sea salt—tested scientifically.',
        folderId: 'fld_recipes',
        tags: ['recipes', 'baking'],
        savedAt: '2026-12-09T17:50:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 134,
        indexedText: 'Browning the butter adds nutty toasted milk solids while resting the dough overnight hydrates the flour for caramelization, chewy centers, and crisp edges.'
      },
      {
        id: 'bm_018',
        url: 'https://kagi.com/',
        title: 'Kagi Search',
        description: 'Ad-free, fast personal search engine with custom domain rankings and lenses.',
        folderId: 'fld_tech_web',
        tags: ['search', 'tools'],
        savedAt: '2026-12-21T09:05:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: true,
        flipCount: 162,
        indexedText: 'Fast, privacy-respecting search without ad trackers or SEO spam. Supports keyboard shortcuts, custom bangs, and personalized domain boosting.'
      },
      {
        id: 'bm_019',
        url: 'https://stripe.press/books/working-in-public',
        title: 'Working in Public — Nadia Eghbal',
        description: 'Clear-eyed look at how modern open source software is created and maintained.',
        folderId: 'fld_reading',
        tags: ['books', 'open-source'],
        savedAt: '2026-12-15T20:15:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: false,
        flipCount: 92,
        indexedText: 'Examines maintainer burnout, GitHub workflows, stadium-style open source projects, and how digital public goods scale differently from traditional communities.'
      },
      {
        id: 'bm_020',
        url: 'https://www.sfmta.com/maps/muni-metro-map',
        title: 'SFMTA Muni Metro & Cable Car Map',
        description: '',
        folderId: 'fld_sf',
        tags: [],
        savedAt: '2026-12-13T12:40:00Z',
        lastCheckedAt: '2026-12-22T04:00:00Z',
        status: 'ok',
        inDailyRoutine: true,
        flipCount: 54,
        indexedText: 'San Francisco Municipal Transportation Agency rail map covering N Judah, J Church, K Ingleside, L Taraval, M Ocean View, and T Third Street light rail lines.'
      }
    ];

    return { folders, bookmarks };
  }

  /* ------------------------------------------------------------------------
     Simulator Presets for "Backflip It!" Modal
     ------------------------------------------------------------------------ */
  const SIM_PRESETS = [
    {
      label: 'W3C CSS Grid 3',
      url: 'https://www.w3.org/TR/css-grid-3/',
      title: 'CSS Grid Layout Module Level 3 (Masonry)',
      tags: 'css, standards, web',
      notes: 'Draft spec for native CSS masonry layouts without JS libraries.',
      snapshot: 'Defines masonry layout mode in CSS Grid Level 3, allowing waterfall item placement while preserving responsive track sizing and accessibility order.'
    },
    {
      label: 'SQLite FTS5 Docs',
      url: 'https://www.sqlite.org/fts5.html',
      title: 'SQLite FTS5 Full-Text Search Extension',
      tags: 'sqlite, search, backend',
      notes: 'Great reference for building a blazing-fast local full-text search index.',
      snapshot: 'FTS5 is an SQLite virtual table module that provides full-text search functionality, BM25 ranking, prefix indexes, and highlighted snippet extraction.'
    },
    {
      label: '1999 Wired: Backflip Launch',
      url: 'https://www.wired.com/1999/11/backflip-bookmarks/',
      title: 'Wired (1999): Backflip Flips Browser Bookmarks to the Web',
      tags: 'retro, backflip, history',
      notes: 'Vintage launch coverage from San Francisco.',
      snapshot: 'San Francisco startup Backflip wants to rescue your bookmarks from a single browser, turning scattered favorites into a searchable personal directory you can share with friends.'
    },
    {
      label: 'Blank / Custom URL',
      url: '',
      title: '',
      tags: '',
      notes: '',
      snapshot: ''
    }
  ];

  const SAMPLE_NETSCAPE_HTML = `<!DOCTYPE NETSCAPE-Bookmark-file-1>
<!-- Exported from Netscape Navigator 4.7 / Chrome -->
<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">
<TITLE>Bookmarks</TITLE>
<H1>Bookmarks</H1>
<DL><p>
  <DT><H3>Imported Retro Gems</H3>
  <DL><p>
    <DT><A HREF="https://www.w3.org/History/19921103-hypertext/hypertext/WWW/TheProject.html">The World Wide Web Project (CERN 1992)</A>
    <DD>Tim Berners-Lee's original hypertext project page at CERN.
    <DT><A HREF="https://www.cameronsworld.net/">Cameron's World — GeoCities Collage</A>
    <DD>A love letter to the early web crafted from archived GeoCities sites.
  </DL><p>
</DL><p>`;

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  let state = {
    folders: [],
    bookmarks: [],
    activeView: 'all',        // 'all' | 'routine' | 'untagged' | 'broken' | 'folder'
    activeFolderId: null,
    activeTag: null,
    activeFilter: 'all',      // 'all' | 'public' | 'private' | 'notes' | 'fulltext'
    searchQuery: '',
    searchScope: 'all',       // 'all' | 'my' | 'public'
    sortBy: 'newest',         // 'newest' | 'flips' | 'alpha'
    density: 'list',          // 'list' | 'card'
    expandedFolders: new Set(['fld_tech', 'fld_design', 'fld_recipes']),
    selectedIndex: -1,
    inspectedId: null,
    drawerTab: 'inspect'
  };

  let lastRenderedItems = []; // Array of { bm, score, matchedFullText, snippet }

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);

  const els = {
    appShell: $('app-shell'),
    sidebar: $('sidebar'),
    sidebarBackdrop: $('sidebar-backdrop'),
    btnSidebarToggle: $('btn-sidebar-toggle'),
    brandHomeLink: $('brand-home-link'),
    searchInput: $('search-input'),
    searchCountBadge: $('search-count-badge'),
    btnSearchClear: $('btn-search-clear'),
    searchScope: $('search-scope'),
    btnImportExport: $('btn-import-export'),
    btnShortcuts: $('btn-shortcuts'),
    btnBackflipIt: $('btn-backflip-it'),
    smartViewsList: $('smart-views-list'),
    folderTree: $('folder-tree'),
    tagCloud: $('tag-cloud'),
    btnNewFolder: $('btn-new-folder'),
    btnClearTag: $('btn-clear-tag'),
    btnOpenBookmarklet: $('btn-open-bookmarklet'),
    btnResetDemo: $('btn-reset-demo'),
    countAll: $('count-all'),
    countRoutine: $('count-routine'),
    countUntagged: $('count-untagged'),
    countBroken: $('count-broken'),
    breadcrumb: $('breadcrumb'),
    workspaceSubtitle: $('workspace-subtitle'),
    workspaceHeaderActions: $('workspace-header-actions'),
    filterPills: $('filter-pills'),
    resultSummary: $('result-summary'),
    sortSelect: $('sort-select'),
    btnViewList: $('btn-view-list'),
    btnViewCard: $('btn-view-card'),
    contextBanner: $('context-banner'),
    bookmarksContainer: $('bookmarks-container'),
    emptyState: $('empty-state'),
    emptyTitle: $('empty-title'),
    emptyDesc: $('empty-desc'),
    btnEmptyClear: $('btn-empty-clear'),
    btnEmptyAdd: $('btn-empty-add'),
    footerShortcutsBtn: $('footer-shortcuts-btn'),

    // Drawer
    drawerBackdrop: $('drawer-backdrop'),
    inspectorDrawer: $('inspector-drawer'),
    btnCloseDrawer: $('btn-close-drawer'),
    drawerPanelInspect: $('drawer-panel-inspect'),
    drawerPanelEdit: $('drawer-panel-edit'),
    inspectFavicon: $('inspect-favicon'),
    drawerTitle: $('drawer-title'),
    inspectUrl: $('inspect-url'),
    inspectOpenBtn: $('inspect-open-btn'),
    inspectRoutineBtn: $('inspect-routine-btn'),
    inspectEditBtn: $('inspect-edit-btn'),
    inspectDeleteBtn: $('inspect-delete-btn'),
    inspectHealthCard: $('inspect-health-card'),
    inspectMetaGrid: $('inspect-meta-grid'),
    inspectNotes: $('inspect-notes'),
    inspectTags: $('inspect-tags'),
    inspectSnapshot: $('inspect-snapshot'),
    editId: $('edit-id'),
    editTitle: $('edit-title'),
    editUrl: $('edit-url'),
    editFolder: $('edit-folder'),
    editStatus: $('edit-status'),
    editTags: $('edit-tags'),
    editDescription: $('edit-description'),
    editIndexedText: $('edit-indexed-text'),
    editRoutine: $('edit-routine'),
    btnCancelEdit: $('btn-cancel-edit'),

    // Modals
    modalBackdrop: $('modal-backdrop'),
    modalBackflipIt: $('modal-backflip-it'),
    modalFolder: $('modal-folder'),
    modalIo: $('modal-io'),
    modalShortcuts: $('modal-shortcuts'),

    // Backflip It! modal
    bfPanelSimulator: $('bf-panel-simulator'),
    bfPanelBookmarklet: $('bf-panel-bookmarklet'),
    simPresetChips: $('sim-preset-chips'),
    backflipItForm: $('backflip-it-form'),
    bfUrl: $('bf-url'),
    bfTitle: $('bf-title'),
    bfFolder: $('bf-folder'),
    bfTags: $('bf-tags'),
    bfNotes: $('bf-notes'),
    bfSnapshot: $('bf-snapshot'),
    bfRoutine: $('bf-routine'),
    bookmarkletDragLink: $('bookmarklet-drag-link'),
    bookmarkletCode: $('bookmarklet-code'),
    btnCopyBookmarklet: $('btn-copy-bookmarklet'),

    // Folder modal
    modalFolderTitle: $('modal-folder-title'),
    folderForm: $('folder-form'),
    fldId: $('fld-id'),
    fldName: $('fld-name'),
    fldParent: $('fld-parent'),
    fldVisibility: $('fld-visibility'),
    fldDesc: $('fld-desc'),
    fldShareBox: $('fld-share-box'),
    fldShareUrl: $('fld-share-url'),
    fldShareHint: $('fld-share-hint'),
    btnCopyFolderLink: $('btn-copy-folder-link'),
    btnDeleteFolder: $('btn-delete-folder'),

    // I/O modal
    btnExportHtml: $('btn-export-html'),
    btnExportJson: $('btn-export-json'),
    importDropzone: $('import-dropzone'),
    importFileInput: $('import-file-input'),
    btnBrowseFile: $('btn-browse-file'),
    importPaste: $('import-paste'),
    btnLoadSampleHtml: $('btn-load-sample-html'),
    btnRunImport: $('btn-run-import'),

    toastContainer: $('toast-container')
  };

  /* ------------------------------------------------------------------------
     Persistence Helpers
     ------------------------------------------------------------------------ */
  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.folders) && Array.isArray(parsed.bookmarks)) {
          state.folders = parsed.folders;
          state.bookmarks = parsed.bookmarks;
          if (parsed.density === 'list' || parsed.density === 'card') {
            state.density = parsed.density;
          }
          return;
        }
      }
    } catch (_) {
      // Fallback to seed data if storage is unavailable or corrupted
    }
    const seed = createSeedData();
    state.folders = seed.folders;
    state.bookmarks = seed.bookmarks;
    saveData();
  }

  function saveData() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          folders: state.folders,
          bookmarks: state.bookmarks,
          density: state.density
        })
      );
    } catch (_) {
      // Ignore quota errors
    }
  }

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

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
      const u = new URL(url);
      return u.hostname.replace(/^www\./, '');
    } catch (_) {
      return url || '';
    }
  }

  function getMonogramColor(domain) {
    const palette = [
      '#660099', '#ff9900', '#5e35b1', '#00897b',
      '#d84315', '#1565c0', '#6a1b9a', '#2e7d32', '#ad1457'
    ];
    let hash = 0;
    for (let i = 0; i < domain.length; i++) {
      hash = (hash * 31 + domain.charCodeAt(i)) >>> 0;
    }
    return palette[hash % palette.length];
  }

  function formatDate(iso) {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch (_) {
      return iso;
    }
  }

  function slugify(text) {
    return String(text || 'folder')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'folder';
  }

  function getFolderById(id) {
    return state.folders.find((f) => f.id === id) || null;
  }

  function getFolderPath(folderId) {
    const parts = [];
    let cur = getFolderById(folderId);
    let guard = 0;
    while (cur && guard < 10) {
      parts.unshift(cur);
      cur = cur.parentId ? getFolderById(cur.parentId) : null;
      guard++;
    }
    return parts;
  }

  function getFolderPathString(folderId) {
    const parts = getFolderPath(folderId);
    return parts.length ? parts.map((f) => f.name).join(' / ') : 'Unfiled';
  }

  function getDescendantFolderIds(folderId) {
    const ids = new Set([folderId]);
    let added = true;
    while (added) {
      added = false;
      for (const f of state.folders) {
        if (f.parentId && ids.has(f.parentId) && !ids.has(f.id)) {
          ids.add(f.id);
          added = true;
        }
      }
    }
    return ids;
  }

  function isBookmarkPublic(bm) {
    const f = getFolderById(bm.folderId);
    return f ? f.visibility === 'public' : false;
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (_) {
      showToast('Copy failed — please copy manually');
    }
    ta.remove();
  }

  /* ------------------------------------------------------------------------
     Weighted Full-Text + Fuzzy Search Engine
     ------------------------------------------------------------------------ */
  function parseQuery(raw) {
    const trimmed = (raw || '').trim();
    const tagFilters = [];
    const folderFilters = [];
    const terms = [];

    const tokens = trimmed.split(/\s+/).filter(Boolean);
    for (const tok of tokens) {
      const lower = tok.toLowerCase();
      if (lower.startsWith('tag:') && lower.length > 4) {
        tagFilters.push(lower.slice(4));
      } else if (lower.startsWith('folder:') && lower.length > 7) {
        folderFilters.push(lower.slice(7));
      } else {
        terms.push(lower);
      }
    }
    return { terms, tagFilters, folderFilters, hasQuery: trimmed.length > 0 };
  }

  function fuzzySubsequenceMatch(haystack, needle) {
    if (!needle || needle.length < 3) return false;
    let hi = 0;
    let ni = 0;
    while (hi < haystack.length && ni < needle.length) {
      if (haystack[hi] === needle[ni]) ni++;
      hi++;
    }
    return ni === needle.length;
  }

  function scoreField(text, term, weight) {
    if (!text) return 0;
    const lower = text.toLowerCase();
    const idx = lower.indexOf(term);
    if (idx !== -1) {
      // Bonus for exact word/prefix match
      const wordBoundary = idx === 0 || /[\s\-_/.]/.test(lower[idx - 1]);
      return weight * (wordBoundary ? 1.25 : 1.0);
    }
    // Lightweight fuzzy match on individual words
    const words = lower.split(/[^a-z0-9]+/);
    for (const w of words) {
      if (w.length >= term.length && fuzzySubsequenceMatch(w, term)) {
        return weight * 0.45;
      }
    }
    return 0;
  }

  function buildHighlightedText(text, terms) {
    const safe = escapeHtml(text || '');
    if (!terms || !terms.length) return safe;
    const escapedTerms = terms
      .filter((t) => t.length >= 2)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!escapedTerms.length) return safe;
    const re = new RegExp(`(${escapedTerms.join('|')})`, 'gi');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function extractFullTextSnippet(indexedText, terms) {
    if (!indexedText || !terms.length) return '';
    const lower = indexedText.toLowerCase();
    let firstIdx = -1;
    for (const t of terms) {
      const idx = lower.indexOf(t);
      if (idx !== -1 && (firstIdx === -1 || idx < firstIdx)) {
        firstIdx = idx;
      }
    }
    if (firstIdx === -1) return '';
    const start = Math.max(0, firstIdx - 48);
    const end = Math.min(indexedText.length, firstIdx + 145);
    const prefix = start > 0 ? '…' : '';
    const suffix = end < indexedText.length ? '…' : '';
    return prefix + buildHighlightedText(indexedText.slice(start, end), terms) + suffix;
  }

  function evaluateBookmarks() {
    const parsed = parseQuery(state.searchQuery);
    const folderIdsInScope =
      state.activeView === 'folder' && state.activeFolderId
        ? getDescendantFolderIds(state.activeFolderId)
        : null;

    const results = [];

    for (const bm of state.bookmarks) {
      const isPub = isBookmarkPublic(bm);
      const folderPath = getFolderPathString(bm.folderId);

      // Search scope filter
      if (state.searchScope === 'public' && !isPub) continue;

      // Sidebar view filter (when not overriding via global search, or combined cleanly)
      if (!parsed.hasQuery) {
        if (state.activeView === 'routine' && !bm.inDailyRoutine) continue;
        if (state.activeView === 'untagged' && bm.tags && bm.tags.length > 0) continue;
        if (state.activeView === 'broken' && bm.status !== 'broken') continue;
        if (folderIdsInScope && !folderIdsInScope.has(bm.folderId)) continue;
      } else {
        // When searching inside a specific folder/smart view, still respect smart views except 'all'
        if (state.activeView === 'routine' && !bm.inDailyRoutine) continue;
        if (state.activeView === 'untagged' && bm.tags && bm.tags.length > 0) continue;
        if (state.activeView === 'broken' && bm.status !== 'broken') continue;
        if (folderIdsInScope && !folderIdsInScope.has(bm.folderId)) continue;
      }

      // Active sidebar tag filter
      if (state.activeTag) {
        const hasTag = (bm.tags || []).some((t) => t.toLowerCase() === state.activeTag.toLowerCase());
        if (!hasTag) continue;
      }

      // Inline query tag: / folder: filters
      if (parsed.tagFilters.length) {
        const ok = parsed.tagFilters.every((tf) =>
          (bm.tags || []).some((t) => t.toLowerCase().includes(tf))
        );
        if (!ok) continue;
      }
      if (parsed.folderFilters.length) {
        const ok = parsed.folderFilters.every((ff) =>
          folderPath.toLowerCase().includes(ff)
        );
        if (!ok) continue;
      }

      // Filter pills (All / Public / Private / With Notes / Full-Text Match)
      if (state.activeFilter === 'public' && !isPub) continue;
      if (state.activeFilter === 'private' && isPub) continue;
      if (state.activeFilter === 'notes' && !(bm.description && bm.description.trim())) continue;

      let totalScore = 0;
      let matchedFullText = false;
      let snippet = '';

      if (parsed.terms.length) {
        let allTermsMatched = true;
        for (const term of parsed.terms) {
          const sTitle = scoreField(bm.title, term, 4.0);
          const sTags = scoreField((bm.tags || []).join(' '), term, 3.0);
          const sFolder = scoreField(folderPath, term, 2.5);
          const sDesc = scoreField(bm.description, term, 2.0);
          const sUrl = scoreField(bm.url, term, 1.5);
          const sText = scoreField(bm.indexedText, term, 1.0);

          const termBest = sTitle + sTags + sFolder + sDesc + sUrl + sText;
          if (termBest === 0) {
            allTermsMatched = false;
            break;
          }
          if (sText > 0) matchedFullText = true;
          totalScore += termBest;
        }
        if (!allTermsMatched) continue;
        if (matchedFullText) {
          snippet = extractFullTextSnippet(bm.indexedText, parsed.terms);
        }
      }

      if (state.activeFilter === 'fulltext') {
        if (parsed.terms.length) {
          if (!matchedFullText) continue;
        } else {
          // If no search query yet, show bookmarks that have cached full-text snapshots
          if (!bm.indexedText || !bm.indexedText.trim()) continue;
        }
      }

      results.push({ bm, score: totalScore, matchedFullText, snippet, terms: parsed.terms });
    }

    // Sorting
    results.sort((a, b) => {
      if (parsed.terms.length && b.score !== a.score) {
        return b.score - a.score;
      }
      if (state.sortBy === 'flips') {
        return (b.bm.flipCount || 0) - (a.bm.flipCount || 0);
      }
      if (state.sortBy === 'alpha') {
        return a.bm.title.localeCompare(b.bm.title);
      }
      return new Date(b.bm.savedAt).getTime() - new Date(a.bm.savedAt).getTime();
    });

    return results;
  }

  /* ------------------------------------------------------------------------
     Rendering: Sidebar (Counts, Folder Tree, Tags)
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    // Smart View Counts
    els.countAll.textContent = state.bookmarks.length;
    els.countRoutine.textContent = state.bookmarks.filter((b) => b.inDailyRoutine).length;
    els.countUntagged.textContent = state.bookmarks.filter((b) => !b.tags || b.tags.length === 0).length;
    const brokenCount = state.bookmarks.filter((b) => b.status === 'broken').length;
    els.countBroken.textContent = brokenCount;
    els.countBroken.style.display = brokenCount > 0 ? '' : 'none';

    // Smart View active highlight
    els.smartViewsList.querySelectorAll('.nav-item').forEach((btn) => {
      const isActive = state.activeView === btn.dataset.view;
      btn.classList.toggle('active', isActive);
    });

    // Folder Tree
    els.folderTree.innerHTML = '';
    const topFolders = state.folders.filter((f) => !f.parentId);
    topFolders.forEach((f) => {
      els.folderTree.appendChild(renderFolderNode(f));
    });

    // Tag Cloud
    const tagMap = new Map();
    for (const bm of state.bookmarks) {
      for (const t of bm.tags || []) {
        const key = t.toLowerCase();
        tagMap.set(key, (tagMap.get(key) || 0) + 1);
      }
    }
    const sortedTags = Array.from(tagMap.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    els.btnClearTag.hidden = !state.activeTag;
    els.tagCloud.innerHTML = sortedTags
      .map(([tag, count]) => {
        const active = state.activeTag === tag ? ' active' : '';
        return `<button type="button" class="tag-chip${active}" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)} <span class="tag-chip-count">${count}</span></button>`;
      })
      .join('');
  }

  function renderFolderNode(folder) {
    const li = document.createElement('li');
    li.setAttribute('role', 'treeitem');

    const children = state.folders.filter((f) => f.parentId === folder.id);
    const hasChildren = children.length > 0;
    const isExpanded = state.expandedFolders.has(folder.id);
    const isActive = state.activeView === 'folder' && state.activeFolderId === folder.id;

    const descIds = getDescendantFolderIds(folder.id);
    const count = state.bookmarks.filter((b) => descIds.has(b.folderId)).length;

    const row = document.createElement('div');
    row.className = `folder-row${isActive ? ' active' : ''}`;

    const chev = document.createElement('button');
    chev.type = 'button';
    chev.className = `folder-chevron${hasChildren ? (isExpanded ? ' expanded' : '') : ' spacer'}`;
    chev.setAttribute('aria-label', isExpanded ? 'Collapse folder' : 'Expand folder');
    chev.textContent = '▶';
    if (hasChildren) {
      chev.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.expandedFolders.has(folder.id)) {
          state.expandedFolders.delete(folder.id);
        } else {
          state.expandedFolders.add(folder.id);
        }
        renderSidebar();
      });
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'folder-btn';
    btn.innerHTML = `
      <span class="vis-dot ${folder.visibility === 'public' ? 'vis-dot-public' : 'vis-dot-private'}" title="${folder.visibility === 'public' ? 'Public folder' : 'Private folder'}"></span>
      <span class="folder-name">${escapeHtml(folder.name)}</span>
      <span class="nav-count">${count}</span>
    `;
    btn.addEventListener('click', () => {
      state.activeView = 'folder';
      state.activeFolderId = folder.id;
      state.selectedIndex = -1;
      closeMobileSidebar();
      renderAll();
    });

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'folder-edit-btn';
    editBtn.title = 'Rename, share, or manage folder';
    editBtn.setAttribute('aria-label', `Edit folder ${folder.name}`);
    editBtn.innerHTML = '&#9998;';
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openFolderModal(folder.id);
    });

    row.appendChild(chev);
    row.appendChild(btn);
    row.appendChild(editBtn);
    li.appendChild(row);

    if (hasChildren && isExpanded) {
      const ul = document.createElement('ul');
      ul.className = 'folder-children';
      ul.setAttribute('role', 'group');
      children.forEach((child) => ul.appendChild(renderFolderNode(child)));
      li.appendChild(ul);
    }

    return li;
  }

  /* ------------------------------------------------------------------------
     Rendering: Workspace Header, Breadcrumbs, & Bookmarks
     ------------------------------------------------------------------------ */
  function renderWorkspace() {
    lastRenderedItems = evaluateBookmarks();

    // Update search badge
    const hasQuery = state.searchQuery.trim().length > 0;
    els.searchCountBadge.hidden = !hasQuery;
    els.searchCountBadge.textContent = `${lastRenderedItems.length} hit${lastRenderedItems.length === 1 ? '' : 's'}`;
    els.btnSearchClear.hidden = !hasQuery;

    // Breadcrumb & Subtitle & Header Actions
    renderBreadcrumbAndHeader();

    // Filter pills active state
    els.filterPills.querySelectorAll('.pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.filter === state.activeFilter);
    });

    // Density toggle
    els.bookmarksContainer.className = `bookmarks-container ${state.density === 'card' ? 'card-view' : 'list-view'}`;
    els.btnViewList.classList.toggle('active', state.density === 'list');
    els.btnViewList.setAttribute('aria-pressed', String(state.density === 'list'));
    els.btnViewCard.classList.toggle('active', state.density === 'card');
    els.btnViewCard.setAttribute('aria-pressed', String(state.density === 'card'));

    // Result summary
    els.resultSummary.textContent = `${lastRenderedItems.length} ${lastRenderedItems.length === 1 ? 'link' : 'links'}`;

    // Context Banner
    renderContextBanner();

    // Clamp selected index
    if (state.selectedIndex >= lastRenderedItems.length) {
      state.selectedIndex = lastRenderedItems.length - 1;
    }

    // Empty State vs Bookmarks List
    if (lastRenderedItems.length === 0) {
      els.bookmarksContainer.innerHTML = '';
      els.emptyState.hidden = false;
      els.emptyTitle.textContent = hasQuery ? `No matches for "${state.searchQuery}"` : 'No bookmarks in this view';
      els.emptyDesc.textContent = hasQuery
        ? 'Try a broader keyword, clear your filter pills, or search across All scopes.'
        : 'Backflip a new webpage here or switch folders from the sidebar.';
      return;
    }

    els.emptyState.hidden = true;
    els.bookmarksContainer.innerHTML = lastRenderedItems
      .map((item, idx) => renderBookmarkItem(item, idx))
      .join('');
  }

  function renderBreadcrumbAndHeader() {
    let crumbs = [];
    let subtitle = '';
    let actionsHtml = '';

    if (state.activeView === 'folder' && state.activeFolderId) {
      const path = getFolderPath(state.activeFolderId);
      const current = path[path.length - 1];
      crumbs.push({ label: 'My Backflip', action: 'all' });
      path.forEach((f, idx) => {
        crumbs.push({
          label: f.name,
          folderId: idx < path.length - 1 ? f.id : null,
          isCurrent: idx === path.length - 1
        });
      });
      subtitle = current ? current.description || 'Personal directory folder' : '';
      if (current) {
        const isPub = current.visibility === 'public';
        actionsHtml = `
          <span class="vis-pill ${isPub ? 'vis-pill-public' : 'vis-pill-private'}">
            ${isPub ? '&#127760; Public Folder' : '&#128274; Private'}
          </span>
          <button type="button" class="btn-secondary btn-sm" id="btn-share-active-folder">Share / Edit Folder</button>
        `;
      }
    } else if (state.activeView === 'routine') {
      crumbs = [{ label: 'My Backflip', action: 'all' }, { label: 'My Daily Routine', isCurrent: true }];
      subtitle = 'Your pinned everyday launchpad — quick access to the sites you check every morning.';
      actionsHtml = `<button type="button" class="btn-secondary btn-sm" id="btn-launch-routine">&#9749; Copy Routine URLs</button>`;
    } else if (state.activeView === 'untagged') {
      crumbs = [{ label: 'My Backflip', action: 'all' }, { label: 'Untagged', isCurrent: true }];
      subtitle = 'Bookmarks without tags yet — click any item to add tags and keep your directory sharp.';
    } else if (state.activeView === 'broken') {
      crumbs = [{ label: 'My Backflip', action: 'all' }, { label: 'Broken Links', isCurrent: true }];
      subtitle = 'Link hygiene view — recover dead pages with Cached Reader Snapshots or Wayback Machine fallback.';
    } else {
      crumbs = [{ label: 'My Backflip', isCurrent: true }];
      subtitle = 'Your searchable personal directory — instant full-text search across titles, notes, and cached page snapshots.';
    }

    if (state.activeTag) {
      crumbs.push({ label: `#${state.activeTag}`, isCurrent: true });
    }

    els.breadcrumb.innerHTML = crumbs
      .map((c, idx) => {
        const sep = idx > 0 ? '<span class="breadcrumb-sep">/</span>' : '';
        if (c.isCurrent) {
          return `${sep}<span class="breadcrumb-current">${escapeHtml(c.label)}</span>`;
        }
        const attr = c.folderId ? `data-crumb-folder="${escapeHtml(c.folderId)}"` : 'data-crumb-all="true"';
        return `${sep}<button type="button" class="breadcrumb-link" ${attr}>${escapeHtml(c.label)}</button>`;
      })
      .join('');

    els.workspaceSubtitle.textContent = subtitle;
    els.workspaceHeaderActions.innerHTML = actionsHtml;

    const shareBtn = $('btn-share-active-folder');
    if (shareBtn && state.activeFolderId) {
      shareBtn.addEventListener('click', () => openFolderModal(state.activeFolderId));
    }
    const launchBtn = $('btn-launch-routine');
    if (launchBtn) {
      launchBtn.addEventListener('click', () => {
        const urls = state.bookmarks.filter((b) => b.inDailyRoutine).map((b) => b.url).join('\n');
        if (!urls) {
          showToast('No bookmarks pinned to My Daily Routine yet');
          return;
        }
        copyToClipboard(urls, 'Copied Daily Routine URLs to clipboard!');
      });
    }
  }

  function renderContextBanner() {
    if (state.activeView === 'broken') {
      const brokenCount = state.bookmarks.filter((b) => b.status === 'broken').length;
      if (brokenCount > 0) {
        els.contextBanner.hidden = false;
        els.contextBanner.className = 'context-banner banner-warn';
        els.contextBanner.innerHTML = `
          <span><strong>Link Hygiene Alert:</strong> ${brokenCount} bookmark${brokenCount === 1 ? '' : 's'} returned 404/unreachable. Click any item to read its cached snapshot or open the Wayback Machine archive.</span>
        `;
        return;
      }
    }
    if (state.activeTag) {
      els.contextBanner.hidden = false;
      els.contextBanner.className = 'context-banner banner-routine';
      els.contextBanner.innerHTML = `
        <span>Filtering by tag <strong>#${escapeHtml(state.activeTag)}</strong></span>
        <button type="button" class="btn-secondary btn-xs" id="btn-banner-clear-tag">Clear tag</button>
      `;
      const btn = $('btn-banner-clear-tag');
      if (btn) {
        btn.addEventListener('click', () => {
          state.activeTag = null;
          renderAll();
        });
      }
      return;
    }
    els.contextBanner.hidden = true;
  }

  function renderBookmarkItem(item, idx) {
    const { bm, matchedFullText, snippet, terms } = item;
    const domain = getDomain(bm.url);
    const letter = (domain[0] || bm.title[0] || 'B').toUpperCase();
    const bg = getMonogramColor(domain);
    const folderName = getFolderPathString(bm.folderId);
    const isSelected = idx === state.selectedIndex;
    const isBroken = bm.status === 'broken';
    const isPub = isBookmarkPublic(bm);

    const titleHtml = buildHighlightedText(bm.title, terms);
    const descHtml = bm.description ? buildHighlightedText(bm.description, terms) : '';

    const tagsHtml = (bm.tags || [])
      .map((t) => `<span class="bm-tag">#${escapeHtml(t)}</span>`)
      .join('');

    const snippetHtml = snippet
      ? `<div class="bm-snippet"><span class="snippet-tag">Full-Text Match</span>${snippet}</div>`
      : '';

    const brokenBadge = isBroken
      ? `<span class="bm-status-broken" title="Link broken — Wayback fallback available">&#9888; Broken</span>`
      : '';

    return `
      <article class="bm-item${isSelected ? ' selected' : ''}${isBroken ? ' is-broken' : ''}" role="listitem" data-bm-id="${escapeHtml(bm.id)}" data-idx="${idx}">
        <div class="bm-favicon" style="background:${bg}" aria-hidden="true">${escapeHtml(letter)}</div>
        <div class="bm-main">
          <div class="bm-title-row">
            <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="bm-title" data-open-link="${escapeHtml(bm.id)}">${titleHtml}</a>
            <span class="bm-domain">${escapeHtml(domain)}</span>
            ${brokenBadge}
          </div>
          ${descHtml ? `<p class="bm-desc">${descHtml}</p>` : ''}
          ${snippetHtml}
          <div class="bm-meta">
            <span class="bm-folder-badge">${isPub ? '&#127760;' : '&#128274;'} ${escapeHtml(folderName)}</span>
            ${tagsHtml}
            <span class="bm-flips">&#8635; ${bm.flipCount || 1} flips</span>
            <span>&middot; ${formatDate(bm.savedAt)}</span>
            ${matchedFullText && !snippet ? '<span class="snippet-tag">Indexed Match</span>' : ''}
          </div>
        </div>
        <div class="bm-actions">
          <button type="button" class="bm-action-btn${bm.inDailyRoutine ? ' routine-active' : ''}" data-action="routine" data-bm-id="${escapeHtml(bm.id)}" title="Toggle My Daily Routine">
            &#9749;
          </button>
          <button type="button" class="bm-action-btn" data-action="inspect" data-bm-id="${escapeHtml(bm.id)}" title="Inspect &amp; Reader Snapshot (e)">
            Inspect
          </button>
          <button type="button" class="bm-action-btn" data-action="delete" data-bm-id="${escapeHtml(bm.id)}" title="Delete bookmark">
            &times;
          </button>
        </div>
      </article>
    `;
  }

  function renderAll() {
    renderSidebar();
    renderWorkspace();
    if (state.inspectedId) {
      const exists = state.bookmarks.some((b) => b.id === state.inspectedId);
      if (exists) {
        renderDrawerContent();
      } else {
        closeDrawer();
      }
    }
  }

  /* ------------------------------------------------------------------------
     Slide-Over Inspector & Editor Drawer
     ------------------------------------------------------------------------ */
  function openDrawer(bmId, tab = 'inspect') {
    state.inspectedId = bmId;
    state.drawerTab = tab;
    els.drawerBackdrop.hidden = false;
    els.inspectorDrawer.hidden = false;
    renderDrawerContent();
  }

  function closeDrawer() {
    state.inspectedId = null;
    els.drawerBackdrop.hidden = true;
    els.inspectorDrawer.hidden = true;
  }

  function renderDrawerContent() {
    const bm = state.bookmarks.find((b) => b.id === state.inspectedId);
    if (!bm) return;

    // Switch tab visibility
    els.inspectorDrawer.querySelectorAll('.drawer-tab').forEach((t) => {
      const active = t.dataset.drawerTab === state.drawerTab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    els.drawerPanelInspect.hidden = state.drawerTab !== 'inspect';
    els.drawerPanelEdit.hidden = state.drawerTab !== 'edit';

    // Populate Inspect View
    const domain = getDomain(bm.url);
    els.inspectFavicon.textContent = (domain[0] || bm.title[0] || 'B').toUpperCase();
    els.inspectFavicon.style.background = getMonogramColor(domain);
    els.drawerTitle.textContent = bm.title;
    els.inspectUrl.textContent = bm.url;
    els.inspectUrl.href = bm.url;
    els.inspectOpenBtn.href = bm.url;
    els.inspectRoutineBtn.innerHTML = bm.inDailyRoutine ? '&#9749; In Daily Routine' : '&#9749; Add to Routine';
    els.inspectRoutineBtn.classList.toggle('btn-primary', bm.inDailyRoutine);
    els.inspectRoutineBtn.classList.toggle('btn-secondary', !bm.inDailyRoutine);

    // Health & Wayback Card
    const waybackUrl = `https://web.archive.org/web/*/${encodeURIComponent(bm.url)}`;
    if (bm.status === 'broken') {
      els.inspectHealthCard.className = 'health-card status-broken';
      els.inspectHealthCard.innerHTML = `
        <div class="health-row">
          <strong>&#9888; Broken Link (404 / Unreachable)</strong>
          <button type="button" class="btn-secondary btn-xs" id="btn-mark-healthy">Mark Healthy</button>
        </div>
        <p style="margin:0;">This page could not be reached during the last check (${formatDate(bm.lastCheckedAt)}). Your cached Reader Snapshot is preserved below, or view the historical archive:</p>
        <div>
          <a href="${waybackUrl}" target="_blank" rel="noopener noreferrer" class="wayback-btn">&#128336; Open in Wayback Machine &nearr;</a>
        </div>
      `;
      const markBtn = $('btn-mark-healthy');
      if (markBtn) {
        markBtn.addEventListener('click', () => {
          bm.status = 'ok';
          bm.lastCheckedAt = new Date().toISOString();
          saveData();
          renderAll();
          showToast('Marked link as healthy');
        });
      }
    } else if (bm.status === 'redirect') {
      els.inspectHealthCard.className = 'health-card status-redirect';
      els.inspectHealthCard.innerHTML = `
        <div class="health-row">
          <strong>&#8618; Redirect Detected (301)</strong>
          <a href="${waybackUrl}" target="_blank" rel="noopener noreferrer" class="link-btn">Wayback Archive &nearr;</a>
        </div>
      `;
    } else {
      els.inspectHealthCard.className = 'health-card status-ok';
      els.inspectHealthCard.innerHTML = `
        <div class="health-row">
          <strong>&#10003; Healthy Link (200 OK)</strong>
          <a href="${waybackUrl}" target="_blank" rel="noopener noreferrer" class="link-btn">Wayback Snapshot &nearr;</a>
        </div>
      `;
    }

    // Metadata Grid
    const isPub = isBookmarkPublic(bm);
    els.inspectMetaGrid.innerHTML = `
      <div><dt>Folder</dt><dd>${escapeHtml(getFolderPathString(bm.folderId))}</dd></div>
      <div><dt>Visibility</dt><dd>${isPub ? 'Public Directory' : 'Private'}</dd></div>
      <div><dt>Saved</dt><dd>${formatDate(bm.savedAt)}</dd></div>
      <div><dt>Community Flips</dt><dd>${bm.flipCount || 1} flips</dd></div>
    `;

    // Notes & Tags
    els.inspectNotes.textContent = bm.description && bm.description.trim()
      ? bm.description
      : 'No personal notes added yet.';

    els.inspectTags.innerHTML = (bm.tags && bm.tags.length)
      ? bm.tags.map((t) => `<span class="bm-tag">#${escapeHtml(t)}</span>`).join('')
      : '<span style="color:var(--bf-text-location);font-size:12.5px;">Untagged</span>';

    // Cached Reader Snapshot (with search highlight if active)
    const terms = parseQuery(state.searchQuery).terms;
    els.inspectSnapshot.innerHTML = bm.indexedText && bm.indexedText.trim()
      ? buildHighlightedText(bm.indexedText, terms)
      : '<em style="color:var(--bf-text-location);">No cached reader text for this bookmark yet. Click Edit to add an excerpt.</em>';

    // Populate Edit Form
    populateFolderSelect(els.editFolder, bm.folderId);
    els.editId.value = bm.id;
    els.editTitle.value = bm.title;
    els.editUrl.value = bm.url;
    els.editStatus.value = bm.status || 'ok';
    els.editTags.value = (bm.tags || []).join(', ');
    els.editDescription.value = bm.description || '';
    els.editIndexedText.value = bm.indexedText || '';
    els.editRoutine.checked = !!bm.inDailyRoutine;
  }

  /* ------------------------------------------------------------------------
     Folder Select Helper
     ------------------------------------------------------------------------ */
  function populateFolderSelect(selectEl, selectedId, includeRootOption = false, excludeFolderId = null) {
    const excluded = excludeFolderId ? getDescendantFolderIds(excludeFolderId) : new Set();
    const options = [];
    if (includeRootOption) {
      options.push(`<option value="">(Top-level folder)</option>`);
    }

    function appendLevel(parentId, depth) {
      const list = state.folders.filter((f) => (f.parentId || null) === parentId);
      for (const f of list) {
        if (excluded.has(f.id)) continue;
        const indent = depth > 0 ? '\u00A0\u00A0'.repeat(depth) + '↳ ' : '';
        const sel = f.id === selectedId ? ' selected' : '';
        options.push(`<option value="${escapeHtml(f.id)}"${sel}>${indent}${escapeHtml(f.name)}</option>`);
        appendLevel(f.id, depth + 1);
      }
    }
    appendLevel(null, 0);
    selectEl.innerHTML = options.join('');
  }

  /* ------------------------------------------------------------------------
     Modals Management
     ------------------------------------------------------------------------ */
  function closeAllModals() {
    els.modalBackdrop.hidden = true;
    els.modalBackflipIt.hidden = true;
    els.modalFolder.hidden = true;
    els.modalIo.hidden = true;
    els.modalShortcuts.hidden = true;
  }

  function openModal(modalEl) {
    closeAllModals();
    els.modalBackdrop.hidden = false;
    modalEl.hidden = false;
  }

  function openBackflipItModal(initialTab = 'simulator', prefill = null) {
    openModal(els.modalBackflipIt);
    switchBackflipItTab(initialTab);

    const defaultFolder =
      state.activeView === 'folder' && state.activeFolderId
        ? state.activeFolderId
        : (state.folders[0] ? state.folders[0].id : '');
    populateFolderSelect(els.bfFolder, defaultFolder);

    if (prefill) {
      els.bfUrl.value = prefill.url || '';
      els.bfTitle.value = prefill.title || '';
      els.bfTags.value = prefill.tags || '';
      els.bfNotes.value = prefill.notes || '';
      els.bfSnapshot.value = prefill.snapshot || '';
      els.bfRoutine.checked = false;
    } else {
      // Pre-load first preset for instant 1-click simulation delight
      applySimPreset(SIM_PRESETS[0]);
    }

    buildBookmarkletHref();
    if (initialTab === 'simulator') {
      setTimeout(() => els.bfTitle.focus(), 30);
    }
  }

  function switchBackflipItTab(tab) {
    els.modalBackflipIt.querySelectorAll('.modal-tab').forEach((t) => {
      const active = t.dataset.bfTab === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    els.bfPanelSimulator.hidden = tab !== 'simulator';
    els.bfPanelBookmarklet.hidden = tab !== 'bookmarklet';
  }

  function applySimPreset(preset) {
    els.bfUrl.value = preset.url;
    els.bfTitle.value = preset.title;
    els.bfTags.value = preset.tags;
    els.bfNotes.value = preset.notes;
    els.bfSnapshot.value = preset.snapshot;
    els.bfRoutine.checked = false;
  }

  function buildBookmarkletHref() {
    const baseUrl = window.location.href.split('?')[0].split('#')[0];
    const code = `javascript:(function(){var s=window.getSelection?String(window.getSelection()):'';window.open('${baseUrl}?action=flip&url='+encodeURIComponent(location.href)+'&title='+encodeURIComponent(document.title)+'&selection='+encodeURIComponent(s.slice(0,400)),'backflip_it','width=560,height=640');})();`;
    els.bookmarkletDragLink.href = code;
    els.bookmarkletCode.textContent = code;
  }

  function openFolderModal(folderId = null) {
    openModal(els.modalFolder);
    const folder = folderId ? getFolderById(folderId) : null;

    els.modalFolderTitle.textContent = folder ? 'Edit & Share Folder' : 'New Folder';
    els.fldId.value = folder ? folder.id : '';
    els.fldName.value = folder ? folder.name : '';
    els.fldVisibility.value = folder ? folder.visibility : 'public';
    els.fldDesc.value = folder ? (folder.description || '') : '';
    populateFolderSelect(els.fldParent, folder ? (folder.parentId || '') : '', true, folder ? folder.id : null);

    els.btnDeleteFolder.hidden = !folder;
    updateFolderSharePreview(folder);
    setTimeout(() => els.fldName.focus(), 30);
  }

  function updateFolderSharePreview(folder) {
    if (!folder) {
      els.fldShareBox.hidden = true;
      return;
    }
    els.fldShareBox.hidden = false;
    const isPub = els.fldVisibility.value === 'public';
    const slug = folder.shareSlug || `john/${slugify(els.fldName.value || folder.name)}`;
    els.fldShareUrl.value = `https://backflip.com/u/${slug}`;
    els.fldShareHint.textContent = isPub
      ? 'Public: anyone with this link can browse and Tour this folder.'
      : 'Private: switch Visibility to Public above to enable external sharing.';
  }

  /* ------------------------------------------------------------------------
     Netscape HTML & JSON Import / Export
     ------------------------------------------------------------------------ */
  function exportNetscapeHtml() {
    const lines = [
      '<!DOCTYPE NETSCAPE-Bookmark-file-1>',
      '<!-- Exported from Backflip Revival -->',
      '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
      '<TITLE>Backflip Bookmarks</TITLE>',
      '<H1>Backflip Bookmarks</H1>',
      '<DL><p>'
    ];

    function writeFolder(folder, indent) {
      const ts = Math.floor(new Date(folder.createdAt || Date.now()).getTime() / 1000);
      lines.push(`${indent}<DT><H3 ADD_DATE="${ts}">${escapeHtml(folder.name)}</H3>`);
      lines.push(`${indent}<DL><p>`);

      const bms = state.bookmarks.filter((b) => b.folderId === folder.id);
      for (const bm of bms) {
        const bts = Math.floor(new Date(bm.savedAt || Date.now()).getTime() / 1000);
        const tagsAttr = bm.tags && bm.tags.length ? ` TAGS="${escapeHtml(bm.tags.join(','))}"` : '';
        lines.push(`${indent}  <DT><A HREF="${escapeHtml(bm.url)}" ADD_DATE="${bts}"${tagsAttr}>${escapeHtml(bm.title)}</A>`);
        if (bm.description) {
          lines.push(`${indent}  <DD>${escapeHtml(bm.description)}`);
        }
      }

      const subs = state.folders.filter((f) => f.parentId === folder.id);
      for (const sub of subs) {
        writeFolder(sub, indent + '  ');
      }
      lines.push(`${indent}</DL><p>`);
    }

    const roots = state.folders.filter((f) => !f.parentId);
    for (const root of roots) {
      writeFolder(root, '  ');
    }

    lines.push('</DL><p>');
    downloadFile('backflip-bookmarks.html', lines.join('\n'), 'text/html;charset=utf-8');
    showToast('Downloaded backflip-bookmarks.html');
  }

  function exportJson() {
    const payload = JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        source: 'Backflip Revival (Prototype 2)',
        folders: state.folders,
        bookmarks: state.bookmarks
      },
      null,
      2
    );
    downloadFile('backflip-export.json', payload, 'application/json;charset=utf-8');
    showToast('Downloaded backflip-export.json');
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function runImport(rawText) {
    const text = (rawText || '').trim();
    if (!text) {
      showToast('Please select a file or paste Netscape HTML / JSON first');
      return;
    }

    // Try JSON first
    if (text.startsWith('{') || text.startsWith('[')) {
      try {
        const parsed = JSON.parse(text);
        const importedFolders = Array.isArray(parsed.folders) ? parsed.folders : [];
        const importedBms = Array.isArray(parsed.bookmarks)
          ? parsed.bookmarks
          : (Array.isArray(parsed) ? parsed : []);

        let addedFolders = 0;
        let addedBms = 0;
        const existingFolderIds = new Set(state.folders.map((f) => f.id));
        const existingUrls = new Set(state.bookmarks.map((b) => b.url));

        for (const f of importedFolders) {
          if (f.name && !existingFolderIds.has(f.id)) {
            state.folders.push({
              id: f.id || uid('fld'),
              name: f.name,
              parentId: f.parentId || null,
              visibility: f.visibility === 'private' ? 'private' : 'public',
              shareSlug: f.shareSlug || `john/${slugify(f.name)}`,
              description: f.description || '',
              createdAt: f.createdAt || new Date().toISOString()
            });
            existingFolderIds.add(f.id);
            addedFolders++;
          }
        }

        const fallbackFolder = state.folders[0] ? state.folders[0].id : null;
        for (const b of importedBms) {
          if (b.url && b.title && !existingUrls.has(b.url)) {
            state.bookmarks.unshift({
              id: uid('bm'),
              url: b.url,
              title: b.title,
              description: b.description || '',
              folderId: existingFolderIds.has(b.folderId) ? b.folderId : fallbackFolder,
              tags: Array.isArray(b.tags) ? b.tags : [],
              savedAt: b.savedAt || new Date().toISOString(),
              lastCheckedAt: new Date().toISOString(),
              status: b.status || 'ok',
              inDailyRoutine: !!b.inDailyRoutine,
              flipCount: b.flipCount || 1,
              indexedText: b.indexedText || b.description || ''
            });
            existingUrls.add(b.url);
            addedBms++;
          }
        }

        saveData();
        renderAll();
        closeAllModals();
        showToast(`Imported ${addedBms} bookmarks & ${addedFolders} folders from JSON`);
        return;
      } catch (_) {
        showToast('Invalid JSON format');
        return;
      }
    }

    // Parse Netscape Bookmark HTML
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, 'text/html');
    const rootDl = doc.querySelector('dl');
    if (!rootDl) {
      showToast('Could not find Netscape <DL> bookmark structure');
      return;
    }

    let addedFolders = 0;
    let addedBms = 0;
    const existingUrls = new Set(state.bookmarks.map((b) => b.url));
    const defaultFolderId = state.folders[0] ? state.folders[0].id : null;

    function walkDl(dl, parentFolderId) {
      const children = Array.from(dl.children);
      for (let i = 0; i < children.length; i++) {
        const el = children[i];
        if (el.tagName !== 'DT') continue;

        const h3 = el.querySelector(':scope > h3');
        const link = el.querySelector(':scope > a');

        if (h3) {
          const fname = h3.textContent.trim() || 'Imported Folder';
          let folder = state.folders.find(
            (f) => f.name.toLowerCase() === fname.toLowerCase() && (f.parentId || null) === parentFolderId
          );
          if (!folder) {
            folder = {
              id: uid('fld'),
              name: fname,
              parentId: parentFolderId,
              visibility: 'private',
              shareSlug: `john/${slugify(fname)}`,
              description: 'Imported from browser bookmarks',
              createdAt: new Date().toISOString()
            };
            state.folders.push(folder);
            if (parentFolderId) state.expandedFolders.add(parentFolderId);
            addedFolders++;
          }
          const nestedDl = el.querySelector(':scope > dl') || (children[i + 1] && children[i + 1].tagName === 'DL' ? children[i + 1] : null);
          if (nestedDl) {
            walkDl(nestedDl, folder.id);
          }
        } else if (link) {
          const url = link.getAttribute('href') || '';
          const title = link.textContent.trim() || url;
          if (!url || existingUrls.has(url)) continue;

          let desc = '';
          const next = el.nextElementSibling;
          if (next && next.tagName === 'DD') {
            desc = next.textContent.trim();
          }
          const tagsAttr = link.getAttribute('tags') || '';
          const tags = tagsAttr
            .split(',')
            .map((t) => t.trim().toLowerCase())
            .filter(Boolean);

          state.bookmarks.unshift({
            id: uid('bm'),
            url,
            title,
            description: desc,
            folderId: parentFolderId || defaultFolderId,
            tags,
            savedAt: new Date().toISOString(),
            lastCheckedAt: new Date().toISOString(),
            status: 'ok',
            inDailyRoutine: false,
            flipCount: 1,
            indexedText: desc || `Imported bookmark for ${title} (${getDomain(url)}).`
          });
          existingUrls.add(url);
          addedBms++;
        }
      }
    }

    walkDl(rootDl, null);
    saveData();
    renderAll();
    closeAllModals();
    showToast(`Imported ${addedBms} bookmarks & ${addedFolders} folders from HTML`);
  }

  /* ------------------------------------------------------------------------
     Sidebar Toggle (Desktop & Mobile)
     ------------------------------------------------------------------------ */
  function toggleSidebar() {
    if (window.innerWidth <= 768) {
      const open = els.appShell.classList.toggle('mobile-sidebar-open');
      els.sidebarBackdrop.hidden = !open;
      els.btnSidebarToggle.setAttribute('aria-expanded', String(open));
    } else {
      const collapsed = els.appShell.classList.toggle('sidebar-collapsed');
      els.btnSidebarToggle.setAttribute('aria-expanded', String(!collapsed));
    }
  }

  function closeMobileSidebar() {
    els.appShell.classList.remove('mobile-sidebar-open');
    els.sidebarBackdrop.hidden = true;
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Sidebar toggle & brand home
    els.btnSidebarToggle.addEventListener('click', toggleSidebar);
    els.sidebarBackdrop.addEventListener('click', closeMobileSidebar);
    els.brandHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      state.activeView = 'all';
      state.activeFolderId = null;
      state.activeTag = null;
      state.activeFilter = 'all';
      state.searchQuery = '';
      els.searchInput.value = '';
      renderAll();
    });

    // Search input & scope
    els.searchInput.addEventListener('input', () => {
      state.searchQuery = els.searchInput.value;
      state.selectedIndex = -1;
      renderWorkspace();
    });
    els.btnSearchClear.addEventListener('click', () => {
      state.searchQuery = '';
      els.searchInput.value = '';
      els.searchInput.focus();
      renderWorkspace();
    });
    els.searchScope.addEventListener('change', () => {
      state.searchScope = els.searchScope.value;
      renderWorkspace();
    });

    // Smart Views
    els.smartViewsList.addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-item');
      if (!btn) return;
      state.activeView = btn.dataset.view;
      state.activeFolderId = null;
      state.selectedIndex = -1;
      closeMobileSidebar();
      renderAll();
    });

    // Tag Cloud
    els.tagCloud.addEventListener('click', (e) => {
      const chip = e.target.closest('.tag-chip');
      if (!chip) return;
      const tag = chip.dataset.tag;
      state.activeTag = state.activeTag === tag ? null : tag;
      state.selectedIndex = -1;
      closeMobileSidebar();
      renderAll();
    });
    els.btnClearTag.addEventListener('click', () => {
      state.activeTag = null;
      renderAll();
    });

    // Breadcrumb clicks
    els.breadcrumb.addEventListener('click', (e) => {
      const link = e.target.closest('.breadcrumb-link');
      if (!link) return;
      if (link.dataset.crumbAll) {
        state.activeView = 'all';
        state.activeFolderId = null;
        state.activeTag = null;
      } else if (link.dataset.crumbFolder) {
        state.activeView = 'folder';
        state.activeFolderId = link.dataset.crumbFolder;
      }
      renderAll();
    });

    // Filter Pills
    els.filterPills.addEventListener('click', (e) => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      state.activeFilter = pill.dataset.filter;
      state.selectedIndex = -1;
      renderWorkspace();
    });

    // Sort & Density
    els.sortSelect.addEventListener('change', () => {
      state.sortBy = els.sortSelect.value;
      renderWorkspace();
    });
    els.btnViewList.addEventListener('click', () => {
      state.density = 'list';
      saveData();
      renderWorkspace();
    });
    els.btnViewCard.addEventListener('click', () => {
      state.density = 'card';
      saveData();
      renderWorkspace();
    });

    // Empty state actions
    els.btnEmptyClear.addEventListener('click', () => {
      state.searchQuery = '';
      els.searchInput.value = '';
      state.activeFilter = 'all';
      state.activeTag = null;
      state.searchScope = 'all';
      els.searchScope.value = 'all';
      renderAll();
    });
    els.btnEmptyAdd.addEventListener('click', () => openBackflipItModal('simulator'));

    // Bookmark item clicks (delegated)
    els.bookmarksContainer.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        e.stopPropagation();
        const id = actionBtn.dataset.bmId;
        const action = actionBtn.dataset.action;
        if (action === 'routine') toggleRoutine(id);
        else if (action === 'inspect') openDrawer(id, 'inspect');
        else if (action === 'delete') deleteBookmark(id);
        return;
      }

      // Clicking the actual title <a> opens link and increments flipCount
      const openLink = e.target.closest('[data-open-link]');
      if (openLink) {
        const bm = state.bookmarks.find((b) => b.id === openLink.dataset.openLink);
        if (bm) {
          bm.flipCount = (bm.flipCount || 0) + 1;
          saveData();
        }
        return;
      }

      // Clicking anywhere else on the row/card selects & opens inspector
      const card = e.target.closest('.bm-item');
      if (card) {
        state.selectedIndex = Number(card.dataset.idx);
        renderWorkspace();
        openDrawer(card.dataset.bmId, 'inspect');
      }
    });

    // Drawer Events
    els.btnCloseDrawer.addEventListener('click', closeDrawer);
    els.drawerBackdrop.addEventListener('click', closeDrawer);
    els.inspectorDrawer.querySelectorAll('.drawer-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.drawerTab = tab.dataset.drawerTab;
        renderDrawerContent();
      });
    });
    els.inspectEditBtn.addEventListener('click', () => {
      state.drawerTab = 'edit';
      renderDrawerContent();
    });
    els.btnCancelEdit.addEventListener('click', () => {
      state.drawerTab = 'inspect';
      renderDrawerContent();
    });
    els.inspectRoutineBtn.addEventListener('click', () => {
      if (state.inspectedId) toggleRoutine(state.inspectedId);
    });
    els.inspectDeleteBtn.addEventListener('click', () => {
      if (state.inspectedId) deleteBookmark(state.inspectedId);
    });
    els.drawerPanelEdit.addEventListener('submit', (e) => {
      e.preventDefault();
      const bm = state.bookmarks.find((b) => b.id === els.editId.value);
      if (!bm) return;
      bm.title = els.editTitle.value.trim() || bm.title;
      bm.url = els.editUrl.value.trim() || bm.url;
      bm.folderId = els.editFolder.value || bm.folderId;
      bm.status = els.editStatus.value;
      bm.tags = els.editTags.value
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);
      bm.description = els.editDescription.value.trim();
      bm.indexedText = els.editIndexedText.value.trim();
      bm.inDailyRoutine = els.editRoutine.checked;
      saveData();
      state.drawerTab = 'inspect';
      renderAll();
      showToast('Bookmark updated');
    });

    // Topbar & Sidebar Modal Triggers
    els.btnBackflipIt.addEventListener('click', () => openBackflipItModal('simulator'));
    els.btnOpenBookmarklet.addEventListener('click', () => openBackflipItModal('bookmarklet'));
    els.btnNewFolder.addEventListener('click', () => openFolderModal(null));
    els.btnImportExport.addEventListener('click', () => openModal(els.modalIo));
    els.btnShortcuts.addEventListener('click', () => openModal(els.modalShortcuts));
    els.footerShortcutsBtn.addEventListener('click', () => openModal(els.modalShortcuts));

    els.btnResetDemo.addEventListener('click', () => {
      if (!window.confirm('Reset all folders and bookmarks back to the original demo dataset?')) return;
      const seed = createSeedData();
      state.folders = seed.folders;
      state.bookmarks = seed.bookmarks;
      state.activeView = 'all';
      state.activeFolderId = null;
      state.activeTag = null;
      state.activeFilter = 'all';
      state.searchQuery = '';
      els.searchInput.value = '';
      closeDrawer();
      saveData();
      renderAll();
      showToast('Demo data restored');
    });

    // Modal Backdrop & Close Buttons
    els.modalBackdrop.addEventListener('click', closeAllModals);
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeAllModals);
    });

    // Backflip It! Modal Tabs & Simulator Presets
    els.modalBackflipIt.querySelectorAll('.modal-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchBackflipItTab(tab.dataset.bfTab));
    });
    els.simPresetChips.innerHTML = SIM_PRESETS.map(
      (p, idx) => `<button type="button" class="sim-chip" data-preset="${idx}">${escapeHtml(p.label)}</button>`
    ).join('');
    els.simPresetChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.sim-chip');
      if (!chip) return;
      applySimPreset(SIM_PRESETS[Number(chip.dataset.preset)]);
    });

    els.backflipItForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const url = els.bfUrl.value.trim();
      const title = els.bfTitle.value.trim();
      if (!url || !title) return;

      const tags = els.bfTags.value
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);

      const newBm = {
        id: uid('bm'),
        url,
        title,
        description: els.bfNotes.value.trim(),
        folderId: els.bfFolder.value || (state.folders[0] && state.folders[0].id),
        tags,
        savedAt: new Date().toISOString(),
        lastCheckedAt: new Date().toISOString(),
        status: 'ok',
        inDailyRoutine: els.bfRoutine.checked,
        flipCount: 1,
        indexedText: els.bfSnapshot.value.trim() || els.bfNotes.value.trim() || `${title} — ${getDomain(url)}`
      };
      state.bookmarks.unshift(newBm);
      saveData();
      closeAllModals();
      renderAll();
      showToast(`Backflipped "${title}"!`);
    });

    els.btnCopyBookmarklet.addEventListener('click', () => {
      copyToClipboard(els.bookmarkletCode.textContent, 'Copied bookmarklet code!');
    });

    // Folder Modal Form
    els.fldVisibility.addEventListener('change', () => {
      const folder = els.fldId.value ? getFolderById(els.fldId.value) : null;
      if (folder) updateFolderSharePreview(folder);
    });
    els.btnCopyFolderLink.addEventListener('click', () => {
      copyToClipboard(els.fldShareUrl.value, 'Copied shareable folder link!');
    });
    els.folderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = els.fldName.value.trim();
      if (!name) return;
      const parentId = els.fldParent.value || null;
      const visibility = els.fldVisibility.value;
      const description = els.fldDesc.value.trim();

      if (els.fldId.value) {
        const f = getFolderById(els.fldId.value);
        if (f) {
          f.name = name;
          f.parentId = parentId;
          f.visibility = visibility;
          f.description = description;
          f.shareSlug = `john/${slugify(name)}`;
        }
        showToast(`Updated folder "${name}"`);
      } else {
        const newF = {
          id: uid('fld'),
          name,
          parentId,
          visibility,
          shareSlug: `john/${slugify(name)}`,
          description,
          createdAt: new Date().toISOString()
        };
        state.folders.push(newF);
        if (parentId) state.expandedFolders.add(parentId);
        state.activeView = 'folder';
        state.activeFolderId = newF.id;
        showToast(`Created folder "${name}"`);
      }
      saveData();
      closeAllModals();
      renderAll();
    });

    els.btnDeleteFolder.addEventListener('click', () => {
      const id = els.fldId.value;
      const folder = getFolderById(id);
      if (!folder) return;
      if (!window.confirm(`Delete folder "${folder.name}"? Bookmarks inside will be moved to another folder.`)) return;

      const toRemove = getDescendantFolderIds(id);
      state.folders = state.folders.filter((f) => !toRemove.has(f.id));
      const fallback = folder.parentId && !toRemove.has(folder.parentId)
        ? folder.parentId
        : (state.folders[0] ? state.folders[0].id : null);

      for (const bm of state.bookmarks) {
        if (toRemove.has(bm.folderId)) {
          bm.folderId = fallback;
        }
      }
      if (state.activeFolderId && toRemove.has(state.activeFolderId)) {
        state.activeView = 'all';
        state.activeFolderId = null;
      }
      saveData();
      closeAllModals();
      renderAll();
      showToast(`Deleted folder "${folder.name}"`);
    });

    // Import / Export Modal Events
    els.btnExportHtml.addEventListener('click', exportNetscapeHtml);
    els.btnExportJson.addEventListener('click', exportJson);
    els.btnBrowseFile.addEventListener('click', () => els.importFileInput.click());
    els.importFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        els.importPaste.value = String(reader.result || '');
        showToast(`Loaded ${file.name} — click Import Bookmarks`);
      };
      reader.readAsText(file);
    });
    els.importDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      els.importDropzone.classList.add('dragover');
    });
    els.importDropzone.addEventListener('dragleave', () => {
      els.importDropzone.classList.remove('dragover');
    });
    els.importDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      els.importDropzone.classList.remove('dragover');
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        els.importPaste.value = String(reader.result || '');
        showToast(`Dropped ${file.name} — click Import Bookmarks`);
      };
      reader.readAsText(file);
    });
    els.btnLoadSampleHtml.addEventListener('click', () => {
      els.importPaste.value = SAMPLE_NETSCAPE_HTML;
    });
    els.btnRunImport.addEventListener('click', () => runImport(els.importPaste.value));

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', handleKeydown);
  }

  function toggleRoutine(bmId) {
    const bm = state.bookmarks.find((b) => b.id === bmId);
    if (!bm) return;
    bm.inDailyRoutine = !bm.inDailyRoutine;
    saveData();
    renderAll();
    showToast(bm.inDailyRoutine ? 'Pinned to My Daily Routine' : 'Removed from My Daily Routine');
  }

  function deleteBookmark(bmId) {
    const bm = state.bookmarks.find((b) => b.id === bmId);
    if (!bm) return;
    if (!window.confirm(`Delete "${bm.title}"?`)) return;
    state.bookmarks = state.bookmarks.filter((b) => b.id !== bmId);
    if (state.inspectedId === bmId) closeDrawer();
    saveData();
    renderAll();
    showToast('Bookmark deleted');
  }

  function isTypingInField(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function handleKeydown(e) {
    const modalOpen = !els.modalBackdrop.hidden;
    const drawerOpen = !els.inspectorDrawer.hidden;

    // Cmd+K / Ctrl+K always focuses search
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      closeAllModals();
      els.searchInput.focus();
      els.searchInput.select();
      return;
    }

    // Esc closes modals, drawer, or clears search focus
    if (e.key === 'Escape') {
      if (modalOpen) {
        closeAllModals();
        return;
      }
      if (drawerOpen) {
        closeDrawer();
        return;
      }
      if (document.activeElement === els.searchInput) {
        els.searchInput.blur();
      }
      return;
    }

    if (modalOpen || isTypingInField(document.activeElement)) return;

    if (e.key === '/') {
      e.preventDefault();
      els.searchInput.focus();
      els.searchInput.select();
    } else if (e.key === 'n') {
      e.preventDefault();
      openBackflipItModal('simulator');
    } else if (e.key === 'v') {
      e.preventDefault();
      state.density = state.density === 'list' ? 'card' : 'list';
      saveData();
      renderWorkspace();
      showToast(`Switched to ${state.density === 'list' ? 'Compact List' : 'Card Grid'} view`);
    } else if (e.key === '?') {
      e.preventDefault();
      openModal(els.modalShortcuts);
    } else if (e.key === 'j' || e.key === 'ArrowDown') {
      if (!lastRenderedItems.length) return;
      e.preventDefault();
      state.selectedIndex = Math.min(lastRenderedItems.length - 1, state.selectedIndex + 1);
      renderWorkspace();
      scrollSelectedIntoView();
    } else if (e.key === 'k' || e.key === 'ArrowUp') {
      if (!lastRenderedItems.length) return;
      e.preventDefault();
      state.selectedIndex = Math.max(0, state.selectedIndex <= 0 ? 0 : state.selectedIndex - 1);
      renderWorkspace();
      scrollSelectedIntoView();
    } else if (e.key === 'Enter' && state.selectedIndex >= 0 && lastRenderedItems[state.selectedIndex]) {
      e.preventDefault();
      const bm = lastRenderedItems[state.selectedIndex].bm;
      bm.flipCount = (bm.flipCount || 0) + 1;
      saveData();
      window.open(bm.url, '_blank', 'noopener,noreferrer');
    } else if (e.key === 'e' && state.selectedIndex >= 0 && lastRenderedItems[state.selectedIndex]) {
      e.preventDefault();
      openDrawer(lastRenderedItems[state.selectedIndex].bm.id, 'edit');
    }
  }

  function scrollSelectedIntoView() {
    const el = els.bookmarksContainer.querySelector('.bm-item.selected');
    if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  /* ------------------------------------------------------------------------
     Check URL Query Params (Real Bookmarklet Invocation Support)
     ------------------------------------------------------------------------ */
  function checkBookmarkletParams() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('action') === 'flip') {
        openBackflipItModal('simulator', {
          url: params.get('url') || '',
          title: params.get('title') || '',
          notes: '',
          tags: '',
          snapshot: params.get('selection') || ''
        });
      }
    } catch (_) {
      // Ignore invalid query strings
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    loadData();
    bindEvents();
    renderAll();
    checkBookmarkletParams();
  }

  init();
})();
