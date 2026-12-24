'use strict';

function getSeedData() {
  return {
    hotTopics: [
      { id: 'all', label: 'All Hot Topics' },
      { id: 'web-design', label: 'Web Design' },
      { id: 'ai-dev', label: 'AI & Indie Dev' },
      { id: 'internet-history', label: '90s Internet History' },
      { id: 'cooking', label: 'Cooking & Food' },
      { id: 'productivity', label: 'Reading & Research' }
    ],
    personalFolders: [
      {
        id: 'fld_tech',
        name: 'Technology',
        parentId: null,
        visibility: 'public',
        topic: 'ai-dev',
        description: 'Engineering notes, SQLite FTS5 references, and fast web tools.',
        followers: 14
      },
      {
        id: 'fld_tech_ai',
        name: 'AI & Search Engines',
        parentId: 'fld_tech',
        visibility: 'public',
        topic: 'ai-dev',
        description: 'Full-text indexing, local-first search, and applied ML papers.',
        followers: 9
      },
      {
        id: 'fld_design',
        name: 'Design & Web',
        parentId: null,
        visibility: 'unlisted',
        topic: 'web-design',
        description: 'CSS craft, typography, and classic portal layouts.',
        followers: 6
      },
      {
        id: 'fld_reading',
        name: 'Reading List',
        parentId: null,
        visibility: 'private',
        topic: 'productivity',
        description: 'Long-form essays and books to read over coffee.',
        followers: 0
      },
      {
        id: 'fld_startups',
        name: 'Startups & 90s Web',
        parentId: null,
        visibility: 'public',
        topic: 'internet-history',
        description: 'Web 1.0 history, early San Francisco startups, and Backflip nostalgia.',
        followers: 22
      },
      {
        id: 'fld_recipes',
        name: 'Recipes & Travel',
        parentId: null,
        visibility: 'private',
        topic: 'cooking',
        description: 'Weekend sourdough, ramen broths, and Pacific Coast road trips.',
        followers: 0
      }
    ],
    personalBookmarks: [
      {
        id: 'bm_p1',
        folderId: 'fld_startups',
        title: 'Wayback Machine — Backflip.com (Feb 2004)',
        url: 'https://web.archive.org/web/20040226121445/http://backflip.com/index2.html',
        description: 'The iconic 2004 Backflip homepage featuring What\'s Hot, Public Folders, and My Daily Routine.',
        tags: ['backflip', 'archive', 'web1.0'],
        inDailyRoutine: true,
        flipCount: 148,
        savedAt: '2026-12-01T09:00:00Z',
        indexedText: 'Stop Bookmarking and Start Backflipping Your Favorite Places. Save, organize, full-text search, and share your favorite web pages from any computer with Backflip Public Folders and My Daily Routine.'
      },
      {
        id: 'bm_p2',
        folderId: 'fld_tech_ai',
        title: 'SQLite FTS5 Full-Text Search Extension',
        url: 'https://www.sqlite.org/fts5.html',
        description: 'Official documentation for building blazing-fast full-text search engines with BM25 ranking and snippets.',
        tags: ['sqlite', 'fts5', 'search'],
        inDailyRoutine: true,
        flipCount: 96,
        savedAt: '2026-12-04T16:10:00Z',
        indexedText: 'FTS5 is an SQLite virtual table module that provides full-text search functionality with porter stemming, prefix indexes, bm25() relevance ranking, highlight(), and snippet() auxiliary functions.'
      },
      {
        id: 'bm_p3',
        folderId: 'fld_tech_ai',
        title: 'Simon Willison’s Weblog',
        url: 'https://simonwillison.net/',
        description: 'Daily notes on SQLite, Datasette, LLMs, and pragmatic solo-developer web architecture.',
        tags: ['blog', 'sqlite', 'llm'],
        inDailyRoutine: true,
        flipCount: 112,
        savedAt: '2026-12-06T11:30:00Z',
        indexedText: 'Datasette, SQLite in production, Cloud Run scale-to-zero containers, and prompt engineering notes for small independent software makers.'
      },
      {
        id: 'bm_p4',
        folderId: 'fld_design',
        title: 'MDN Web Docs — CSS Flexbox & Grid Layout',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout',
        description: 'Reference guide for responsive flexbox alignment, flex-wrap, and modern CSS Grid layouts.',
        tags: ['css', 'layout', 'mdn'],
        inDailyRoutine: false,
        flipCount: 84,
        savedAt: '2026-12-08T14:20:00Z',
        indexedText: 'The Flexible Box Module makes it easier to design flexible responsive layout structures using flex-direction, flex-wrap, justify-content, and align-items without float hacks.'
      },
      {
        id: 'bm_p5',
        folderId: 'fld_reading',
        title: 'As We May Think — Vannevar Bush (1945)',
        url: 'https://www.theatlantic.com/magazine/archive/1945/07/as-we-may-think/303881/',
        description: 'The foundational essay envisioning the Memex: personal associative trails of saved knowledge.',
        tags: ['memex', 'hypertext', 'classic'],
        inDailyRoutine: false,
        flipCount: 133,
        savedAt: '2026-12-10T18:45:00Z',
        indexedText: 'A memex is a device in which an individual stores all his books, records, and communications, and which is mechanized so that it may be consulted with exceeding speed and flexibility through associative trails.'
      },
      {
        id: 'bm_p6',
        folderId: 'fld_recipes',
        title: 'Tartine Country Sourdough Bread Guide',
        url: 'https://tartinebakery.com/stories/country-bread',
        description: 'Step-by-step levain, autolyse, bulk fermentation, and Dutch oven baking for crisp country loaves.',
        tags: ['sourdough', 'baking', 'bread'],
        inDailyRoutine: false,
        flipCount: 77,
        savedAt: '2026-12-12T08:15:00Z',
        indexedText: 'High-hydration country sourdough bread using wild levain starter, bread flour, whole wheat, sea salt, gentle coil folds during bulk fermentation, and cold overnight proofing.'
      },
      {
        id: 'bm_p7',
        folderId: 'fld_tech',
        title: 'Google Cloud Run — Pricing & Scale to Zero',
        url: 'https://cloud.google.com/run/pricing',
        description: 'Serverless containers that scale to zero when idle with generous monthly free tier requests.',
        tags: ['cloud-run', 'gcp', 'serverless'],
        inDailyRoutine: false,
        flipCount: 64,
        savedAt: '2026-12-15T10:05:00Z',
        indexedText: 'Google Cloud Run charges only for the CPU and memory used while handling requests. With min-instances set to zero and Cloud Storage FUSE volume mounts, small apps run for pennies or free.'
      },
      {
        id: 'bm_p8',
        folderId: 'fld_startups',
        title: 'Netscape Bookmark File Format Specification',
        url: 'https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa753582(v=vs.85)',
        description: 'The timeless DL/DT/H3 HTML bookmark interchange format supported by browsers since 1995.',
        tags: ['netscape', 'bookmarks', 'html'],
        inDailyRoutine: false,
        flipCount: 53,
        savedAt: '2026-12-16T12:00:00Z',
        indexedText: 'NETSCAPE-Bookmark-file-1 uses nested DL definition lists, H3 folder headings, and A anchor tags with ADD_DATE attributes so users never suffer lock-in.'
      }
    ],
    communityFolders: [
      {
        id: 'cf_web_design',
        title: 'Essential Web Design Tools',
        ownerHandle: 'mayalin_web',
        ownerName: 'Maya Lin',
        ownerBio: 'Design systems architect & collector of crisp typography, color palettes, and classic web craft.',
        topic: 'web-design',
        description: 'Hand-picked CSS references, SVG optimizers, accessible color tools, and layout inspiration.',
        followers: 428,
        followedByMe: true,
        spotlight: true,
        bookmarks: [
          {
            id: 'cbm_1',
            title: 'Every Layout — Algorithmic CSS Patterns',
            url: 'https://every-layout.dev/',
            description: 'Composable intrinsic CSS layout primitives like Stack, Sidebar, Cluster, and Switcher.',
            tags: ['css', 'layout', 'design-systems'],
            flipCount: 312,
            curatorHandle: 'mayalin_web',
            savedAt: '2026-12-18T11:00:00Z',
            indexedText: 'Instead of writing brittle media queries for every breakpoint, use intrinsic web design axioms with CSS Grid and Flexbox to let components adapt naturally.'
          },
          {
            id: 'cbm_2',
            title: 'SVGOMG — Jake Archibald’s SVG Optimizer',
            url: 'https://svgomg.net/',
            description: 'Interactive browser GUI for SVGO to minify icons and logos while previewing every byte saved.',
            tags: ['svg', 'icons', 'performance'],
            flipCount: 245,
            curatorHandle: 'mayalin_web',
            savedAt: '2026-12-14T15:20:00Z',
            indexedText: 'Optimize SVG vector graphics by removing editor metadata, rounding path decimals, and collapsing unnecessary groups directly in the browser.'
          },
          {
            id: 'cbm_3',
            title: 'WebAIM Contrast Checker',
            url: 'https://webaim.org/resources/contrastchecker/',
            description: 'Instant WCAG AA/AAA foreground and background color contrast ratio verifier.',
            tags: ['accessibility', 'color', 'wcag'],
            flipCount: 189,
            curatorHandle: 'mayalin_web',
            savedAt: '2026-12-10T09:40:00Z',
            indexedText: 'Verify normal text, large text, and graphical UI component contrast ratios against WCAG 2.1 Level AA (4.5:1) and Level AAA (7:1) standards.'
          }
        ]
      },
      {
        id: 'cf_90s_history',
        title: 'Late-90s Internet History & Web 1.0',
        ownerHandle: 'retro_computing',
        ownerName: 'Devon Park',
        ownerBio: 'Archivist preserving late-90s San Francisco startup artifacts, early portals, and browser history.',
        topic: 'internet-history',
        description: 'Classic web portals, early social bookmarking pioneers, GeoCities archives, and 1990s hypertext gems.',
        followers: 361,
        followedByMe: false,
        spotlight: false,
        bookmarks: [
          {
            id: 'cbm_4',
            title: 'Web Design Museum — 1990s & 2000s Web Archives',
            url: 'https://www.webdesignmuseum.org/',
            description: 'Curated gallery of over 2,000 classic websites from 1991 to 2006 showing how web UI evolved.',
            tags: ['history', 'web1.0', 'museum'],
            flipCount: 287,
            curatorHandle: 'retro_computing',
            savedAt: '2026-12-19T16:00:00Z',
            indexedText: 'Explore historical screenshots of Yahoo, Netscape, Altavista, GeoCities, and early bookmark portals from the golden era of table-based layouts and crisp 1px borders.'
          },
          {
            id: 'cbm_5',
            title: 'GifCities — The GeoCities Animated GIF Search Engine',
            url: 'https://gifcities.org/',
            description: 'Internet Archive search across 4.5 million classic under-construction signs and spinning mailboxes.',
            tags: ['geocities', 'archive', 'retro'],
            flipCount: 214,
            curatorHandle: 'retro_computing',
            savedAt: '2026-12-17T13:10:00Z',
            indexedText: 'Search millions of animated GIFs extracted from GeoCities personal homepages before the 2009 shutdown, curated by the Internet Archive.'
          }
        ]
      },
      {
        id: 'cf_indie_ai',
        title: 'Indie Dev, SQLite & AI Engineering',
        ownerHandle: 'kyle_ships',
        ownerName: 'Kyle Rivera',
        ownerBio: 'Building small, profitable, zero-bloat web apps with SQLite, Node.js, and Cloud Run.',
        topic: 'ai-dev',
        description: 'Pragmatic papers, local-first databases, low-cost serverless patterns, and developer utilities.',
        followers: 519,
        followedByMe: true,
        spotlight: false,
        bookmarks: [
          {
            id: 'cbm_6',
            title: 'Attention Is All You Need (arXiv)',
            url: 'https://arxiv.org/abs/1706.03762',
            description: 'The landmark 2017 paper introducing the Transformer architecture based on multi-head self-attention.',
            tags: ['ai', 'transformer', 'papers'],
            flipCount: 403,
            curatorHandle: 'kyle_ships',
            savedAt: '2026-12-20T08:30:00Z',
            indexedText: 'We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.'
          },
          {
            id: 'cbm_7',
            title: 'Litestream — Streaming SQLite Replication',
            url: 'https://litestream.io/',
            description: 'Disaster recovery and continuous WAL replication for SQLite databases to S3 or Google Cloud Storage.',
            tags: ['sqlite', 'cloud', 'ops'],
            flipCount: 276,
            curatorHandle: 'kyle_ships',
            savedAt: '2026-12-15T17:45:00Z',
            indexedText: 'Litestream runs as a standalone process that monitors SQLite WAL pages and replicates them continuously to cheap object storage like GCS for pennies a month.'
          }
        ]
      },
      {
        id: 'cf_cooking',
        title: 'Weekend Cooking & Fermentation',
        ownerHandle: 'chef_nora',
        ownerName: 'Nora Takahashi',
        ownerBio: 'Home cook collecting reliable bread, ramen, and cast-iron weeknight recipes.',
        topic: 'cooking',
        description: 'No-nonsense recipes with exact gram measurements and zero life-story scrolling.',
        followers: 294,
        followedByMe: false,
        spotlight: false,
        bookmarks: [
          {
            id: 'cbm_8',
            title: 'Serious Eats — The Food Lab’s Complete Guide to Pan Pizza',
            url: 'https://www.seriouseats.com/foolproof-pan-pizza-recipe',
            description: 'No-knead overnight cast-iron pan pizza with lacy caramelized cheese edges.',
            tags: ['pizza', 'cast-iron', 'cooking'],
            flipCount: 339,
            curatorHandle: 'chef_nora',
            savedAt: '2026-12-11T19:00:00Z',
            indexedText: 'Foolproof pan pizza uses a high-hydration no-knead dough fermented at room temperature overnight, then baked in a well-oiled cast iron skillet at 550 degrees.'
          }
        ]
      }
    ]
  };
}

module.exports = { getSeedData };
