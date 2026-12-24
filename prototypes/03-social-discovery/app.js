/* ==========================================================================
   Backflip Prototype 3: Community & Shared Folders Focus
   Zero-build vanilla ES6 JavaScript with localStorage persistence
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'backflip_proto3_state_v1';

  const TOPICS = [
    { id: 'all', label: 'All Topics' },
    { id: 'Web Design', label: 'Web Design' },
    { id: 'Indie Dev & AI', label: 'Indie Dev & AI' },
    { id: 'Internet History', label: 'Internet History' },
    { id: 'Weekend Cooking', label: 'Weekend Cooking' },
    { id: 'Reading & Essays', label: 'Reading & Essays' },
    { id: 'SF & Travel', label: 'SF & Travel' }
  ];

  const CURATORS = {
    mayalin_web: {
      handle: 'mayalin_web',
      name: 'Maya Lin',
      initials: 'ML',
      role: 'Backflip Spotlight Curator',
      location: 'San Francisco, CA',
      bio: 'Archivist of late-90s web craft, CSS layout nerd, and collector of timeless essays & Mission District espresso bars.',
      memberSince: 'Nov 1999',
      featured: true
    },
    sarah_m: {
      handle: 'sarah_m',
      name: 'Sarah Morales',
      initials: 'SM',
      role: 'Design Systems Lead',
      location: 'Oakland, CA',
      bio: 'Curating practical color, typography, and CSS tools for independent web designers.',
      memberSince: 'Feb 2000'
    },
    dchen: {
      handle: 'dchen',
      name: 'David Chen',
      initials: 'DC',
      role: 'Indie Software Engineer',
      location: 'Seattle, WA',
      bio: 'Local-first apps, lightweight web standards, and practical AI engineering references.',
      memberSince: 'May 2000'
    },
    retro_computing: {
      handle: 'retro_computing',
      name: 'Haley Vance',
      initials: 'HV',
      role: 'Digital Historian',
      location: 'Portland, OR',
      bio: 'Preserving 1996–2003 web directories, early portals, and the joyful golden era of personal homepages.',
      memberSince: 'Dec 1999'
    },
    chef_marcus: {
      handle: 'chef_marcus',
      name: 'Marcus Bell',
      initials: 'MB',
      role: 'Home Baker & Fermenter',
      location: 'Brooklyn, NY',
      bio: 'Weekend sourdough schedules, lacto-fermentation ratios, and weeknight cast-iron staples.',
      memberSince: 'Aug 2001'
    },
    sf_coffee: {
      handle: 'sf_coffee',
      name: 'Elena Park',
      initials: 'EP',
      role: 'Bay Area Explorer',
      location: 'San Francisco, CA',
      bio: 'Independent roasters, hidden stairways, fog-friendly hikes, and neighborhood bakeries across SF.',
      memberSince: 'Jan 2000'
    }
  };

  const SAMPLE_PAGES = [
    {
      label: 'CSS Grid Garden',
      title: 'Grid Garden — A Game for Learning CSS Grid',
      url: 'https://cssgridgarden.com/',
      description: 'Interactive 28-level browser game where you write CSS grid properties to water your carrot garden.',
      tags: ['css', 'design', 'interactive'],
      indexedText: 'Welcome to Grid Garden, where you write CSS code to grow your carrot garden. Use grid-column-start, grid-template-columns, and fr units to water only the areas with carrots.'
    },
    {
      label: 'Mother of All Demos',
      title: 'Douglas Engelbart — The Mother of All Demos (1968)',
      url: 'https://dougengelbart.org/content/view/209/',
      description: 'Historic 1968 live demonstration introducing the computer mouse, hypertext, video conferencing, and collaborative editing.',
      tags: ['history', 'hypertext', 'computing'],
      indexedText: 'On December 9, 1968 in San Francisco, Douglas Engelbart and the Augmentation Research Center demonstrated NLS: hypertext links, outlining, shared-screen collaboration, and the corded mouse.'
    },
    {
      label: 'Tartine Country Loaf',
      title: 'Tartine Bakery Country Sourdough Bread Guide',
      url: 'https://tartinebakery.com/stories/country-bread',
      description: 'High-hydration naturally leavened country loaf method with autolyse, coil folds, and Dutch oven bake.',
      tags: ['sourdough', 'baking', 'sf'],
      indexedText: 'Combine active leaven with warm water, bread flour, and whole wheat. Perform bulk fermentation with four sets of gentle stretch-and-folds every thirty minutes before cold proofing overnight.'
    },
    {
      label: 'Stripe Press',
      title: 'Stripe Press — Books for Economic & Technological Progress',
      url: 'https://press.stripe.com/',
      description: 'Curated nonfiction books on engineering, scientific discovery, and building enduring institutions.',
      tags: ['books', 'reading', 'startups'],
      indexedText: 'Stripe Press publishes ideas about progress, including The Dream Machine, Working in Public, Scaling People, and Poor Charlie Almanack.'
    }
  ];

  /* --------------------------------------------------------------------------
     Seed Data Factory
     -------------------------------------------------------------------------- */
  function createSeedState() {
    const personalFolders = [
      {
        id: 'fld_tech',
        name: 'Technology',
        parentId: null,
        visibility: 'private',
        topic: 'Indie Dev & AI',
        description: 'Core engineering references, specs, and everyday developer utilities.',
        createdAt: '2026-01-10T10:00:00Z'
      },
      {
        id: 'fld_tech_web',
        name: 'Web Engineering',
        parentId: 'fld_tech',
        visibility: 'unlisted',
        topic: 'Web Design',
        description: 'HTML, CSS, browser standards, and zero-build web craftsmanship.',
        createdAt: '2026-01-12T10:00:00Z'
      },
      {
        id: 'fld_tech_ai',
        name: 'AI & Indie Dev',
        parentId: 'fld_tech',
        visibility: 'private',
        topic: 'Indie Dev & AI',
        description: 'Local-first software, SQLite tricks, and practical LLM engineering.',
        createdAt: '2026-01-15T10:00:00Z'
      },
      {
        id: 'fld_design',
        name: 'Design & Web',
        parentId: null,
        visibility: 'private',
        topic: 'Web Design',
        description: 'Typography, color systems, SVG craft, and interface inspiration.',
        createdAt: '2026-01-18T10:00:00Z'
      },
      {
        id: 'fld_reading',
        name: 'Reading List',
        parentId: null,
        visibility: 'private',
        topic: 'Reading & Essays',
        description: 'Long-form essays, computer history, and calm weekend reads.',
        createdAt: '2026-01-20T10:00:00Z'
      },
      {
        id: 'fld_history',
        name: 'Startups & History',
        parentId: null,
        visibility: 'public',
        topic: 'Internet History',
        description: 'Nostalgic late-90s web portals, San Francisco dot-com roots, and timeless founder essays.',
        createdAt: '2026-01-22T10:00:00Z'
      },
      {
        id: 'fld_recipes',
        name: 'Recipes & Travel',
        parentId: null,
        visibility: 'private',
        topic: 'Weekend Cooking',
        description: 'Go-to weekend dinners, espresso spots, and Bay Area day trips.',
        createdAt: '2026-01-25T10:00:00Z'
      }
    ];

    const personalBookmarks = [
      {
        id: 'bm_p1',
        folderId: 'fld_tech_web',
        title: 'MDN Web Docs',
        url: 'https://developer.mozilla.org/en-US/',
        description: 'Authoritative reference for HTML5, CSS Grid, Flexbox, and modern DOM APIs.',
        tags: ['reference', 'css', 'javascript'],
        inDailyRoutine: true,
        flipCount: 164,
        savedAt: '2026-12-10T09:00:00Z',
        indexedText: 'MDN Web Docs provides open documentation for Web technologies including CSS flex-wrap, grid-template-areas, Fetch API, localStorage, and accessible ARIA landmark roles.'
      },
      {
        id: 'bm_p2',
        folderId: 'fld_tech_web',
        title: 'Can I use... Browser Support Tables',
        url: 'https://caniuse.com/',
        description: 'Up-to-date compatibility tables for modern HTML, CSS, and JavaScript features.',
        tags: ['browsers', 'css', 'standards'],
        inDailyRoutine: false,
        flipCount: 118,
        savedAt: '2026-12-08T14:20:00Z',
        indexedText: 'Check cross-browser support for container queries, CSS nesting, popover API, view transitions, and ES6 modules across Chrome, Firefox, and Safari.'
      },
      {
        id: 'bm_p3',
        folderId: 'fld_tech_web',
        title: 'Josh W. Comeau — Interactive Guide to CSS Grid',
        url: 'https://www.joshwcomeau.com/css/interactive-guide-to-grid/',
        description: 'Crystal-clear mental model for implicit tracks, minmax(), and fluid responsive layouts.',
        tags: ['css', 'tutorial', 'layout'],
        inDailyRoutine: false,
        flipCount: 149,
        savedAt: '2026-12-06T11:30:00Z',
        indexedText: 'CSS Grid allows two-dimensional layouts with fractional units, auto-fill, repeat(), and explicit grid line placement without media query spaghetti.'
      },
      {
        id: 'bm_p4',
        folderId: 'fld_tech_ai',
        title: 'SQLite FTS5 Full-Text Search Extension',
        url: 'https://www.sqlite.org/fts5.html',
        description: 'Official documentation for building blazing-fast local full-text search engines with BM25 ranking.',
        tags: ['sqlite', 'search', 'database'],
        inDailyRoutine: false,
        flipCount: 92,
        savedAt: '2026-12-04T16:10:00Z',
        indexedText: 'FTS5 is an SQLite virtual table module that provides full-text search functionality with porter stemming, prefix indexes, highlight(), and snippet() auxiliary functions.'
      },
      {
        id: 'bm_p5',
        folderId: 'fld_tech_ai',
        title: 'Simon Willison’s Weblog',
        url: 'https://simonwillison.net/',
        description: 'Daily field notes on Datasette, SQLite, practical LLM tooling, and open-source craft.',
        tags: ['ai', 'python', 'indie-dev'],
        inDailyRoutine: true,
        flipCount: 175,
        savedAt: '2026-12-14T08:15:00Z',
        indexedText: 'Notes on building small focused tools, running local transformer models, structured extraction, and keeping a personal linkblog of useful web discoveries.'
      },
      {
        id: 'bm_p6',
        folderId: 'fld_tech_ai',
        title: 'Local-First Software: You Own Your Data',
        url: 'https://www.inkandswitch.com/local-first/',
        description: 'Foundational Ink & Switch essay on fast, offline-capable software that respects user ownership.',
        tags: ['local-first', 'architecture', 'crdt'],
        inDailyRoutine: false,
        flipCount: 131,
        savedAt: '2026-12-01T19:00:00Z',
        indexedText: 'Local-first software keeps the primary copy of your data on your own device using CRDTs, enabling instant latency, offline work, and long-term preservation.'
      },
      {
        id: 'bm_p7',
        folderId: 'fld_tech',
        title: 'Hacker News',
        url: 'https://news.ycombinator.com/',
        description: 'Daily pulse of software engineering, startups, and retro computing discussions.',
        tags: ['news', 'tech', 'community'],
        inDailyRoutine: true,
        flipCount: 210,
        savedAt: '2026-12-15T07:30:00Z',
        indexedText: 'Show HN projects, Ask HN threads, systems programming deep dives, and discussions on independent web tools.'
      },
      {
        id: 'bm_p8',
        folderId: 'fld_design',
        title: 'Practical Typography by Matthew Butterick',
        url: 'https://practicaltypography.com/',
        description: 'The essential online book on crisp hierarchy, line length, spacing, and readable web type.',
        tags: ['typography', 'design', 'book'],
        inDailyRoutine: false,
        flipCount: 138,
        savedAt: '2026-11-28T13:00:00Z',
        indexedText: 'Good typography is measured by how well it reinforces the meaning of the text. Keep line lengths between 45 and 90 characters and use restrained point-size contrast.'
      },
      {
        id: 'bm_p9',
        folderId: 'fld_design',
        title: 'SVGOMG — Jake Archibald’s SVG Optimizer',
        url: 'https://jakearchibald.github.io/svgomg/',
        description: 'Clean up exported vector icons and logos with live visual diffing and precision sliders.',
        tags: ['svg', 'tools', 'icons'],
        inDailyRoutine: false,
        flipCount: 104,
        savedAt: '2026-11-25T15:40:00Z',
        indexedText: 'Optimize SVG markup in the browser using SVGO, stripping redundant metadata, collapsing groups, and rounding path coordinates.'
      },
      {
        id: 'bm_p10',
        folderId: 'fld_design',
        title: 'Coolors — Color Contrast & Palette Checker',
        url: 'https://coolors.co/contrast-checker',
        description: 'Quick WCAG AA/AAA accessibility checker for bold purple, orange, and yellow brand palettes.',
        tags: ['color', 'accessibility', 'ui'],
        inDailyRoutine: false,
        flipCount: 89,
        savedAt: '2026-11-22T12:00:00Z',
        indexedText: 'Verify foreground and background luminance ratios for readable headings, buttons, and body copy across light and warm cream surfaces.'
      },
      {
        id: 'bm_p11',
        folderId: 'fld_reading',
        title: 'As We May Think — Vannevar Bush (1945)',
        url: 'https://www.theatlantic.com/magazine/archive/1945/07/as-we-may-think/303881/',
        description: 'The visionary Atlantic essay imagining the Memex—associative trails and personal knowledge indexes.',
        tags: ['essays', 'memex', 'hypertext'],
        inDailyRoutine: false,
        flipCount: 156,
        savedAt: '2026-11-19T20:10:00Z',
        indexedText: 'Consider a future device for individual use, a mechanized private file and library called the Memex, where associative trails of links can be shared with friends.'
      },
      {
        id: 'bm_p12',
        folderId: 'fld_reading',
        title: 'Robin Sloan — An App Can Be a Home-Cooked Meal',
        url: 'https://www.robinsloan.com/notes/home-cooked-app/',
        description: 'Warm manifesto for small, personal software built for a handful of friends rather than mega-scale.',
        tags: ['essays', 'indie-web', 'software'],
        inDailyRoutine: false,
        flipCount: 144,
        savedAt: '2026-11-16T18:00:00Z',
        indexedText: 'When you liberate programming from the requirement to be general and professional, it becomes a different activity altogether—like cooking a meal for people you love.'
      },
      {
        id: 'bm_p13',
        folderId: 'fld_reading',
        title: 'Kottke.org — Home of Fine Hypertext Products',
        url: 'https://kottke.org/',
        description: 'One of the longest-running human-curated link blogs on the web, active since 1998.',
        tags: ['blog', 'curation', 'culture'],
        inDailyRoutine: true,
        flipCount: 122,
        savedAt: '2026-12-12T08:45:00Z',
        indexedText: 'Jason Kottke shares daily links on art, science, design, film, and internet culture—proving human curation outlasts algorithms.'
      },
      {
        id: 'bm_p14',
        folderId: 'fld_history',
        title: 'Wayback Machine: Backflip.com (May 2000 Snapshot)',
        url: 'https://web.archive.org/web/20000511000000*/http://www.backflip.com',
        description: 'Original San Francisco portal: "Stop Bookmarking and Start Backflipping Your Favorite Places!"',
        tags: ['backflip', '1999', 'archive'],
        inDailyRoutine: false,
        flipCount: 198,
        savedAt: '2026-12-16T10:00:00Z',
        indexedText: 'Get your own Personal Directory and Search Engine. My Daily Routine, Public Folders, What is Hot on Backflip, and one-click Netscape Navigator bookmark import.'
      },
      {
        id: 'bm_p15',
        folderId: 'fld_history',
        title: 'Slashdot: News for Nerds, Stuff that Matters',
        url: 'https://slashdot.org/',
        description: 'Classic late-90s tech community portal that pioneered threaded moderation and open-source news.',
        tags: ['retro', '1999', 'community'],
        inDailyRoutine: false,
        flipCount: 84,
        savedAt: '2026-11-12T17:30:00Z',
        indexedText: 'Founded in 1997, Slashdot brought Linux, Netscape source releases, and the Slashdot Effect to early web readers.'
      },
      {
        id: 'bm_p16',
        folderId: 'fld_history',
        title: 'Space Jam (1996) Original Website',
        url: 'https://www.spacejam.com/1996/',
        description: 'Preserved 1996 Warner Bros. promotional site complete with starfield tile and image-map planet nav.',
        tags: ['retro', '90s-web', 'design'],
        inDailyRoutine: false,
        flipCount: 133,
        savedAt: '2026-11-10T11:00:00Z',
        indexedText: 'Original 1996 HTML tables, spacer GIFs, Jam Central, Planet B-Ball, and classic Netscape 3 era web design preserved intact.'
      },
      {
        id: 'bm_p17',
        folderId: 'fld_history',
        title: 'Paul Graham — Do Things That Don’t Scale',
        url: 'https://paulgraham.com/ds.html',
        description: 'Classic startup essay on manually recruiting early users and delighting a small initial community.',
        tags: ['startups', 'essays', 'founders'],
        inDailyRoutine: false,
        flipCount: 167,
        savedAt: '2026-11-08T09:20:00Z',
        indexedText: 'Startups take off because the founders make them take off. Recruit users manually, give them an insanely great experience, and focus on a tight niche first.'
      },
      {
        id: 'bm_p18',
        folderId: 'fld_recipes',
        title: 'Serious Eats — The Food Lab Crispy Roast Potatoes',
        url: 'https://www.seriouseats.com/the-best-roast-potatoes-ever-recipe',
        description: 'Baking soda alkaline water parboil trick for shatteringly crisp edges and fluffy centers.',
        tags: ['cooking', 'potatoes', 'weekend'],
        inDailyRoutine: false,
        flipCount: 141,
        savedAt: '2026-12-03T18:30:00Z',
        indexedText: 'Boil Yukon Gold or russet potatoes with half a teaspoon of baking soda to break down pectin on the surface, toss vigorously in rosemary garlic olive oil, and roast at 450F.'
      },
      {
        id: 'bm_p19',
        folderId: 'fld_recipes',
        title: 'SF Funcheap — Bay Area Free Events & Markets',
        url: 'https://sf.funcheap.com/',
        description: 'Neighborhood street fairs, museum free days, and pop-up food markets across San Francisco.',
        tags: ['sf', 'local', 'events'],
        inDailyRoutine: true,
        flipCount: 77,
        savedAt: '2026-12-11T09:15:00Z',
        indexedText: 'San Francisco weekend guide covering Golden Gate Park concerts, Ferry Building farmers market, Mission murals, and independent cinema.'
      },
      {
        id: 'bm_p20',
        folderId: 'fld_recipes',
        title: 'Atlas Obscura — Hidden Wonders of Northern California',
        url: 'https://www.atlasobscura.com/things-to-do/san-francisco-california',
        description: 'Tiled staircases, wave organ, vintage arcade machines at Musée Mécanique, and secret gardens.',
        tags: ['travel', 'sf', 'hidden-gems'],
        inDailyRoutine: false,
        flipCount: 95,
        savedAt: '2026-11-30T14:00:00Z',
        indexedText: 'Discover the 16th Avenue Tiled Steps, the Wave Organ on the Marina jetty, Sutro Baths ruins, and historic mechanical penny arcades at Fisherman Wharf.'
      }
    ];

    const communityFolders = [
      {
        id: 'cf_design_tools',
        title: 'Essential Web Design Tools',
        ownerHandle: 'sarah_m',
        topic: 'Web Design',
        followers: 412,
        updatedAt: '2026-12-20T14:00:00Z',
        description: 'Battle-tested CSS generators, accessible color palettes, SVG optimizers, and typography references.',
        bookmarks: [
          {
            id: 'cbm_1',
            title: 'Utopia — Fluid Responsive Type & Space Calculator',
            url: 'https://utopia.fyi/',
            description: 'Generate smooth CSS clamp() scales for typography and spacing without awkward breakpoint jumps.',
            tags: ['css', 'typography', 'responsive'],
            flipCount: 184,
            curatorHandle: 'sarah_m',
            savedAt: '2026-12-20T10:00:00Z',
            indexedText: 'Fluid responsive design using CSS custom properties and clamp() functions to scale modular type steps smoothly between mobile and desktop viewports.'
          },
          {
            id: 'cbm_2',
            title: 'OKLCH Color Picker & Converter',
            url: 'https://oklch.com/',
            description: 'Perceptually uniform CSS color space picker with P3 gamut previews and fallback hex codes.',
            tags: ['color', 'css', 'design-systems'],
            flipCount: 152,
            curatorHandle: 'sarah_m',
            savedAt: '2026-12-18T11:30:00Z',
            indexedText: 'OKLCH gives predictable lightness and chroma across hues so purple, orange, and yellow UI tokens stay visually balanced.'
          },
          {
            id: 'cbm_3',
            title: 'Lucide — Clean Open-Source SVG Icon Set',
            url: 'https://lucide.dev/',
            description: 'Consistent 24x24 stroke icons you can copy directly as lightweight inline SVG.',
            tags: ['icons', 'svg', 'open-source'],
            flipCount: 129,
            curatorHandle: 'sarah_m',
            savedAt: '2026-12-15T09:00:00Z',
            indexedText: 'Community-maintained fork of Feather Icons with over 1,400 crisp vector icons customizable by stroke width and color.'
          },
          {
            id: 'cbm_4',
            title: 'Every Layout — Algorithmic CSS Primitives',
            url: 'https://every-layout.dev/',
            description: 'Intrinsic web design patterns (Stack, Cluster, Sidebar, Switcher) that adapt automatically.',
            tags: ['css', 'layout', 'architecture'],
            flipCount: 117,
            curatorHandle: 'sarah_m',
            savedAt: '2026-12-12T16:45:00Z',
            indexedText: 'Stop fighting the cascade with brittle breakpoints; compose resilient Flexbox and Grid primitives that respond to content and container width.'
          }
        ]
      },
      {
        id: 'cf_90s_history',
        title: 'Late-90s Internet History',
        ownerHandle: 'retro_computing',
        topic: 'Internet History',
        followers: 389,
        updatedAt: '2026-12-19T18:30:00Z',
        description: 'Early web portals, GeoCities neighborhoods, Netscape Navigator relics, and the birth of social bookmarking.',
        bookmarks: [
          {
            id: 'cbm_5',
            title: 'Web Design Museum (1991–2006 Gallery)',
            url: 'https://www.webdesignmuseum.org/',
            description: 'Curated visual timeline of iconic portals, beveled buttons, pixel icons, and early browser chrome.',
            tags: ['history', 'design', '90s-web'],
            flipCount: 207,
            curatorHandle: 'retro_computing',
            savedAt: '2026-12-19T18:00:00Z',
            indexedText: 'Explore over 2,000 preserved screenshots of Yahoo, Netscape, Backflip, Apple, and GeoCities from the foundational years of the World Wide Web.'
          },
          {
            id: 'cbm_6',
            title: 'GifCities — The GeoCities Animated GIF Search Engine',
            url: 'https://gifcities.org/',
            description: 'Internet Archive search across 4.5 million classic under-construction signs and spinning mailboxes.',
            tags: ['geocities', 'archive', 'retro'],
            flipCount: 171,
            curatorHandle: 'retro_computing',
            savedAt: '2026-12-17T13:10:00Z',
            indexedText: 'Search millions of animated GIFs extracted from GeoCities personal homepages before the 2009 shutdown.'
          },
          {
            id: 'cbm_7',
            title: 'CERN — The First Website Ever Built (1991)',
            url: 'https://info.cern.ch/hypertext/WWW/TheProject.html',
            description: 'Tim Berners-Lee’s original WorldWideWeb project page restored at its historic URL.',
            tags: ['cern', 'hypertext', 'origin'],
            flipCount: 143,
            curatorHandle: 'retro_computing',
            savedAt: '2026-12-14T10:00:00Z',
            indexedText: 'The WorldWideWeb (W3) is a wide-area hypermedia information retrieval initiative aiming to give universal access to a large universe of documents.'
          },
          {
            id: 'cbm_8',
            title: 'Cameron’s World — A Love Letter to the Early Web',
            url: 'https://www.cameronsworld.net/',
            description: 'Hand-crafted web collage celebrating personal homepages, guestbooks, and creative HTML.',
            tags: ['art', 'retro', 'geocities'],
            flipCount: 112,
            curatorHandle: 'retro_computing',
            savedAt: '2026-12-10T15:20:00Z',
            indexedText: 'An evocative digital collage of text and images excavated from archived GeoCities pages from 1994 to 2009.'
          }
        ]
      },
      {
        id: 'cf_indie_ai',
        title: 'Indie Dev & AI Engineering',
        ownerHandle: 'dchen',
        topic: 'Indie Dev & AI',
        followers: 528,
        updatedAt: '2026-12-22T09:15:00Z',
        description: 'Zero-bloat web architecture, SQLite-in-production patterns, and hands-on AI evaluation guides.',
        bookmarks: [
          {
            id: 'cbm_9',
            title: 'Andrej Karpathy — Deep Dive into LLMs Like ChatGPT',
            url: 'https://www.youtube.com/watch?v=7xTGNNLPyMI',
            description: 'Clear, ground-up explanation of pretraining, tokenization, post-training, and reasoning models.',
            tags: ['ai', 'llm', 'engineering'],
            flipCount: 236,
            curatorHandle: 'dchen',
            savedAt: '2026-12-22T09:00:00Z',
            indexedText: 'Walkthrough of how modern transformer language models are trained from internet text, BPE tokenization, supervised fine-tuning, and reinforcement learning.'
          },
          {
            id: 'cbm_10',
            title: 'HTMX — High Power Tools for HTML',
            url: 'https://htmx.org/',
            description: 'Build interactive hypermedia-driven web apps directly from HTML attributes without heavy JS bundles.',
            tags: ['html', 'hypermedia', 'indie-dev'],
            flipCount: 162,
            curatorHandle: 'dchen',
            savedAt: '2026-12-18T17:00:00Z',
            indexedText: 'htmx gives you access to AJAX, CSS Transitions, WebSockets and Server Sent Events directly in HTML using hx-get, hx-post, and hx-swap.'
          },
          {
            id: 'cbm_11',
            title: 'Litestream — Streaming Replication for SQLite',
            url: 'https://litestream.io/',
            description: 'Run single-node SQLite databases safely in production with continuous S3 disaster recovery.',
            tags: ['sqlite', 'ops', 'backend'],
            flipCount: 134,
            curatorHandle: 'dchen',
            savedAt: '2026-12-13T12:00:00Z',
            indexedText: 'Litestream runs as a background process that monitors SQLite WAL files and continuously replicates pages to object storage for point-in-time recovery.'
          },
          {
            id: 'cbm_12',
            title: 'Hamel Husain — Your AI Product Needs Evals',
            url: 'https://hamel.dev/blog/posts/evals/',
            description: 'Practical playbook for error analysis, domain-specific grading rubrics, and iterative prompt testing.',
            tags: ['ai', 'evals', 'product'],
            flipCount: 148,
            curatorHandle: 'dchen',
            savedAt: '2026-12-11T08:30:00Z',
            indexedText: 'Start by manually inspecting real traces, categorizing failure modes, and building lightweight automated assertions before adding complex LLM judges.'
          }
        ]
      },
      {
        id: 'cf_cooking',
        title: 'Weekend Cooking & Fermentation',
        ownerHandle: 'chef_marcus',
        topic: 'Weekend Cooking',
        followers: 276,
        updatedAt: '2026-12-21T11:00:00Z',
        description: 'High-reward Saturday kitchen projects: sourdough schedules, chili crisp, lacto-pickles, and cast-iron skillets.',
        bookmarks: [
          {
            id: 'cbm_13',
            title: 'The Perfect Loaf — Beginner’s Sourdough Guide',
            url: 'https://www.theperfectloaf.com/beginners-sourdough-bread/',
            description: 'Exact baker’s percentages, dough temperature targets, and step-by-step shaping photos.',
            tags: ['sourdough', 'baking', 'bread'],
            flipCount: 159,
            curatorHandle: 'chef_marcus',
            savedAt: '2026-12-21T10:30:00Z',
            indexedText: 'Bake crusty open-crumb sourdough bread at home using 78% hydration, levain build, autolyse, bulk fermentation at 78F, and cold retard in bannetons.'
          },
          {
            id: 'cbm_14',
            title: 'Woks of Life — Homemade Sichuan Chili Oil',
            url: 'https://thewoksoflife.com/how-to-make-chili-oil/',
            description: 'Infuse neutral oil with star anise, cinnamon, Sichuan peppercorns, and black cardamom over chili flakes.',
            tags: ['sichuan', 'condiments', 'cooking'],
            flipCount: 121,
            curatorHandle: 'chef_marcus',
            savedAt: '2026-12-16T19:00:00Z',
            indexedText: 'Simmer whole aromatics gently in oil, strain, and pour in two temperature stages over toasted crushed red chili flakes and sesame seeds for deep umami crunch.'
          },
          {
            id: 'cbm_15',
            title: 'Noma Guide to Lacto-Fermentation Ratios',
            url: 'https://www.splendidtable.org/story/2018/10/19/lacto-fermented-blueberries',
            description: 'The universal 2% salt-by-weight rule for bright, probiotic plums, blueberries, and summer tomatoes.',
            tags: ['fermentation', 'pickles', 'science'],
            flipCount: 98,
            curatorHandle: 'chef_marcus',
            savedAt: '2026-12-09T14:20:00Z',
            indexedText: 'Weigh produce in grams, toss with exactly 2% non-iodized sea salt, seal in a vacuum bag or brine jar at room temperature for 5 to 7 days of lacto-fermentation.'
          }
        ]
      },
      {
        id: 'cf_sf_coffee',
        title: 'SF Coffee, Parks & Hidden Gems',
        ownerHandle: 'sf_coffee',
        topic: 'SF & Travel',
        followers: 198,
        updatedAt: '2026-12-18T08:00:00Z',
        description: 'A San Francisco local’s folder of independent roasters, foggy coastal trails, and sunny reading benches.',
        bookmarks: [
          {
            id: 'cbm_16',
            title: 'Saint Frank Coffee — Russian Hill Espresso Bar',
            url: 'https://www.saintfrankcoffee.com/',
            description: 'Bright single-origin pour-overs, almond-macadamia milk lattes, and a sunny Polk Street corner.',
            tags: ['sf', 'coffee', 'russian-hill'],
            flipCount: 109,
            curatorHandle: 'sf_coffee',
            savedAt: '2026-12-18T08:00:00Z',
            indexedText: 'San Francisco specialty coffee roaster partnering directly with small family farms in Honduras, Bolivia, and Colombia.'
          },
          {
            id: 'cbm_17',
            title: 'Lands End Trail & Sutro Baths Loop',
            url: 'https://www.nps.gov/goga/planyourvisit/landsend.htm',
            description: 'Dramatic Golden Gate views, cypress groves, and ocean breeze on the northwest edge of San Francisco.',
            tags: ['hiking', 'sf', 'outdoors'],
            flipCount: 127,
            curatorHandle: 'sf_coffee',
            savedAt: '2026-12-13T15:00:00Z',
            indexedText: 'Walk the 3.4-mile coastal trail past Mile Rock Beach, historic Sutro Baths ruins, and viewpoints overlooking the Golden Gate Bridge.'
          },
          {
            id: 'cbm_18',
            title: 'Arsicault Bakery — Inner Richmond Croissants',
            url: 'https://arsicault-bakery.com/',
            description: 'Flaky, deeply caramelized butter croissants and kouign-amann worth the morning line.',
            tags: ['bakery', 'sf', 'food'],
            flipCount: 114,
            curatorHandle: 'sf_coffee',
            savedAt: '2026-12-07T09:30:00Z',
            indexedText: 'Family-run French bakery on Arguello Boulevard famous for laminated butter croissants, almond croissants, and ham-and-cheese pastries.'
          }
        ]
      },
      {
        id: 'cf_maya_essays',
        title: 'Timeless Essays & Deep Reading',
        ownerHandle: 'mayalin_web',
        topic: 'Reading & Essays',
        followers: 341,
        updatedAt: '2026-12-22T12:00:00Z',
        description: 'Maya Lin’s Spotlight folder: humane technology, personal libraries, and why small web communities endure.',
        bookmarks: [
          {
            id: 'cbm_19',
            title: 'Bret Victor — Inventing on Principle',
            url: 'https://worrydream.com/#!/InventingOnPrinciple',
            description: 'Landmark talk arguing that creators need an immediate, live connection to what they are creating.',
            tags: ['design', 'computing', 'talk'],
            flipCount: 193,
            curatorHandle: 'mayalin_web',
            savedAt: '2026-12-22T11:30:00Z',
            indexedText: 'Creators need an immediate connection to what they create. Live coding environments, time-scrubbing debuggers, and direct manipulation interfaces.'
          },
          {
            id: 'cbm_20',
            title: 'Craig Mod — Fast Software, the Best Software',
            url: 'https://craigmod.com/essays/fast_software/',
            description: 'Why sub-50ms responsiveness transforms tools from chores into joyful instruments.',
            tags: ['essays', 'ux', 'speed'],
            flipCount: 168,
            curatorHandle: 'mayalin_web',
            savedAt: '2026-12-19T10:15:00Z',
            indexedText: 'Speed is not merely a feature; fast software changes how often you reach for a tool and keeps your train of thought unbroken.'
          },
          {
            id: 'cbm_21',
            title: 'IndieWeb — Own Your Content & Social Graph',
            url: 'https://indieweb.org/',
            description: 'Principles and open protocols for personal websites, RSS feeds, and human-scale web sharing.',
            tags: ['indie-web', 'rss', 'community'],
            flipCount: 137,
            curatorHandle: 'mayalin_web',
            savedAt: '2026-12-14T16:00:00Z',
            indexedText: 'Build for yourself, publish on your own domain, and syndicate thoughtfully across communities using open web standards.'
          }
        ]
      }
    ];

    return {
      personalFolders,
      personalBookmarks,
      communityFolders,
      followedFolderIds: ['cf_design_tools', 'cf_maya_essays'],
      flippedCommunityIds: [],
      clonedCommunityIds: []
    };
  }

  /* --------------------------------------------------------------------------
     State Management & Persistence
     -------------------------------------------------------------------------- */
  let state = loadState();
  let ui = {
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

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.personalFolders) && Array.isArray(parsed.personalBookmarks)) {
          return parsed;
        }
      }
    } catch (err) {
      console.warn('Could not load saved Backflip state:', err);
    }
    const seed = createSeedState();
    saveState(seed);
    return seed;
  }

  function saveState(nextState = state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (err) {
      console.warn('Could not persist Backflip state:', err);
    }
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  /* --------------------------------------------------------------------------
     Helpers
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
      return url;
    }
  }

  function slugify(text) {
    return String(text || 'folder')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'folder';
  }

  function getFolderPath(folderId) {
    const parts = [];
    let curr = state.personalFolders.find(f => f.id === folderId);
    let guard = 0;
    while (curr && guard < 10) {
      parts.unshift(curr.name);
      curr = curr.parentId ? state.personalFolders.find(f => f.id === curr.parentId) : null;
      guard++;
    }
    return parts.join(' > ');
  }

  function getDescendantFolderIds(folderId) {
    const ids = [folderId];
    const queue = [folderId];
    while (queue.length) {
      const current = queue.shift();
      for (const f of state.personalFolders) {
        if (f.parentId === current && !ids.includes(f.id)) {
          ids.push(f.id);
          queue.push(f.id);
        }
      }
    }
    return ids;
  }

  function getBookmarksInPersonalFolder(folderId, includeChildren = true) {
    const ids = includeChildren ? getDescendantFolderIds(folderId) : [folderId];
    return state.personalBookmarks.filter(b => ids.includes(b.folderId));
  }

  function getAllPublicFolders() {
    const yours = state.personalFolders
      .filter(f => f.visibility === 'public')
      .map(f => ({
        id: f.id,
        isPersonal: true,
        title: f.name,
        ownerHandle: 'you',
        topic: f.topic || 'Community',
        followers: 1 + (state.followedFolderIds.includes(f.id) ? 1 : 0),
        updatedAt: f.createdAt || new Date().toISOString(),
        description: f.description || 'Published from your personal My Backflip directory.',
        bookmarks: getBookmarksInPersonalFolder(f.id, true).map(b => ({
          ...b,
          curatorHandle: 'you'
        }))
      }));

    const community = state.communityFolders.map(cf => ({
      ...cf,
      isPersonal: false
    }));

    return [...yours, ...community];
  }

  function getAllTrendingBookmarks() {
    const all = [];
    for (const cf of state.communityFolders) {
      for (const bm of cf.bookmarks) {
        all.push({
          ...bm,
          folderId: cf.id,
          folderTitle: cf.title,
          topic: cf.topic,
          isPersonal: false
        });
      }
    }
    return all;
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function highlightMatches(text, query) {
    const safe = escapeHtml(text || '');
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return safe;
    const escapedTokens = tokens.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escapedTokens.join('|')})`, 'gi');
    return safe.replace(regex, '<mark>$1</mark>');
  }

  function extractSnippet(text, query) {
    if (!text) return '';
    const lower = text.toLowerCase();
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let idx = -1;
    for (const t of tokens) {
      const pos = lower.indexOf(t);
      if (pos !== -1) {
        idx = pos;
        break;
      }
    }
    if (idx === -1) return text.slice(0, 140) + (text.length > 140 ? '…' : '');
    const start = Math.max(0, idx - 45);
    const end = Math.min(text.length, idx + 115);
    return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
  }

  /* --------------------------------------------------------------------------
     Master Render
     -------------------------------------------------------------------------- */
  function renderAll() {
    renderNavCounts();
    renderActiveView();
    if (ui.searchQuery.trim()) {
      renderSearchResults();
    }
  }

  function renderNavCounts() {
    const publicCount = getAllPublicFolders().length;
    const personalCount = state.personalBookmarks.length;
    const routineCount = state.personalBookmarks.filter(b => b.inDailyRoutine).length;

    document.getElementById('nav-public-count').textContent = publicCount;
    document.getElementById('nav-personal-count').textContent = personalCount;
    document.getElementById('nav-routine-count').textContent = routineCount;
  }

  function switchView(viewName) {
    ui.activeView = viewName;
    document.querySelectorAll('.nav-tab').forEach(tab => {
      const active = tab.dataset.view === viewName;
      tab.classList.toggle('is-active', active);
      if (active) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
    document.querySelectorAll('.view-panel').forEach(panel => {
      panel.hidden = panel.dataset.viewPanel !== viewName;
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
    // Stats
    const publicFolders = getAllPublicFolders();
    const totalFlips = getAllTrendingBookmarks().reduce((sum, b) => sum + (b.flipCount || 0), 0)
      + state.personalBookmarks.reduce((sum, b) => sum + (b.flipCount || 0), 0);
    const statsEl = document.getElementById('community-stats');
    statsEl.innerHTML = `
      <div class="stat-pill">
        <span class="stat-value">${totalFlips.toLocaleString()}</span>
        <span class="stat-label">Total Flips</span>
      </div>
      <div class="stat-pill">
        <span class="stat-value">${publicFolders.length}</span>
        <span class="stat-label">Public Folders</span>
      </div>
      <div class="stat-pill">
        <span class="stat-value">${state.followedFolderIds.length}</span>
        <span class="stat-label">Following</span>
      </div>
    `;

    // Hot Topics Pills
    const pillsEl = document.getElementById('hot-topics-pills');
    pillsEl.innerHTML = TOPICS.map(t => `
      <button type="button" class="topic-pill ${ui.selectedTopic === t.id ? 'is-active' : ''}" data-topic="${escapeHtml(t.id)}">
        ${escapeHtml(t.label)}
      </button>
    `).join('');

    // What's Hot Feed
    let hotLinks = getAllTrendingBookmarks();
    if (ui.selectedTopic !== 'all') {
      hotLinks = hotLinks.filter(b => b.topic === ui.selectedTopic);
    }
    if (ui.hotSort === 'flips') {
      hotLinks.sort((a, b) => (b.flipCount || 0) - (a.flipCount || 0));
    } else {
      hotLinks.sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));
    }
    const topLinks = hotLinks.slice(0, 8);
    const feedEl = document.getElementById('whats-hot-feed');

    if (!topLinks.length) {
      feedEl.innerHTML = `<div class="empty-state"><h3>No trending links in this topic yet</h3><p>Try selecting "All Topics" above.</p></div>`;
    } else {
      feedEl.innerHTML = topLinks.map((bm, idx) => {
        const isFlipped = state.flippedCommunityIds.includes(bm.id);
        return `
          <article class="hot-item">
            <div class="hot-rank">#${idx + 1}</div>
            <div class="hot-item-body">
              <div class="hot-item-title-row">
                <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="hot-item-title">${escapeHtml(bm.title)}</a>
                <span class="hot-item-domain">${escapeHtml(getDomain(bm.url))}</span>
              </div>
              <p class="hot-item-desc">${escapeHtml(bm.description)}</p>
              <div class="hot-item-meta">
                <span class="flip-count-badge">&#128293; ${bm.flipCount} flips</span>
                <span>via <button type="button" class="curator-link" data-open-curator="${escapeHtml(bm.curatorHandle)}">@${escapeHtml(bm.curatorHandle)}</button></span>
                <span>in <strong>${escapeHtml(bm.folderTitle)}</strong></span>
                ${(bm.tags || []).slice(0, 3).map(tag => `<span class="tag-chip">#${escapeHtml(tag)}</span>`).join('')}
              </div>
            </div>
            <div class="hot-item-actions">
              <button
                type="button"
                class="btn-flip ${isFlipped ? 'is-flipped' : ''}"
                data-flip-community-id="${escapeHtml(bm.id)}"
              >
                ${isFlipped ? '&#10003; Flipped!' : '+ Flip to My Folders'}
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    // Backflip Spotlight Card
    const spotlight = CURATORS.mayalin_web;
    const mayaFolders = state.communityFolders.filter(f => f.ownerHandle === spotlight.handle);
    const mayaLinksCount = mayaFolders.reduce((s, f) => s + f.bookmarks.length, 0);
    const mayaFlips = mayaFolders.reduce((s, f) => s + f.bookmarks.reduce((x, b) => x + b.flipCount, 0), 0);

    document.getElementById('spotlight-card').innerHTML = `
      <div class="spotlight-banner">
        <div>
          <div class="spotlight-kicker">&#11088; Backflip Spotlight</div>
          <div style="font-size: 13px; opacity: 0.92;">Featured Community Curator</div>
        </div>
        <img src="../../assets/backflip-icon.svg" alt="" style="width:28px;height:28px;">
      </div>
      <div class="spotlight-body">
        <div class="curator-header">
          <div class="curator-avatar">${escapeHtml(spotlight.initials)}</div>
          <div>
            <h3 class="curator-name">${escapeHtml(spotlight.name)}</h3>
            <div class="curator-handle">@${escapeHtml(spotlight.handle)} &bull; ${escapeHtml(spotlight.location)}</div>
          </div>
        </div>
        <p class="curator-bio">${escapeHtml(spotlight.bio)}</p>
        <div class="curator-stats-row">
          <div><span class="curator-stat-num">${mayaFolders.length}</span><span class="curator-stat-lbl">Public Folders</span></div>
          <div><span class="curator-stat-num">${mayaLinksCount}</span><span class="curator-stat-lbl">Curated Links</span></div>
          <div><span class="curator-stat-num">${mayaFlips}</span><span class="curator-stat-lbl">Total Flips</span></div>
        </div>
        <div class="spotlight-folders-list">
          ${mayaFolders.map(f => `
            <div class="spotlight-folder-row">
              <strong>&#128193; ${escapeHtml(f.title)}</strong>
              <button type="button" class="btn btn-xs btn-outline-purple" data-tour-folder="${escapeHtml(f.id)}">Tour It!</button>
            </div>
          `).join('')}
        </div>
        <button type="button" class="btn btn-purple" style="width:100%;" data-open-curator="${escapeHtml(spotlight.handle)}">
          Check out what she backflips &rarr;
        </button>
      </div>
    `;

    // Activity Summary Card
    const myPublicCount = state.personalFolders.filter(f => f.visibility === 'public').length;
    document.getElementById('activity-summary-card').innerHTML = `
      <h3 class="activity-title">&#127760; Your Sharing &amp; Community Pulse</h3>
      <ul class="activity-list">
        <li><strong>${state.personalBookmarks.length}</strong> bookmarks in your My Backflip library</li>
        <li><strong>${myPublicCount}</strong> personal folder${myPublicCount === 1 ? '' : 's'} published to Public Directory</li>
        <li><strong>${state.followedFolderIds.length}</strong> community folders followed</li>
      </ul>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn btn-purple btn-sm" id="btn-activity-manage">Manage My Folders</button>
        <button type="button" class="btn btn-orange btn-sm" id="btn-activity-routine">Open Daily Routine</button>
      </div>
    `;

    // Featured Public Folders Grid
    let folders = getAllPublicFolders();
    if (ui.selectedTopic !== 'all') {
      folders = folders.filter(f => f.topic === ui.selectedTopic);
    }
    const gridEl = document.getElementById('explore-folders-grid');
    if (!folders.length) {
      gridEl.innerHTML = `<div class="empty-state"><h3>No public folders in "${escapeHtml(ui.selectedTopic)}" yet</h3><p>Publish one of your own folders from My Backflip!</p></div>`;
    } else {
      gridEl.innerHTML = folders.map(renderPublicFolderCard).join('');
    }
  }

  function renderPublicFolderCard(folder) {
    const isFollowing = state.followedFolderIds.includes(folder.id);
    const isCloned = state.clonedCommunityIds.includes(folder.id);
    const previewLinks = (folder.bookmarks || []).slice(0, 3);

    return `
      <article class="public-folder-card ${folder.isPersonal ? 'is-yours' : ''}">
        <div class="pf-card-top">
          <div>
            <h3 class="pf-title">&#128194; ${escapeHtml(folder.title)}</h3>
            <div class="pf-owner-row">
              ${folder.isPersonal
                ? `<span class="badge-yours">Published by You</span>`
                : `<button type="button" class="curator-link" data-open-curator="${escapeHtml(folder.ownerHandle)}">@${escapeHtml(folder.ownerHandle)}</button>`
              }
              <span class="badge-topic">${escapeHtml(folder.topic)}</span>
            </div>
          </div>
          ${folder.isPersonal
            ? `<button type="button" class="btn btn-xs btn-outline-purple" data-share-folder="${escapeHtml(folder.id)}">Share</button>`
            : `<button type="button" class="btn-follow ${isFollowing ? 'is-following' : ''}" data-follow-folder="${escapeHtml(folder.id)}">
                ${isFollowing ? '&#10003; Following' : '+ Follow'}
              </button>`
          }
        </div>

        <p class="pf-desc">${escapeHtml(folder.description)}</p>

        <ul class="pf-preview-list">
          ${previewLinks.length
            ? previewLinks.map(bm => `
                <li class="pf-preview-item">
                  <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="pf-preview-link" title="${escapeHtml(bm.title)}">
                    ${escapeHtml(bm.title)}
                  </a>
                  ${folder.isPersonal ? '' : `<button type="button" class="pf-preview-flip" data-flip-community-id="${escapeHtml(bm.id)}">+ Flip</button>`}
                </li>
              `).join('')
            : `<li class="pf-preview-item" style="color:var(--bf-text-muted);">No bookmarks in this folder yet.</li>`
          }
        </ul>

        <div class="pf-card-footer">
          <div class="pf-meta-counts">
            <span><strong>${(folder.bookmarks || []).length}</strong> links</span>
            <span>&bull;</span>
            <span><strong>${folder.followers + (isFollowing && !folder.isPersonal ? 1 : 0)}</strong> followers</span>
          </div>
          <div class="pf-actions">
            <button type="button" class="btn btn-orange btn-xs" data-tour-folder="${escapeHtml(folder.id)}">Tour It!</button>
            ${folder.isPersonal
              ? `<button type="button" class="btn btn-secondary btn-xs" data-open-personal-folder="${escapeHtml(folder.id)}">Edit</button>`
              : `<button type="button" class="btn btn-secondary btn-xs" data-clone-folder="${escapeHtml(folder.id)}">
                  ${isCloned ? '&#10003; Cloned' : 'Clone Folder'}
                </button>`
            }
          </div>
        </div>
      </article>
    `;
  }

  /* --------------------------------------------------------------------------
     VIEW 2: PUBLIC FOLDERS DIRECTORY
     -------------------------------------------------------------------------- */
  function renderPublicDirectoryView() {
    // Populate topic dropdown once
    const topicSelect = document.getElementById('public-topic-filter');
    if (topicSelect.options.length <= 1) {
      TOPICS.filter(t => t.id !== 'all').forEach(t => {
        const opt = document.createElement('option');
        opt.value = t.id;
        opt.textContent = t.label;
        topicSelect.appendChild(opt);
      });
    }
    topicSelect.value = ui.publicTopic;
    document.getElementById('public-sort-select').value = ui.publicSort;

    document.querySelectorAll('#public-filter-tabs .filter-tab').forEach(tab => {
      tab.classList.toggle('is-active', tab.dataset.publicFilter === ui.publicFilter);
    });

    let folders = getAllPublicFolders();
    if (ui.publicFilter === 'following') {
      folders = folders.filter(f => state.followedFolderIds.includes(f.id));
    } else if (ui.publicFilter === 'mine') {
      folders = folders.filter(f => f.isPersonal);
    }

    if (ui.publicTopic !== 'all') {
      folders = folders.filter(f => f.topic === ui.publicTopic);
    }

    if (ui.publicSort === 'followers') {
      folders.sort((a, b) => b.followers - a.followers);
    } else if (ui.publicSort === 'links') {
      folders.sort((a, b) => (b.bookmarks?.length || 0) - (a.bookmarks?.length || 0));
    } else {
      folders.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    }

    const grid = document.getElementById('public-directory-grid');
    if (!folders.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h3>No matching public folders</h3>
          <p>Switch filters or publish one of your own folders from <strong>My Backflip</strong>.</p>
        </div>
      `;
    } else {
      grid.innerHTML = folders.map(renderPublicFolderCard).join('');
    }
  }

  /* --------------------------------------------------------------------------
     VIEW 3: MY BACKFLIP (PERSONAL DIRECTORY + SHARING STUDIO)
     -------------------------------------------------------------------------- */
  function renderMyBackflipView() {
    // Sidebar special counts
    document.getElementById('sidebar-all-count').textContent = state.personalBookmarks.length;
    document.getElementById('sidebar-routine-count').textContent = state.personalBookmarks.filter(b => b.inDailyRoutine).length;
    document.getElementById('sidebar-public-count').textContent = state.personalFolders.filter(f => f.visibility === 'public').length;

    document.querySelectorAll('.sidebar-special-item').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.folderSelect === ui.selectedPersonalFolder);
    });

    // Nested Folder Tree
    const treeEl = document.getElementById('personal-folder-tree');
    const topFolders = state.personalFolders.filter(f => !f.parentId);
    const treeHtml = [];

    for (const parent of topFolders) {
      const pCount = getBookmarksInPersonalFolder(parent.id, true).length;
      treeHtml.push(`
        <button type="button" class="folder-tree-item ${ui.selectedPersonalFolder === parent.id ? 'is-active' : ''}" data-folder-select="${escapeHtml(parent.id)}" role="treeitem">
          <span class="folder-tree-name">&#128193; ${escapeHtml(parent.name)}</span>
          <span class="folder-tree-right">
            <span class="vis-dot ${escapeHtml(parent.visibility)}" title="Visibility: ${escapeHtml(parent.visibility)}"></span>
            <span class="sidebar-badge">${pCount}</span>
          </span>
        </button>
      `);
      const children = state.personalFolders.filter(f => f.parentId === parent.id);
      for (const child of children) {
        const cCount = getBookmarksInPersonalFolder(child.id, true).length;
        treeHtml.push(`
          <button type="button" class="folder-tree-item is-child ${ui.selectedPersonalFolder === child.id ? 'is-active' : ''}" data-folder-select="${escapeHtml(child.id)}" role="treeitem">
            <span class="folder-tree-name">&#8627; ${escapeHtml(child.name)}</span>
            <span class="folder-tree-right">
              <span class="vis-dot ${escapeHtml(child.visibility)}" title="Visibility: ${escapeHtml(child.visibility)}"></span>
              <span class="sidebar-badge">${cCount}</span>
            </span>
          </button>
        `);
      }
    }
    treeEl.innerHTML = treeHtml.join('');

    // Sidebar Following List
    const followed = state.communityFolders.filter(cf => state.followedFolderIds.includes(cf.id));
    document.getElementById('sidebar-following-count').textContent = followed.length;
    document.getElementById('sidebar-following-list').innerHTML = followed.length
      ? followed.map(cf => `
          <button type="button" class="sidebar-following-btn" data-tour-folder="${escapeHtml(cf.id)}">
            <span>${escapeHtml(cf.title)}</span>
            <span>&rarr;</span>
          </button>
        `).join('')
      : `<div style="font-size:11.5px; color:var(--bf-text-muted); padding:4px 6px;">Follow public folders in Explore to keep them handy here.</div>`;

    // Workspace Header & Bookmarks
    const headerEl = document.getElementById('workspace-header');
    let bookmarks = [];

    if (ui.selectedPersonalFolder === '__all__') {
      bookmarks = [...state.personalBookmarks];
      headerEl.innerHTML = `
        <div class="breadcrumb-bar">My Backflip &rsaquo; All Bookmarks</div>
        <div class="workspace-title-row">
          <div>
            <h1 class="workspace-title">&#128218; All Personal Bookmarks</h1>
            <p class="workspace-desc">Every link across your ${state.personalFolders.length} folders, indexed with full-text page snapshots.</p>
          </div>
          <div class="folder-header-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-header-import-export">Import / Export</button>
          </div>
        </div>
      `;
    } else if (ui.selectedPersonalFolder === '__routine__') {
      bookmarks = state.personalBookmarks.filter(b => b.inDailyRoutine);
      headerEl.innerHTML = `
        <div class="breadcrumb-bar">My Backflip &rsaquo; My Daily Routine</div>
        <div class="workspace-title-row">
          <div>
            <h1 class="workspace-title">&#9749; My Daily Routine</h1>
            <p class="workspace-desc">Everyday links pinned for your morning launchpad.</p>
          </div>
          <button type="button" class="btn btn-orange btn-sm" data-switch-view="daily-routine">Open Launchpad View &rarr;</button>
        </div>
      `;
    } else if (ui.selectedPersonalFolder === '__public__') {
      const pubIds = state.personalFolders.filter(f => f.visibility === 'public').map(f => f.id);
      bookmarks = state.personalBookmarks.filter(b => pubIds.includes(b.folderId));
      headerEl.innerHTML = `
        <div class="breadcrumb-bar">My Backflip &rsaquo; My Public Folders</div>
        <div class="workspace-title-row">
          <div>
            <h1 class="workspace-title">&#127760; Published to Public Directory</h1>
            <p class="workspace-desc">Bookmarks inside folders currently visible to the Backflip community.</p>
          </div>
          <button type="button" class="btn btn-outline-purple btn-sm" data-switch-view="public-folders">View in Public Directory &rarr;</button>
        </div>
      `;
    } else {
      const folder = state.personalFolders.find(f => f.id === ui.selectedPersonalFolder);
      if (!folder) {
        ui.selectedPersonalFolder = '__all__';
        return renderMyBackflipView();
      }
      bookmarks = getBookmarksInPersonalFolder(folder.id, true);
      const path = getFolderPath(folder.id);

      headerEl.innerHTML = `
        <div class="breadcrumb-bar">My Backflip &rsaquo; ${escapeHtml(path)}</div>
        <div class="workspace-title-row">
          <div>
            <h1 class="workspace-title">&#128194; ${escapeHtml(folder.name)}</h1>
            <p class="workspace-desc">${escapeHtml(folder.description || 'Organize, share, or publish this folder.')}</p>
          </div>
          <div class="folder-header-actions">
            <button type="button" class="btn btn-purple btn-sm" data-share-folder="${escapeHtml(folder.id)}">&#128279; Share / Email Folder</button>
            <button type="button" class="btn btn-secondary btn-sm" data-edit-folder="${escapeHtml(folder.id)}">Rename</button>
            <button type="button" class="btn btn-danger-ghost btn-sm" data-delete-folder="${escapeHtml(folder.id)}">Delete</button>
          </div>
        </div>
        <div class="visibility-control-bar">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span style="font-size:12px; font-weight:700; color:var(--bf-purple);">Folder Visibility:</span>
            <div class="visibility-segmented" role="group" aria-label="Folder visibility">
              <button type="button" class="vis-btn ${folder.visibility === 'private' ? 'is-active' : ''}" data-set-visibility="${escapeHtml(folder.id)}" data-vis="private">&#128274; Private</button>
              <button type="button" class="vis-btn ${folder.visibility === 'unlisted' ? 'is-active' : ''}" data-set-visibility="${escapeHtml(folder.id)}" data-vis="unlisted">&#128279; Unlisted</button>
              <button type="button" class="vis-btn ${folder.visibility === 'public' ? 'is-active' : ''}" data-set-visibility="${escapeHtml(folder.id)}" data-vis="public">&#127760; Public Directory</button>
            </div>
          </div>
          <div style="font-size:12px; color:var(--bf-text-muted);">
            ${folder.visibility === 'public'
              ? `<span style="color:var(--bf-success); font-weight:600;">&#10003; Live in Public Folders Directory</span>`
              : folder.visibility === 'unlisted'
                ? `Anyone with your share link can view this folder.`
                : `Only visible to you.`
            }
          </div>
        </div>
      `;
    }

    // Sort personal bookmarks
    if (ui.personalSort === 'flips') {
      bookmarks.sort((a, b) => (b.flipCount || 0) - (a.flipCount || 0));
    } else if (ui.personalSort === 'alpha') {
      bookmarks.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      bookmarks.sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));
    }

    document.getElementById('workspace-bookmark-count').textContent =
      `${bookmarks.length} bookmark${bookmarks.length === 1 ? '' : 's'}`;

    const listEl = document.getElementById('personal-bookmarks-list');
    if (!bookmarks.length) {
      listEl.innerHTML = `
        <div class="empty-state">
          <h3>No bookmarks here yet</h3>
          <p>Click <strong>+ Add Bookmark</strong> or flip links from <strong>Explore Community</strong>.</p>
        </div>
      `;
    } else {
      listEl.innerHTML = bookmarks.map(bm => {
        const snapshotOpen = ui.expandedSnapshotIds.has(bm.id);
        return `
          <article class="bookmark-card">
            <div class="bm-main">
              <div class="bm-title-row">
                <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="bm-title">${escapeHtml(bm.title)}</a>
                <span class="bm-url">${escapeHtml(getDomain(bm.url))}</span>
              </div>
              ${bm.description ? `<p class="bm-desc">${escapeHtml(bm.description)}</p>` : ''}
              <div class="bm-meta-row">
                <span class="bm-folder-pill">&#128193; ${escapeHtml(getFolderPath(bm.folderId) || 'Unfiled')}</span>
                ${(bm.tags || []).map(t => `<span class="tag-chip">#${escapeHtml(t)}</span>`).join('')}
                <span class="flip-count-badge">&#128293; ${bm.flipCount || 1} flips</span>
                ${bm.indexedText ? `<button type="button" class="utility-btn" data-toggle-snapshot="${escapeHtml(bm.id)}">${snapshotOpen ? 'Hide' : '&#128196; Cached Snapshot'}</button>` : ''}
              </div>
              ${snapshotOpen && bm.indexedText ? `<div class="bm-snapshot-box"><strong>Indexed Full-Text Cache:</strong> ${escapeHtml(bm.indexedText)}</div>` : ''}
            </div>
            <div class="bm-actions">
              <button type="button" class="icon-action-btn ${bm.inDailyRoutine ? 'is-routine' : ''}" data-toggle-routine="${escapeHtml(bm.id)}" title="Toggle My Daily Routine">
                ${bm.inDailyRoutine ? '&#9749; Routine' : '&#9734;'}
              </button>
              <button type="button" class="icon-action-btn" data-edit-bookmark="${escapeHtml(bm.id)}" title="Edit bookmark">Edit</button>
              <button type="button" class="icon-action-btn" data-delete-bookmark="${escapeHtml(bm.id)}" title="Delete bookmark">&times;</button>
            </div>
          </article>
        `;
      }).join('');
    }
  }

  /* --------------------------------------------------------------------------
     VIEW 4: MY DAILY ROUTINE
     -------------------------------------------------------------------------- */
  function renderDailyRoutineView() {
    const routine = state.personalBookmarks.filter(b => b.inDailyRoutine);
    const grid = document.getElementById('daily-routine-grid');

    if (!routine.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h3>Your Daily Routine is empty</h3>
          <p>Click the &#9734; button on any bookmark in My Backflip or pin a link while flipping from Community.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = routine.map(bm => `
      <article class="routine-card">
        <div class="routine-card-top">
          <div>
            <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="bm-title">${escapeHtml(bm.title)}</a>
            <div class="bm-url">${escapeHtml(getDomain(bm.url))}</div>
          </div>
          <button type="button" class="icon-action-btn is-routine" data-toggle-routine="${escapeHtml(bm.id)}" title="Remove from Routine">&times;</button>
        </div>
        <p class="bm-desc" style="margin:0;">${escapeHtml(bm.description || '')}</p>
        <div style="margin-top:auto; padding-top:8px; display:flex; justify-content:space-between; align-items:center;">
          <span class="bm-folder-pill">${escapeHtml(getFolderPath(bm.folderId))}</span>
          <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-orange btn-xs">Open &nearr;</a>
        </div>
      </article>
    `).join('');
  }

  /* --------------------------------------------------------------------------
     INSTANT WEIGHTED FULL-TEXT SEARCH
     -------------------------------------------------------------------------- */
  function performSearch(query, scope) {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];

    const candidates = [];

    if (scope === 'all' || scope === 'personal') {
      for (const bm of state.personalBookmarks) {
        candidates.push({
          ...bm,
          source: 'personal',
          folderPath: getFolderPath(bm.folderId)
        });
      }
    }

    if (scope === 'all' || scope === 'community') {
      for (const cf of state.communityFolders) {
        for (const bm of cf.bookmarks) {
          candidates.push({
            ...bm,
            source: 'community',
            folderPath: `${cf.title} (@${cf.ownerHandle})`
          });
        }
      }
    }

    const scored = [];
    for (const item of candidates) {
      const titleL = (item.title || '').toLowerCase();
      const urlL = (item.url || '').toLowerCase();
      const descL = (item.description || '').toLowerCase();
      const tagsL = (item.tags || []).join(' ').toLowerCase();
      const folderL = (item.folderPath || '').toLowerCase();
      const textL = (item.indexedText || '').toLowerCase();

      let score = 0;
      let matchedAll = true;
      let matchedInFullText = false;

      for (const tok of tokens) {
        let tokenScore = 0;
        if (titleL.includes(tok)) tokenScore += 4.0;
        if (tagsL.includes(tok)) tokenScore += 3.0;
        if (folderL.includes(tok)) tokenScore += 2.5;
        if (descL.includes(tok)) tokenScore += 2.0;
        if (urlL.includes(tok)) tokenScore += 1.5;
        if (textL.includes(tok)) {
          tokenScore += 1.2;
          matchedInFullText = true;
        }
        if (tokenScore === 0) {
          matchedAll = false;
          break;
        }
        score += tokenScore;
      }

      if (matchedAll) {
        scored.push({ item, score, matchedInFullText });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored;
  }

  function renderSearchResults() {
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

    const results = performSearch(q, ui.searchScope);
    document.getElementById('search-results-title').textContent =
      `${results.length} result${results.length === 1 ? '' : 's'} for "${q}"`;

    const list = document.getElementById('search-results-list');
    if (!results.length) {
      list.innerHTML = `<div class="empty-state"><h3>No matches found</h3><p>Try another keyword (for example: <code>sourdough</code>, <code>flex-wrap</code>, <code>Netscape</code>, or <code>transformer</code>).</p></div>`;
      return;
    }

    list.innerHTML = results.map(({ item, matchedInFullText }) => {
      const isPersonal = item.source === 'personal';
      const isFlipped = !isPersonal && state.flippedCommunityIds.includes(item.id);
      const snippet = matchedInFullText ? extractSnippet(item.indexedText, q) : '';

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
            ${snippet ? `<div class="search-snippet"><strong>Cached page text:</strong> ${highlightMatches(snippet, q)}</div>` : ''}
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
  }

  /* --------------------------------------------------------------------------
     ONE-CLICK "+ FLIP TO MY FOLDERS" POPOVER
     -------------------------------------------------------------------------- */
  function findCommunityBookmarkById(id) {
    for (const cf of state.communityFolders) {
      const found = cf.bookmarks.find(b => b.id === id);
      if (found) return { bookmark: found, folder: cf };
    }
    return null;
  }

  function openFlipPopover(communityBookmarkId, triggerEl) {
    const match = findCommunityBookmarkById(communityBookmarkId);
    if (!match) return;

    ui.popoverBookmark = match;
    const pop = document.getElementById('flip-popover');
    document.getElementById('flip-popover-target').textContent = match.bookmark.title;

    const select = document.getElementById('flip-folder-select');
    select.innerHTML = buildFolderOptionsHtml();
    document.getElementById('flip-new-folder').value = '';
    document.getElementById('flip-daily-routine').checked = false;

    pop.hidden = false;
    const rect = triggerEl.getBoundingClientRect();
    const popW = 290;
    const left = Math.min(window.innerWidth - popW - 14, Math.max(14, rect.right - popW));
    const top = Math.min(window.innerHeight - 280, rect.bottom + 6);
    pop.style.left = `${left}px`;
    pop.style.top = `${Math.max(14, top)}px`;
  }

  function closeFlipPopover() {
    document.getElementById('flip-popover').hidden = true;
    ui.popoverBookmark = null;
  }

  function buildFolderOptionsHtml(selectedId = '') {
    const topFolders = state.personalFolders.filter(f => !f.parentId);
    const opts = [];
    for (const p of topFolders) {
      opts.push(`<option value="${escapeHtml(p.id)}" ${p.id === selectedId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`);
      const children = state.personalFolders.filter(f => f.parentId === p.id);
      for (const c of children) {
        opts.push(`<option value="${escapeHtml(c.id)}" ${c.id === selectedId ? 'selected' : ''}>&nbsp;&nbsp;&rdsh; ${escapeHtml(c.name)}</option>`);
      }
    }
    return opts.join('');
  }

  /* --------------------------------------------------------------------------
     MODALS ENGINE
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

  /* --- Modal 1: Tour It! Interactive Folder Preview --- */
  function openTourModal(folderId, startIndex = 0) {
    const folder = getAllPublicFolders().find(f => f.id === folderId);
    if (!folder) return;

    const links = folder.bookmarks || [];
    const idx = Math.max(0, Math.min(startIndex, links.length - 1));
    const current = links[idx];
    const isFollowing = state.followedFolderIds.includes(folder.id);
    const isCloned = state.clonedCommunityIds.includes(folder.id);

    const bodyHtml = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
        <div>
          <div style="font-size:12px; color:var(--bf-text-muted);">
            Curated by <strong>@${escapeHtml(folder.ownerHandle)}</strong> &bull; ${escapeHtml(folder.topic)} &bull; ${links.length} links
          </div>
          <p style="margin:4px 0 0; font-size:13px;">${escapeHtml(folder.description)}</p>
        </div>
        <div style="display:flex; gap:6px;">
          ${folder.isPersonal ? '' : `
            <button type="button" class="btn-follow ${isFollowing ? 'is-following' : ''}" id="tour-follow-btn">
              ${isFollowing ? '&#10003; Following' : '+ Follow'}
            </button>
            <button type="button" class="btn btn-purple btn-xs" id="tour-clone-btn">
              ${isCloned ? '&#10003; Cloned' : 'Clone Entire Folder'}
            </button>
          `}
        </div>
      </div>

      ${current ? `
        <div class="tour-stage">
          <div class="tour-progress-bar">
            <span><strong>Stop ${idx + 1} of ${links.length}</strong></span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-secondary btn-xs" id="tour-prev" ${idx === 0 ? 'disabled' : ''}>&larr; Prev</button>
              <button type="button" class="btn btn-secondary btn-xs" id="tour-next" ${idx >= links.length - 1 ? 'disabled' : ''}>Next &rarr;</button>
            </div>
          </div>
          <h3 style="margin:0 0 4px; font-size:17px;">
            <a href="${escapeHtml(current.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(current.title)} &nearr;</a>
          </h3>
          <div class="bm-url" style="margin-bottom:8px;">${escapeHtml(current.url)}</div>
          <p style="margin:0 0 8px; font-size:13.5px;">${escapeHtml(current.description || '')}</p>
          ${current.indexedText ? `<div class="tour-snapshot"><strong>Cached Page Preview:</strong> ${escapeHtml(current.indexedText)}</div>` : ''}
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-top:10px;">
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <span class="flip-count-badge">&#128293; ${current.flipCount || 1} flips</span>
              ${(current.tags || []).map(t => `<span class="tag-chip">#${escapeHtml(t)}</span>`).join('')}
            </div>
            ${folder.isPersonal ? '' : `
              <button type="button" class="btn-flip ${state.flippedCommunityIds.includes(current.id) ? 'is-flipped' : ''}" data-flip-community-id="${escapeHtml(current.id)}">
                ${state.flippedCommunityIds.includes(current.id) ? '&#10003; Flipped!' : '+ Flip to My Folders'}
              </button>
            `}
          </div>
        </div>

        <div style="font-size:12px; font-weight:700; color:var(--bf-purple); margin-bottom:6px;">All stops in this folder:</div>
        <div class="tour-list-mini">
          ${links.map((item, i) => `
            <button type="button" class="tour-list-btn ${i === idx ? 'is-current' : ''}" data-tour-jump="${i}">
              <span>${i + 1}. ${escapeHtml(item.title)}</span>
              <span style="font-size:11px; color:var(--bf-text-muted);">&#128293; ${item.flipCount || 1}</span>
            </button>
          `).join('')}
        </div>
      ` : `<div class="empty-state"><h3>This folder has no links yet.</h3></div>`}
    `;

    openModal(`Tour It! — ${folder.title}`, bodyHtml);

    document.getElementById('tour-prev')?.addEventListener('click', () => openTourModal(folderId, idx - 1));
    document.getElementById('tour-next')?.addEventListener('click', () => openTourModal(folderId, idx + 1));
    document.querySelectorAll('[data-tour-jump]').forEach(btn => {
      btn.addEventListener('click', () => openTourModal(folderId, Number(btn.dataset.tourJump)));
    });
    document.getElementById('tour-follow-btn')?.addEventListener('click', () => {
      toggleFollowFolder(folderId);
      openTourModal(folderId, idx);
    });
    document.getElementById('tour-clone-btn')?.addEventListener('click', () => {
      cloneCommunityFolder(folderId);
      openTourModal(folderId, idx);
    });
  }

  /* --- Modal 2: Share Folder & Classic "Email This Folder" Composer --- */
  function openShareFolderModal(folderId) {
    const folder = state.personalFolders.find(f => f.id === folderId);
    if (!folder) return;

    const links = getBookmarksInPersonalFolder(folder.id, true);
    const shareUrl = `https://backflip.com/u/you/${slugify(folder.name)}`;

    const buildEmailBody = (note) => {
      const lines = [
        note ? note : `Check out my "${folder.name}" folder on Backflip!`,
        '',
        `Folder Link: ${shareUrl}`,
        `Total Bookmarks: ${links.length}`,
        '----------------------------------------',
        ...links.map((b, i) => `${i + 1}. ${b.title}\n   ${b.url}${b.description ? `\n   ${b.description}` : ''}`),
        '----------------------------------------',
        'Sent via Backflip — Stop Bookmarking and Start Backflipping Your Favorite Places.'
      ];
      return lines.join('\n');
    };

    const bodyHtml = `
      <div class="share-card-preview">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
          <div>
            <div style="font-size:11px; font-weight:800; color:var(--bf-orange-hover); text-transform:uppercase;">Backflip Share Card</div>
            <h3 style="margin:2px 0; font-size:17px; color:var(--bf-purple);">&#128194; ${escapeHtml(folder.name)}</h3>
            <div style="font-size:12px; color:var(--bf-text-muted);">Curated by <strong>@you</strong> &bull; ${links.length} bookmark${links.length === 1 ? '' : 's'}</div>
          </div>
          <div class="visibility-segmented" id="share-vis-group">
            <button type="button" class="vis-btn ${folder.visibility === 'private' ? 'is-active' : ''}" data-share-vis="private" data-vis="private">Private</button>
            <button type="button" class="vis-btn ${folder.visibility === 'unlisted' ? 'is-active' : ''}" data-share-vis="unlisted" data-vis="unlisted">Unlisted</button>
            <button type="button" class="vis-btn ${folder.visibility === 'public' ? 'is-active' : ''}" data-share-vis="public" data-vis="public">Public Directory</button>
          </div>
        </div>
        <div class="share-url-row">
          <input type="text" class="field-input" id="share-url-input" value="${escapeHtml(shareUrl)}" readonly>
          <button type="button" class="btn btn-purple btn-sm" id="btn-copy-share-url">Copy Link</button>
        </div>
        <div id="share-vis-note" style="font-size:11.5px; color:var(--bf-text-muted); margin-top:6px;">
          ${folder.visibility === 'public'
            ? '&#10003; Listed live in the Backflip Public Folders Directory.'
            : folder.visibility === 'unlisted'
              ? 'Unlisted: reachable by anyone who has this share link.'
              : 'Currently Private. Switch to Unlisted or Public Directory to share externally.'
          }
        </div>
      </div>

      <h3 style="margin:0 0 8px; font-size:15px; color:var(--bf-purple);">&#9993; Email This Folder (Backflip Classic)</h3>
      <div class="field-group">
        <label class="field-label" for="email-to">Recipient Email</label>
        <input type="email" id="email-to" class="field-input" placeholder="friend@example.com">
      </div>
      <div class="field-group">
        <label class="field-label" for="email-subject">Subject</label>
        <input type="text" id="email-subject" class="field-input" value="My Backflip Folder: ${escapeHtml(folder.name)} (${links.length} links)">
      </div>
      <div class="field-group">
        <label class="field-label" for="email-note">Personal Note</label>
        <input type="text" id="email-note" class="field-input" placeholder="Thought you'd enjoy these links I've been collecting!">
      </div>
      <div class="field-group">
        <label class="field-label">Formatted Email Preview</label>
        <div class="email-preview-box" id="email-preview-box">${escapeHtml(buildEmailBody(''))}</div>
      </div>
      <div class="modal-footer-row">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-email">Copy Email Text</button>
        <a href="#" class="btn btn-orange btn-sm" id="btn-mailto-email">Open in Mail App &nearr;</a>
      </div>
    `;

    openModal(`Share Folder — ${folder.name}`, bodyHtml);

    const updateMailto = () => {
      const to = document.getElementById('email-to').value.trim();
      const subject = document.getElementById('email-subject').value.trim();
      const note = document.getElementById('email-note').value.trim();
      const body = buildEmailBody(note);
      document.getElementById('email-preview-box').textContent = body;
      document.getElementById('btn-mailto-email').href =
        `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    document.getElementById('email-to').addEventListener('input', updateMailto);
    document.getElementById('email-subject').addEventListener('input', updateMailto);
    document.getElementById('email-note').addEventListener('input', updateMailto);
    updateMailto();

    document.getElementById('btn-copy-share-url').addEventListener('click', () => {
      navigator.clipboard?.writeText(shareUrl).catch(() => {});
      showToast('Share link copied to clipboard!');
    });

    document.getElementById('btn-copy-email').addEventListener('click', () => {
      const text = document.getElementById('email-preview-box').textContent;
      navigator.clipboard?.writeText(text).catch(() => {});
      showToast('Formatted folder email copied!');
    });

    document.querySelectorAll('[data-share-vis]').forEach(btn => {
      btn.addEventListener('click', () => {
        setFolderVisibility(folderId, btn.dataset.shareVis);
        openShareFolderModal(folderId);
      });
    });
  }

  /* --- Modal 3: "+ Backflip It!" Bookmarklet Simulator --- */
  function openBackflipItModal() {
    const bookmarkletCode = `javascript:(function(){window.open(location.href,'_blank');alert('Backflip It! Ready to save: '+document.title);})();`;
    const first = SAMPLE_PAGES[0];

    const bodyHtml = `
      <div class="sim-browser-bar">
        <div style="font-size:12px; font-weight:700; color:var(--bf-purple);">
          &#127760; Bookmarklet Demo Simulator &mdash; Pick a webpage to Backflip in 1 click:
        </div>
        <div class="sim-sample-pills">
          ${SAMPLE_PAGES.map((p, i) => `
            <button type="button" class="btn btn-xs btn-secondary" data-sim-sample="${i}">${escapeHtml(p.label)}</button>
          `).join('')}
        </div>
      </div>

      <form id="backflip-it-form">
        <div class="field-group">
          <label class="field-label" for="bf-title">Page Title</label>
          <input type="text" id="bf-title" class="field-input" value="${escapeHtml(first.title)}" required>
        </div>
        <div class="field-group">
          <label class="field-label" for="bf-url">URL</label>
          <input type="url" id="bf-url" class="field-input" value="${escapeHtml(first.url)}" required>
        </div>
        <div class="field-group">
          <label class="field-label" for="bf-folder">File into Folder</label>
          <select id="bf-folder" class="field-input">${buildFolderOptionsHtml()}</select>
        </div>
        <div class="field-group">
          <label class="field-label" for="bf-desc">Notes / Description</label>
          <textarea id="bf-desc" class="field-textarea" rows="2">${escapeHtml(first.description)}</textarea>
        </div>
        <div class="field-group">
          <label class="field-label" for="bf-tags">Tags (comma separated)</label>
          <input type="text" id="bf-tags" class="field-input" value="${escapeHtml(first.tags.join(', '))}">
        </div>
        <input type="hidden" id="bf-indexed" value="${escapeHtml(first.indexedText)}">
        <label class="checkbox-row">
          <input type="checkbox" id="bf-routine">
          <span>Pin to <strong>My Daily Routine</strong></span>
        </label>
        <div class="modal-footer-row">
          <button type="button" class="btn btn-secondary btn-sm" id="bf-cancel">Cancel</button>
          <button type="submit" class="btn btn-orange">Backflip This Page!</button>
        </div>
      </form>

      <div class="bookmarklet-drag-box">
        <div>
          <strong>Install Real Bookmarklet:</strong> Drag this button to your browser bookmarks bar.
        </div>
        <a href="${escapeHtml(bookmarkletCode)}" class="bookmarklet-pill" onclick="event.preventDefault(); alert('Drag this pill to your browser bookmarks bar to Backflip any webpage!');">
          + Backflip It!
        </a>
      </div>
    `;

    openModal('Backflip It! — One-Click Quick Save', bodyHtml);

    document.querySelectorAll('[data-sim-sample]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = SAMPLE_PAGES[Number(btn.dataset.simSample)];
        document.getElementById('bf-title').value = s.title;
        document.getElementById('bf-url').value = s.url;
        document.getElementById('bf-desc').value = s.description;
        document.getElementById('bf-tags').value = s.tags.join(', ');
        document.getElementById('bf-indexed').value = s.indexedText;
      });
    });

    document.getElementById('bf-cancel').addEventListener('click', closeModal);
    document.getElementById('backflip-it-form').addEventListener('submit', e => {
      e.preventDefault();
      const title = document.getElementById('bf-title').value.trim();
      const url = document.getElementById('bf-url').value.trim();
      const folderId = document.getElementById('bf-folder').value;
      const description = document.getElementById('bf-desc').value.trim();
      const tags = document.getElementById('bf-tags').value.split(',').map(s => s.trim()).filter(Boolean);
      const indexedText = document.getElementById('bf-indexed').value.trim() || `${title} ${description}`;
      const inDailyRoutine = document.getElementById('bf-routine').checked;

      state.personalBookmarks.unshift({
        id: uid('bm'),
        folderId,
        title,
        url,
        description,
        tags,
        inDailyRoutine,
        flipCount: 1,
        savedAt: new Date().toISOString(),
        indexedText
      });
      saveState();
      closeModal();
      renderAll();
      showToast(`Backflipped "${title}" into ${getFolderPath(folderId)}!`);
    });
  }

  /* --- Modal 4: Add / Edit Bookmark --- */
  function openBookmarkEditorModal(bookmarkId = null, presetRoutine = false) {
    const existing = bookmarkId ? state.personalBookmarks.find(b => b.id === bookmarkId) : null;
    const defaultFolder = existing
      ? existing.folderId
      : (state.personalFolders.some(f => f.id === ui.selectedPersonalFolder)
          ? ui.selectedPersonalFolder
          : state.personalFolders[0]?.id || '');

    const bodyHtml = `
      <form id="bookmark-editor-form">
        <div class="field-group">
          <label class="field-label" for="ed-title">Title</label>
          <input type="text" id="ed-title" class="field-input" value="${escapeHtml(existing?.title || '')}" required>
        </div>
        <div class="field-group">
          <label class="field-label" for="ed-url">URL</label>
          <input type="url" id="ed-url" class="field-input" value="${escapeHtml(existing?.url || 'https://')}" required>
        </div>
        <div class="field-group">
          <label class="field-label" for="ed-folder">Folder</label>
          <select id="ed-folder" class="field-input">${buildFolderOptionsHtml(defaultFolder)}</select>
        </div>
        <div class="field-group">
          <label class="field-label" for="ed-desc">Notes / Description</label>
          <textarea id="ed-desc" class="field-textarea" rows="2">${escapeHtml(existing?.description || '')}</textarea>
        </div>
        <div class="field-group">
          <label class="field-label" for="ed-tags">Tags (comma separated)</label>
          <input type="text" id="ed-tags" class="field-input" value="${escapeHtml((existing?.tags || []).join(', '))}" placeholder="design, css, reference">
        </div>
        <div class="field-group">
          <label class="field-label" for="ed-indexed">Cached Full-Text Snippet (indexed for instant search)</label>
          <textarea id="ed-indexed" class="field-textarea" rows="2" placeholder="Optional page text excerpt...">${escapeHtml(existing?.indexedText || '')}</textarea>
        </div>
        <label class="checkbox-row">
          <input type="checkbox" id="ed-routine" ${(existing?.inDailyRoutine || presetRoutine) ? 'checked' : ''}>
          <span>Pin to <strong>My Daily Routine</strong></span>
        </label>
        <div class="modal-footer-row">
          <button type="button" class="btn btn-secondary btn-sm" id="ed-cancel">Cancel</button>
          <button type="submit" class="btn btn-purple">${existing ? 'Save Changes' : 'Add Bookmark'}</button>
        </div>
      </form>
    `;

    openModal(existing ? 'Edit Bookmark' : 'Add Bookmark', bodyHtml);
    document.getElementById('ed-cancel').addEventListener('click', closeModal);
    document.getElementById('bookmark-editor-form').addEventListener('submit', e => {
      e.preventDefault();
      const payload = {
        title: document.getElementById('ed-title').value.trim(),
        url: document.getElementById('ed-url').value.trim(),
        folderId: document.getElementById('ed-folder').value,
        description: document.getElementById('ed-desc').value.trim(),
        tags: document.getElementById('ed-tags').value.split(',').map(s => s.trim()).filter(Boolean),
        indexedText: document.getElementById('ed-indexed').value.trim(),
        inDailyRoutine: document.getElementById('ed-routine').checked
      };

      if (existing) {
        Object.assign(existing, payload);
        showToast('Bookmark updated.');
      } else {
        state.personalBookmarks.unshift({
          id: uid('bm'),
          flipCount: 1,
          savedAt: new Date().toISOString(),
          ...payload
        });
        showToast(`Added "${payload.title}" to My Backflip!`);
      }
      saveState();
      closeModal();
      renderAll();
    });
  }

  /* --- Modal 5: Create / Rename Folder --- */
  function openFolderEditorModal(folderId = null) {
    const existing = folderId ? state.personalFolders.find(f => f.id === folderId) : null;
    const topFolders = state.personalFolders.filter(f => !f.parentId && f.id !== folderId);

    const bodyHtml = `
      <form id="folder-editor-form">
        <div class="field-group">
          <label class="field-label" for="fe-name">Folder Name</label>
          <input type="text" id="fe-name" class="field-input" value="${escapeHtml(existing?.name || '')}" required placeholder="e.g., Indie Web Gems">
        </div>
        <div class="field-group">
          <label class="field-label" for="fe-parent">Parent Folder (optional)</label>
          <select id="fe-parent" class="field-input">
            <option value="">None (Top-level folder)</option>
            ${topFolders.map(f => `<option value="${escapeHtml(f.id)}" ${existing?.parentId === f.id ? 'selected' : ''}>${escapeHtml(f.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field-group">
          <label class="field-label" for="fe-topic">Community Topic</label>
          <select id="fe-topic" class="field-input">
            ${TOPICS.filter(t => t.id !== 'all').map(t => `<option value="${escapeHtml(t.id)}" ${existing?.topic === t.id ? 'selected' : ''}>${escapeHtml(t.label)}</option>`).join('')}
          </select>
        </div>
        <div class="field-group">
          <label class="field-label" for="fe-vis">Visibility</label>
          <select id="fe-vis" class="field-input">
            <option value="private" ${(!existing || existing.visibility === 'private') ? 'selected' : ''}>Private (Only you)</option>
            <option value="unlisted" ${existing?.visibility === 'unlisted' ? 'selected' : ''}>Unlisted (Anyone with link)</option>
            <option value="public" ${existing?.visibility === 'public' ? 'selected' : ''}>Public Directory (Listed in Community)</option>
          </select>
        </div>
        <div class="field-group">
          <label class="field-label" for="fe-desc">Description</label>
          <textarea id="fe-desc" class="field-textarea" rows="2" placeholder="What is this folder about?">${escapeHtml(existing?.description || '')}</textarea>
        </div>
        <div class="modal-footer-row">
          <button type="button" class="btn btn-secondary btn-sm" id="fe-cancel">Cancel</button>
          <button type="submit" class="btn btn-purple">${existing ? 'Save Folder' : 'Create Folder'}</button>
        </div>
      </form>
    `;

    openModal(existing ? `Edit Folder — ${existing.name}` : 'Create New Folder', bodyHtml);
    document.getElementById('fe-cancel').addEventListener('click', closeModal);
    document.getElementById('folder-editor-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('fe-name').value.trim();
      const parentId = document.getElementById('fe-parent').value || null;
      const topic = document.getElementById('fe-topic').value;
      const visibility = document.getElementById('fe-vis').value;
      const description = document.getElementById('fe-desc').value.trim();

      if (existing) {
        Object.assign(existing, { name, parentId, topic, visibility, description });
        showToast(`Updated folder "${name}".`);
      } else {
        const newFolder = {
          id: uid('fld'),
          name,
          parentId,
          topic,
          visibility,
          description,
          createdAt: new Date().toISOString()
        };
        state.personalFolders.push(newFolder);
        ui.selectedPersonalFolder = newFolder.id;
        showToast(visibility === 'public' ? `Created & published "${name}" to Public Folders!` : `Created folder "${name}".`);
      }
      saveState();
      closeModal();
      renderAll();
    });
  }

  /* --- Modal 6: Curator Spotlight Profile --- */
  function openCuratorModal(handle) {
    const curator = CURATORS[handle];
    if (!curator) return;
    const folders = state.communityFolders.filter(f => f.ownerHandle === handle);
    const links = folders.flatMap(f => f.bookmarks.map(b => ({ ...b, folderTitle: f.title })));

    const bodyHtml = `
      <div class="curator-header" style="margin-bottom:14px;">
        <div class="curator-avatar">${escapeHtml(curator.initials)}</div>
        <div>
          <h3 class="curator-name" style="font-size:19px;">${escapeHtml(curator.name)}</h3>
          <div class="curator-handle">@${escapeHtml(curator.handle)} &bull; ${escapeHtml(curator.role)} &bull; Member since ${escapeHtml(curator.memberSince)}</div>
        </div>
      </div>
      <p style="margin:0 0 16px;">${escapeHtml(curator.bio)}</p>

      <h4 style="margin:0 0 8px; color:var(--bf-purple);">Public Folders (${folders.length})</h4>
      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
        ${folders.map(f => `
          <div class="spotlight-folder-row">
            <div>
              <strong>&#128194; ${escapeHtml(f.title)}</strong>
              <div style="font-size:11.5px; color:var(--bf-text-muted);">${f.bookmarks.length} links &bull; ${f.followers} followers</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-orange btn-xs" data-tour-folder="${escapeHtml(f.id)}">Tour It!</button>
              <button type="button" class="btn-follow ${state.followedFolderIds.includes(f.id) ? 'is-following' : ''}" data-follow-folder="${escapeHtml(f.id)}">
                ${state.followedFolderIds.includes(f.id) ? '&#10003; Following' : '+ Follow'}
              </button>
            </div>
          </div>
        `).join('')}
      </div>

      <h4 style="margin:0 0 8px; color:var(--bf-purple);">Top Backflipped by @${escapeHtml(curator.handle)}</h4>
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${links.map(bm => `
          <div class="spotlight-folder-row" style="align-items:center;">
            <div style="min-width:0; padding-right:10px;">
              <a href="${escapeHtml(bm.url)}" target="_blank" rel="noopener noreferrer" style="font-weight:700;">${escapeHtml(bm.title)}</a>
              <div style="font-size:11.5px; color:var(--bf-text-muted);">${escapeHtml(bm.description)}</div>
            </div>
            <button type="button" class="btn-flip ${state.flippedCommunityIds.includes(bm.id) ? 'is-flipped' : ''}" data-flip-community-id="${escapeHtml(bm.id)}">
              ${state.flippedCommunityIds.includes(bm.id) ? '&#10003; Flipped!' : '+ Flip'}
            </button>
          </div>
        `).join('')}
      </div>
    `;

    openModal(`Curator Profile — @${curator.handle}`, bodyHtml);
  }

  /* --- Modal 7: Import / Export (Netscape HTML + JSON) --- */
  function openImportExportModal() {
    const bodyHtml = `
      <div class="field-group">
        <h3 style="margin:0 0 6px; font-size:15px; color:var(--bf-purple);">Export Your My Backflip Library</h3>
        <p style="margin:0 0 10px; font-size:13px; color:var(--bf-text-muted);">
          Download all ${state.personalBookmarks.length} bookmarks across ${state.personalFolders.length} folders in standard Netscape HTML format (compatible with Chrome, Firefox, Safari, Edge) or JSON.
        </p>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-orange btn-sm" id="btn-export-netscape">Download bookmarks.html (Netscape)</button>
          <button type="button" class="btn btn-purple btn-sm" id="btn-export-json">Download backflip-export.json</button>
        </div>
      </div>

      <hr style="border:none; border-top:1px solid var(--bf-border-subtle); margin:16px 0;">

      <div class="field-group">
        <h3 style="margin:0 0 6px; font-size:15px; color:var(--bf-purple);">Import Bookmarks (.html or .json)</h3>
        <p style="margin:0 0 10px; font-size:13px; color:var(--bf-text-muted);">
          Select a browser <code>bookmarks.html</code> export or Backflip JSON file. Nested folders are preserved automatically.
        </p>
        <input type="file" id="import-file-input" accept=".html,.htm,.json" class="field-input">
      </div>
    `;

    openModal('Import & Export Bookmarks', bodyHtml);

    document.getElementById('btn-export-netscape').addEventListener('click', exportNetscapeHtml);
    document.getElementById('btn-export-json').addEventListener('click', exportJson);
    document.getElementById('import-file-input').addEventListener('change', handleImportFile);
  }

  function exportNetscapeHtml() {
    const lines = [
      '<!DOCTYPE NETSCAPE-Bookmark-file-1>',
      '<!-- Exported from Backflip Revival Prototype 3 -->',
      '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
      '<TITLE>Backflip Bookmarks</TITLE>',
      '<H1>My Backflip Bookmarks</H1>',
      '<DL><p>'
    ];

    const writeFolder = (folder, indent) => {
      lines.push(`${indent}<DT><H3>${escapeHtml(folder.name)}</H3>`);
      lines.push(`${indent}<DL><p>`);
      const bms = state.personalBookmarks.filter(b => b.folderId === folder.id);
      for (const bm of bms) {
        const addDate = Math.floor(new Date(bm.savedAt || Date.now()).getTime() / 1000);
        lines.push(`${indent}  <DT><A HREF="${escapeHtml(bm.url)}" ADD_DATE="${addDate}">${escapeHtml(bm.title)}</A>`);
        if (bm.description) lines.push(`${indent}  <DD>${escapeHtml(bm.description)}`);
      }
      const children = state.personalFolders.filter(f => f.parentId === folder.id);
      for (const child of children) {
        writeFolder(child, indent + '  ');
      }
      lines.push(`${indent}</DL><p>`);
    };

    state.personalFolders.filter(f => !f.parentId).forEach(f => writeFolder(f, '  '));
    lines.push('</DL><p>');

    triggerDownload('backflip-bookmarks.html', lines.join('\n'), 'text/html');
    showToast('Exported backflip-bookmarks.html!');
  }

  function exportJson() {
    const payload = JSON.stringify({
      exportedAt: new Date().toISOString(),
      folders: state.personalFolders,
      bookmarks: state.personalBookmarks
    }, null, 2);
    triggerDownload('backflip-export.json', payload, 'application/json');
    showToast('Exported backflip-export.json!');
  }

  function triggerDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handleImportFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      let importedCount = 0;

      if (file.name.toLowerCase().endsWith('.json')) {
        try {
          const data = JSON.parse(text);
          const folders = Array.isArray(data.folders) ? data.folders : [];
          const bookmarks = Array.isArray(data.bookmarks) ? data.bookmarks : [];
          const idMap = {};
          for (const f of folders) {
            const newId = uid('fld');
            idMap[f.id] = newId;
            state.personalFolders.push({
              id: newId,
              name: f.name || 'Imported Folder',
              parentId: f.parentId ? (idMap[f.parentId] || null) : null,
              visibility: f.visibility || 'private',
              topic: f.topic || 'Web Design',
              description: f.description || '',
              createdAt: new Date().toISOString()
            });
          }
          const fallbackFolderId = state.personalFolders[0]?.id;
          for (const b of bookmarks) {
            if (!b.url) continue;
            state.personalBookmarks.unshift({
              id: uid('bm'),
              folderId: idMap[b.folderId] || fallbackFolderId,
              title: b.title || b.url,
              url: b.url,
              description: b.description || '',
              tags: Array.isArray(b.tags) ? b.tags : ['imported'],
              inDailyRoutine: Boolean(b.inDailyRoutine),
              flipCount: b.flipCount || 1,
              savedAt: b.savedAt || new Date().toISOString(),
              indexedText: b.indexedText || `${b.title || ''} ${b.description || ''}`
            });
            importedCount++;
          }
        } catch (err) {
          showToast('Could not parse JSON file.');
          return;
        }
      } else {
        // Parse Netscape HTML
        const doc = new DOMParser().parseFromString(text, 'text/html');
        const importRoot = {
          id: uid('fld'),
          name: `Imported (${file.name.replace(/\.html?$/i, '')})`,
          parentId: null,
          visibility: 'private',
          topic: 'Web Design',
          description: 'Imported from Netscape HTML bookmarks file.',
          createdAt: new Date().toISOString()
        };
        state.personalFolders.push(importRoot);

        const walkDl = (dl, parentFolderId) => {
          const children = Array.from(dl.children);
          for (let i = 0; i < children.length; i++) {
            const el = children[i];
            if (el.tagName === 'DT') {
              const h3 = el.querySelector(':scope > H3');
              const a = el.querySelector(':scope > A');
              if (h3) {
                const subId = uid('fld');
                state.personalFolders.push({
                  id: subId,
                  name: h3.textContent.trim() || 'Untitled Folder',
                  parentId: parentFolderId === importRoot.id ? importRoot.id : null,
                  visibility: 'private',
                  topic: 'Web Design',
                  description: '',
                  createdAt: new Date().toISOString()
                });
                const nestedDl = el.querySelector(':scope > DL') || (children[i + 1]?.tagName === 'DL' ? children[i + 1] : null);
                if (nestedDl) walkDl(nestedDl, subId);
              } else if (a && a.getAttribute('href')) {
                state.personalBookmarks.unshift({
                  id: uid('bm'),
                  folderId: parentFolderId,
                  title: a.textContent.trim() || a.getAttribute('href'),
                  url: a.getAttribute('href'),
                  description: '',
                  tags: ['imported'],
                  inDailyRoutine: false,
                  flipCount: 1,
                  savedAt: new Date().toISOString(),
                  indexedText: a.textContent.trim()
                });
                importedCount++;
              }
            }
          }
        };

        const firstDl = doc.querySelector('DL');
        if (firstDl) walkDl(firstDl, importRoot.id);
      }

      saveState();
      closeModal();
      renderAll();
      showToast(`Imported ${importedCount} bookmark${importedCount === 1 ? '' : 's'} into My Backflip!`);
    };
    reader.readAsText(file);
  }

  /* --------------------------------------------------------------------------
     CORE DOMAIN ACTIONS
     -------------------------------------------------------------------------- */
  function toggleFollowFolder(folderId) {
    const idx = state.followedFolderIds.indexOf(folderId);
    const folder = state.communityFolders.find(f => f.id === folderId);
    if (idx === -1) {
      state.followedFolderIds.push(folderId);
      showToast(`Now following "${folder?.title || 'folder'}"!`);
    } else {
      state.followedFolderIds.splice(idx, 1);
      showToast(`Unfollowed "${folder?.title || 'folder'}".`);
    }
    saveState();
    renderAll();
  }

  function cloneCommunityFolder(folderId) {
    const cf = state.communityFolders.find(f => f.id === folderId);
    if (!cf) return;

    const newFolderId = uid('fld');
    state.personalFolders.push({
      id: newFolderId,
      name: cf.title,
      parentId: null,
      visibility: 'private',
      topic: cf.topic,
      description: `Cloned from @${cf.ownerHandle}: ${cf.description}`,
      createdAt: new Date().toISOString()
    });

    for (const bm of cf.bookmarks) {
      bm.flipCount = (bm.flipCount || 1) + 1;
      state.personalBookmarks.unshift({
        id: uid('bm'),
        folderId: newFolderId,
        title: bm.title,
        url: bm.url,
        description: bm.description,
        tags: [...(bm.tags || [])],
        inDailyRoutine: false,
        flipCount: bm.flipCount,
        savedAt: new Date().toISOString(),
        indexedText: bm.indexedText || ''
      });
    }

    if (!state.clonedCommunityIds.includes(folderId)) {
      state.clonedCommunityIds.push(folderId);
    }

    saveState();
    renderAll();
    showToast(`Cloned "${cf.title}" (${cf.bookmarks.length} links) into My Backflip!`);
  }

  function setFolderVisibility(folderId, visibility) {
    const folder = state.personalFolders.find(f => f.id === folderId);
    if (!folder) return;
    folder.visibility = visibility;
    saveState();
    renderAll();

    if (visibility === 'public') {
      showToast(`"${folder.name}" is now live in the Public Folders Directory!`);
    } else if (visibility === 'unlisted') {
      showToast(`"${folder.name}" is now Unlisted (shareable via link).`);
    } else {
      showToast(`"${folder.name}" is now Private.`);
    }
  }

  function deletePersonalFolder(folderId) {
    const folder = state.personalFolders.find(f => f.id === folderId);
    if (!folder) return;
    if (!confirm(`Delete folder "${folder.name}" and its bookmarks?`)) return;

    const toRemove = getDescendantFolderIds(folderId);
    state.personalFolders = state.personalFolders.filter(f => !toRemove.includes(f.id));
    state.personalBookmarks = state.personalBookmarks.filter(b => !toRemove.includes(b.folderId));
    ui.selectedPersonalFolder = '__all__';
    saveState();
    renderAll();
    showToast(`Deleted folder "${folder.name}".`);
  }

  /* --------------------------------------------------------------------------
     EVENT WIRING
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // Primary Nav Tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', () => switchView(tab.dataset.view));
    });

    document.getElementById('brand-home-link').addEventListener('click', e => {
      e.preventDefault();
      switchView('explore');
    });

    // Search
    const searchInput = document.getElementById('search-input');
    const searchScope = document.getElementById('search-scope');

    searchInput.addEventListener('input', () => {
      ui.searchQuery = searchInput.value;
      renderSearchResults();
    });

    searchScope.addEventListener('change', () => {
      ui.searchScope = searchScope.value;
      if (ui.searchQuery.trim()) renderSearchResults();
    });

    document.getElementById('universal-search-form').addEventListener('submit', e => {
      e.preventDefault();
      ui.searchQuery = searchInput.value;
      renderSearchResults();
    });

    const clearSearch = () => {
      ui.searchQuery = '';
      searchInput.value = '';
      renderSearchResults();
    };
    document.getElementById('search-clear').addEventListener('click', clearSearch);
    document.getElementById('btn-exit-search').addEventListener('click', clearSearch);

    // Keyboard shortcuts: "/" or Cmd+K focuses search, Esc closes modal/popover/search
    document.addEventListener('keydown', e => {
      const tag = document.activeElement?.tagName;
      if ((e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') ||
          ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape') {
        if (!document.getElementById('modal-backdrop').hidden) closeModal();
        else if (!document.getElementById('flip-popover').hidden) closeFlipPopover();
        else if (ui.searchQuery) clearSearch();
      }
    });

    // Global CTA & Utility buttons
    document.getElementById('btn-backflip-it').addEventListener('click', openBackflipItModal);
    document.getElementById('footer-backflip-it').addEventListener('click', openBackflipItModal);

    document.getElementById('btn-import-export').addEventListener('click', openImportExportModal);
    document.getElementById('footer-import-export').addEventListener('click', openImportExportModal);

    const handleReset = () => {
      if (!confirm('Reset all demo folders, bookmarks, and community flips back to defaults?')) return;
      state = createSeedState();
      saveState();
      ui.selectedTopic = 'all';
      ui.selectedPersonalFolder = '__all__';
      clearSearch();
      renderAll();
      showToast('Demo data restored to defaults.');
    };
    document.getElementById('btn-reset-demo').addEventListener('click', handleReset);
    document.getElementById('footer-reset-demo').addEventListener('click', handleReset);

    // Explore Controls
    document.getElementById('hot-sort-select').addEventListener('change', e => {
      ui.hotSort = e.target.value;
      renderExploreView();
    });
    document.getElementById('btn-see-all-public').addEventListener('click', () => switchView('public-folders'));

    // Public Directory Controls
    document.getElementById('btn-publish-own-folder').addEventListener('click', () => {
      switchView('my-backflip');
      showToast('Select any folder and set Visibility to "Public Directory" to publish it!');
    });
    document.getElementById('public-topic-filter').addEventListener('change', e => {
      ui.publicTopic = e.target.value;
      renderPublicDirectoryView();
    });
    document.getElementById('public-sort-select').addEventListener('change', e => {
      ui.publicSort = e.target.value;
      renderPublicDirectoryView();
    });

    // Personal Workspace Controls
    document.getElementById('btn-new-folder').addEventListener('click', () => openFolderEditorModal(null));
    document.getElementById('btn-add-bookmark').addEventListener('click', () => openBookmarkEditorModal(null));
    document.getElementById('personal-sort-select').addEventListener('change', e => {
      ui.personalSort = e.target.value;
      renderMyBackflipView();
    });

    // Daily Routine Controls
    document.getElementById('btn-add-routine-bookmark').addEventListener('click', () => openBookmarkEditorModal(null, true));
    document.getElementById('btn-launch-routine').addEventListener('click', () => {
      const routine = state.personalBookmarks.filter(b => b.inDailyRoutine);
      if (!routine.length) {
        showToast('Add bookmarks to your Daily Routine first!');
        return;
      }
      openModal('Launch My Daily Routine', `
        <p style="margin-top:0;">Ready to launch your <strong>${routine.length}</strong> daily sites! Click any link below or launch them in new tabs:</p>
        <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:14px;">
          ${routine.map(b => `
            <a href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer" class="spotlight-folder-row" style="text-decoration:none;">
              <strong>${escapeHtml(b.title)}</strong>
              <span style="font-size:11px; color:var(--bf-text-muted);">${escapeHtml(getDomain(b.url))} &nearr;</span>
            </a>
          `).join('')}
        </div>
        <div class="modal-footer-row">
          <button type="button" class="btn btn-secondary btn-sm" id="routine-close-btn">Close</button>
          <button type="button" class="btn btn-orange btn-sm" id="routine-open-all-btn">Open All ${routine.length} Tabs</button>
        </div>
      `);
      document.getElementById('routine-close-btn').addEventListener('click', closeModal);
      document.getElementById('routine-open-all-btn').addEventListener('click', () => {
        routine.forEach(b => window.open(b.url, '_blank', 'noopener'));
        showToast(`Opened ${routine.length} Daily Routine tabs!`);
        closeModal();
      });
    });

    // Inline Flip Popover Form
    document.getElementById('flip-popover-close').addEventListener('click', closeFlipPopover);
    document.getElementById('flip-popover-cancel').addEventListener('click', closeFlipPopover);
    document.getElementById('flip-popover-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!ui.popoverBookmark) return;
      const { bookmark } = ui.popoverBookmark;
      const newFolderName = document.getElementById('flip-new-folder').value.trim();
      let targetFolderId = document.getElementById('flip-folder-select').value;

      if (newFolderName) {
        const created = {
          id: uid('fld'),
          name: newFolderName,
          parentId: null,
          visibility: 'private',
          topic: 'Web Design',
          description: '',
          createdAt: new Date().toISOString()
        };
        state.personalFolders.push(created);
        targetFolderId = created.id;
      }

      const inDailyRoutine = document.getElementById('flip-daily-routine').checked;
      bookmark.flipCount = (bookmark.flipCount || 1) + 1;

      state.personalBookmarks.unshift({
        id: uid('bm'),
        folderId: targetFolderId,
        title: bookmark.title,
        url: bookmark.url,
        description: bookmark.description || '',
        tags: [...(bookmark.tags || [])],
        inDailyRoutine,
        flipCount: bookmark.flipCount,
        savedAt: new Date().toISOString(),
        indexedText: bookmark.indexedText || ''
      });

      if (!state.flippedCommunityIds.includes(bookmark.id)) {
        state.flippedCommunityIds.push(bookmark.id);
      }

      saveState();
      closeFlipPopover();
      renderAll();
      showToast(`Flipped "${bookmark.title}" into ${getFolderPath(targetFolderId)}!`);
    });

    // Modal close on backdrop or close button
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', e => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });

    // Delegated Click Handler for Dynamic Elements
    document.addEventListener('click', e => {
      const target = e.target;

      // Close flip popover if clicking outside it
      const pop = document.getElementById('flip-popover');
      if (!pop.hidden && !pop.contains(target) && !target.closest('[data-flip-community-id]')) {
        closeFlipPopover();
      }

      // Topic pill
      const topicBtn = target.closest('[data-topic]');
      if (topicBtn) {
        ui.selectedTopic = topicBtn.dataset.topic;
        renderExploreView();
        return;
      }

      // Public filter tab
      const pubTab = target.closest('[data-public-filter]');
      if (pubTab) {
        ui.publicFilter = pubTab.dataset.publicFilter;
        renderPublicDirectoryView();
        return;
      }

      // Flip community bookmark
      const flipBtn = target.closest('[data-flip-community-id]');
      if (flipBtn) {
        openFlipPopover(flipBtn.dataset.flipCommunityId, flipBtn);
        return;
      }

      // Follow folder
      const followBtn = target.closest('[data-follow-folder]');
      if (followBtn) {
        toggleFollowFolder(followBtn.dataset.followFolder);
        return;
      }

      // Tour It!
      const tourBtn = target.closest('[data-tour-folder]');
      if (tourBtn) {
        openTourModal(tourBtn.dataset.tourFolder, 0);
        return;
      }

      // Clone folder
      const cloneBtn = target.closest('[data-clone-folder]');
      if (cloneBtn) {
        cloneCommunityFolder(cloneBtn.dataset.cloneFolder);
        return;
      }

      // Curator profile
      const curatorBtn = target.closest('[data-open-curator]');
      if (curatorBtn) {
        openCuratorModal(curatorBtn.dataset.openCurator);
        return;
      }

      // Share folder modal
      const shareBtn = target.closest('[data-share-folder]');
      if (shareBtn) {
        openShareFolderModal(shareBtn.dataset.shareFolder);
        return;
      }

      // Jump to personal folder from Public Directory
      const openPersonalBtn = target.closest('[data-open-personal-folder]');
      if (openPersonalBtn) {
        ui.selectedPersonalFolder = openPersonalBtn.dataset.openPersonalFolder;
        switchView('my-backflip');
        return;
      }

      // Select personal folder in sidebar
      const folderSelectBtn = target.closest('[data-folder-select]');
      if (folderSelectBtn) {
        ui.selectedPersonalFolder = folderSelectBtn.dataset.folderSelect;
        renderMyBackflipView();
        return;
      }

      // Set folder visibility
      const visBtn = target.closest('[data-set-visibility]');
      if (visBtn) {
        setFolderVisibility(visBtn.dataset.setVisibility, visBtn.dataset.vis);
        return;
      }

      // Edit / Delete folder
      const editFolderBtn = target.closest('[data-edit-folder]');
      if (editFolderBtn) {
        openFolderEditorModal(editFolderBtn.dataset.editFolder);
        return;
      }
      const deleteFolderBtn = target.closest('[data-delete-folder]');
      if (deleteFolderBtn) {
        deletePersonalFolder(deleteFolderBtn.dataset.deleteFolder);
        return;
      }

      // Edit / Delete / Toggle Routine / Toggle Snapshot on personal bookmark
      const editBmBtn = target.closest('[data-edit-bookmark]');
      if (editBmBtn) {
        openBookmarkEditorModal(editBmBtn.dataset.editBookmark);
        return;
      }
      const delBmBtn = target.closest('[data-delete-bookmark]');
      if (delBmBtn) {
        const bm = state.personalBookmarks.find(b => b.id === delBmBtn.dataset.deleteBookmark);
        if (bm && confirm(`Delete "${bm.title}"?`)) {
          state.personalBookmarks = state.personalBookmarks.filter(b => b.id !== bm.id);
          saveState();
          renderAll();
          showToast('Bookmark deleted.');
        }
        return;
      }
      const routineBtn = target.closest('[data-toggle-routine]');
      if (routineBtn) {
        const bm = state.personalBookmarks.find(b => b.id === routineBtn.dataset.toggleRoutine);
        if (bm) {
          bm.inDailyRoutine = !bm.inDailyRoutine;
          saveState();
          renderAll();
          showToast(bm.inDailyRoutine ? `Pinned "${bm.title}" to Daily Routine!` : `Removed "${bm.title}" from Daily Routine.`);
        }
        return;
      }
      const snapBtn = target.closest('[data-toggle-snapshot]');
      if (snapBtn) {
        const id = snapBtn.dataset.toggleSnapshot;
        if (ui.expandedSnapshotIds.has(id)) ui.expandedSnapshotIds.delete(id);
        else ui.expandedSnapshotIds.add(id);
        renderMyBackflipView();
        return;
      }

      // Activity card & header quick switchers
      if (target.id === 'btn-activity-manage') {
        switchView('my-backflip');
        return;
      }
      if (target.id === 'btn-activity-routine') {
        switchView('daily-routine');
        return;
      }
      if (target.id === 'btn-header-import-export') {
        openImportExportModal();
        return;
      }
      const switchBtn = target.closest('[data-switch-view]');
      if (switchBtn) {
        switchView(switchBtn.dataset.switchView);
        return;
      }
    });
  }

  /* --------------------------------------------------------------------------
     Initialize
     -------------------------------------------------------------------------- */
  bindEvents();
  renderAll();
})();
