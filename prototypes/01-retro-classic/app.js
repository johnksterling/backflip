/* ==========================================================================
   Prototype 1: Backflip.com Authentic 1999-2004 Classic Revival
   Zero-build Vanilla ES6 JavaScript with localStorage persistence
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'bf_proto1_retro_classic_v1';
  const PAGE_SIZE = 10;

  // =========================================================================
  // 1. SEED DATA (20 Personal Bookmarks, 7 Nested Folders, Community Data)
  // =========================================================================
  function createSeedState() {
    return {
      loggedIn: false,
      user: { username: 'john', displayName: 'John S.' },
      folders: [
        {
          id: 'fld_tech',
          name: 'Technology',
          parentId: null,
          visibility: 'public',
          description: 'Core software engineering, web standards, and computing history.',
          createdAt: '2000-03-14T10:00:00Z'
        },
        {
          id: 'fld_tech_web',
          name: 'Web Engineering',
          parentId: 'fld_tech',
          visibility: 'public',
          description: 'HTML, CSS, JavaScript specs, and authoritative developer references.',
          createdAt: '2000-03-15T11:30:00Z'
        },
        {
          id: 'fld_tech_retro',
          name: 'Retro Web & History',
          parentId: 'fld_tech',
          visibility: 'public',
          description: 'Late-90s portals, Netscape archives, and the early World Wide Web.',
          createdAt: '2000-04-02T09:00:00Z'
        },
        {
          id: 'fld_design',
          name: 'Design & Web',
          parentId: null,
          visibility: 'public',
          description: 'Typography, CSS craft, usability, and classic web design essays.',
          createdAt: '2000-04-10T14:20:00Z'
        },
        {
          id: 'fld_reading',
          name: 'Reading List',
          parentId: null,
          visibility: 'private',
          description: 'Longform essays, research papers, and weekend reading.',
          createdAt: '2000-05-01T16:45:00Z'
        },
        {
          id: 'fld_startups',
          name: 'Startups & History',
          parentId: null,
          visibility: 'public',
          description: 'San Francisco dot-com pioneers, founder essays, and tech journalism.',
          createdAt: '2000-05-12T08:15:00Z'
        },
        {
          id: 'fld_recipes',
          name: 'Recipes & Travel',
          parentId: null,
          visibility: 'private',
          description: 'Bay Area coffee spots, sourdough baking, and California weekend trips.',
          createdAt: '2000-06-03T19:00:00Z'
        }
      ],
      bookmarks: [
        {
          id: 'bm_001',
          url: 'https://developer.mozilla.org/en-US/',
          title: 'MDN Web Docs',
          description: 'Authoritative documentation for HTML, CSS, JavaScript, and Web APIs.',
          folderId: 'fld_tech_web',
          tags: ['reference', 'css', 'javascript', 'html'],
          savedAt: '2026-02-10T09:15:00Z',
          inDailyRoutine: true,
          flipCount: 284,
          indexedText: 'MDN Web Docs provides open, community-maintained documentation for web standards including CSS Grid, Flexbox, Fetch API, localStorage, and semantic accessibility guidelines for modern browsers.'
        },
        {
          id: 'bm_002',
          url: 'https://www.w3.org/TR/REC-html40/',
          title: 'W3C HTML 4.01 Specification',
          description: 'The classic World Wide Web Consortium HTML 4.01 recommendation.',
          folderId: 'fld_tech_web',
          tags: ['w3c', 'html', 'standards'],
          savedAt: '2026-01-19T14:20:00Z',
          inDailyRoutine: false,
          flipCount: 97,
          indexedText: 'HTML 4.01 defines the HyperText Markup Language for publishing hypertext on the World Wide Web, supporting tables, stylesheets, scripting, frames, and internationalization.'
        },
        {
          id: 'bm_003',
          url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/',
          title: 'A Complete Guide to Flexbox — CSS-Tricks',
          description: 'Visual cheat sheet for CSS flexible box layout properties.',
          folderId: 'fld_tech_web',
          tags: ['css', 'layout', 'flexbox'],
          savedAt: '2026-02-18T11:05:00Z',
          inDailyRoutine: false,
          flipCount: 193,
          indexedText: 'Our comprehensive guide to CSS flexbox layout explains everything about flex containers, justify-content, align-items, flex-wrap, and responsive alignment across viewports.'
        },
        {
          id: 'bm_004',
          url: 'https://news.ycombinator.com/',
          title: 'Hacker News',
          description: 'Daily technology, startup, and computer science link aggregator.',
          folderId: 'fld_tech',
          tags: ['news', 'startups', 'programming'],
          savedAt: '2026-02-22T07:45:00Z',
          inDailyRoutine: true,
          flipCount: 412,
          indexedText: 'Hacker News is a social news website focusing on computer science, entrepreneurship, open source releases, Show HN projects, and engineering deep dives.'
        },
        {
          id: 'bm_005',
          url: 'https://slashdot.org/',
          title: 'Slashdot: News for Nerds, Stuff that Matters',
          description: 'Original late-90s open source and Linux tech discussion portal.',
          folderId: 'fld_tech_retro',
          tags: ['linux', 'retro', 'news', 'opensource'],
          savedAt: '2026-01-08T18:30:00Z',
          inDailyRoutine: true,
          flipCount: 176,
          indexedText: 'Slashdot delivers timely technology news, Linux kernel updates, open-source debates, and moderated community commentary since 1997.'
        },
        {
          id: 'bm_006',
          url: 'https://web.archive.org/',
          title: 'Internet Archive: Wayback Machine',
          description: 'Explore over 800 billion archived web pages saved since 1996.',
          folderId: 'fld_tech_retro',
          tags: ['archive', 'history', 'wayback'],
          savedAt: '2026-02-01T12:00:00Z',
          inDailyRoutine: false,
          flipCount: 331,
          indexedText: 'The Wayback Machine is a digital archive of the World Wide Web founded by the Internet Archive in San Francisco, preserving snapshots of classic portals like Backflip.com, GeoCities, and Netscape.'
        },
        {
          id: 'bm_007',
          url: 'https://home.cern/science/computing/birth-web',
          title: 'CERN: The Birth of the Web',
          description: 'Tim Berners-Lee and the original 1989 hypertext proposal at CERN.',
          folderId: 'fld_tech_retro',
          tags: ['hypertext', 'history', 'cern'],
          savedAt: '2026-01-12T10:10:00Z',
          inDailyRoutine: false,
          flipCount: 124,
          indexedText: 'Tim Berners-Lee invented the World Wide Web in 1989 while working at CERN, creating HTTP, HTML, URLs, and the very first web browser and server.'
        },
        {
          id: 'bm_008',
          url: 'https://alistapart.com/',
          title: 'A List Apart — For People Who Make Websites',
          description: 'Pioneering web standards, CSS, and user experience magazine since 1998.',
          folderId: 'fld_design',
          tags: ['design', 'web-standards', 'css'],
          savedAt: '2026-02-04T15:40:00Z',
          inDailyRoutine: false,
          flipCount: 215,
          indexedText: 'A List Apart explores the design, development, and meaning of web content, with a special focus on web standards, accessibility, responsive web design, and editorial typography.'
        },
        {
          id: 'bm_009',
          url: 'https://www.nngroup.com/articles/',
          title: 'Nielsen Norman Group: UX & Usability Articles',
          description: 'Evidence-based usability research by Jakob Nielsen and Don Norman.',
          folderId: 'fld_design',
          tags: ['usability', 'ux', 'research'],
          savedAt: '2026-01-27T09:50:00Z',
          inDailyRoutine: false,
          flipCount: 158,
          indexedText: 'Jakob Nielsen and Don Norman publish practical usability heuristics, information architecture studies, and readability guidelines for clear web navigation and search interfaces.'
        },
        {
          id: 'bm_010',
          url: 'https://practicaltypography.com/',
          title: 'Butterick’s Practical Typography',
          description: 'Sharp, opinionated online book on typography for web and print.',
          folderId: 'fld_design',
          tags: ['typography', 'fonts', 'design'],
          savedAt: '2026-02-14T13:15:00Z',
          inDailyRoutine: false,
          flipCount: 149,
          indexedText: 'Good typography makes reading effortless. Learn line spacing, point size, serif vs sans-serif pairing, and crisp layout hierarchy for screen and print.'
        },
        {
          id: 'bm_011',
          url: 'https://www.theatlantic.com/magazine/archive/1945/07/as-we-may-think/303881/',
          title: 'As We May Think — Vannevar Bush (1945)',
          description: 'The visionary Memex essay that inspired hypertext and personal bookmarking.',
          folderId: 'fld_reading',
          tags: ['memex', 'essay', 'hypertext'],
          savedAt: '2026-01-05T21:00:00Z',
          inDailyRoutine: false,
          flipCount: 204,
          indexedText: 'Vannevar Bush envisioned the Memex, an associative personal library where a reader stores books, records, and associative trails of links for instant retrieval.'
        },
        {
          id: 'bm_012',
          url: 'https://www.joelonsoftware.com/2000/08/09/the-joel-test-12-steps-to-better-code/',
          title: 'The Joel Test: 12 Steps to Better Code (2000)',
          description: 'Classic year-2000 software engineering checklist by Joel Spolsky.',
          folderId: 'fld_reading',
          tags: ['engineering', 'management', '2000'],
          savedAt: '2026-01-22T16:30:00Z',
          inDailyRoutine: false,
          flipCount: 187,
          indexedText: 'Do you use source control? Can you make a build in one step? Do you fix bugs before writing new code? The Joel Test remains a timeless software team scorecard.'
        },
        {
          id: 'bm_013',
          url: 'https://indieweb.org/',
          title: 'IndieWeb — Own Your Data on the Open Web',
          description: 'Community building independent personal websites and open bookmarking.',
          folderId: 'fld_reading',
          tags: ['indieweb', 'open-web', 'bookmarks'],
          savedAt: '2026-02-19T10:25:00Z',
          inDailyRoutine: false,
          flipCount: 132,
          indexedText: 'The IndieWeb is a people-focused alternative to the corporate web: publish on your own domain, syndicate elsewhere, and keep portable ownership of your links and notes.'
        },
        {
          id: 'bm_014',
          url: 'https://en.wikipedia.org/wiki/Main_Page',
          title: 'Wikipedia, the Free Encyclopedia',
          description: 'Quick daily reference across history, science, and culture.',
          folderId: 'fld_reading',
          tags: ['reference', 'encyclopedia', 'daily'],
          savedAt: '2026-02-20T08:00:00Z',
          inDailyRoutine: true,
          flipCount: 390,
          indexedText: 'Wikipedia is a free, multilingual open-collaborative online encyclopedia created and maintained by volunteer editors worldwide.'
        },
        {
          id: 'bm_015',
          url: 'https://paulgraham.com/avg.html',
          title: 'Beating the Averages — Paul Graham (2001)',
          description: 'Viaweb, Lisp, and building early web applications in the late 1990s.',
          folderId: 'fld_startups',
          tags: ['startups', 'lisp', 'y-combinator'],
          savedAt: '2026-01-30T17:10:00Z',
          inDailyRoutine: false,
          flipCount: 221,
          indexedText: 'Paul Graham recounts how Viaweb built the first browser-based online store builder in Lisp during the late 1990s before founding Y Combinator.'
        },
        {
          id: 'bm_016',
          url: 'https://sfbay.craigslist.org/',
          title: 'craigslist: San Francisco Bay Area',
          description: 'Iconic minimalist San Francisco classifieds and community board since 1995.',
          folderId: 'fld_startups',
          tags: ['san-francisco', 'retro', 'local'],
          savedAt: '2026-02-06T09:10:00Z',
          inDailyRoutine: false,
          flipCount: 164,
          indexedText: 'Craig Newmark started craigslist in San Francisco in 1995 as an email list of local arts and tech events, growing into the web’s most recognizable minimalist classifieds directory.'
        },
        {
          id: 'bm_017',
          url: 'https://www.fastcompany.com/',
          title: 'Fast Company — Business & Innovation',
          description: 'The magazine that famously wrote "You’ll really flip over this feature" about Backflip.',
          folderId: 'fld_startups',
          tags: ['press', 'startups', 'business'],
          savedAt: '2026-02-11T11:45:00Z',
          inDailyRoutine: true,
          flipCount: 118,
          indexedText: 'Fast Company covers technology, design, leadership, and San Francisco startup innovation, including early Web 1.0 productivity tools like Backflip.'
        },
        {
          id: 'bm_018',
          url: 'https://www.seriouseats.com/sourdough-starter-guide',
          title: 'Serious Eats: The Complete Sourdough Bread Guide',
          description: 'Reliable hydration ratios, starter maintenance, and crusty Dutch oven baking.',
          folderId: 'fld_recipes',
          tags: ['cooking', 'sourdough', 'baking'],
          savedAt: '2026-02-09T18:20:00Z',
          inDailyRoutine: false,
          flipCount: 145,
          indexedText: 'Bake crusty San Francisco-style sourdough loaves at home with wild yeast fermentation, stretch-and-fold gluten development, and overnight cold proofing.'
        },
        {
          id: 'bm_019',
          url: 'https://www.nps.gov/pore/index.htm',
          title: 'Point Reyes National Seashore — Trail & Tide Guide',
          description: 'Coastal hikes, lighthouse views, and weekend getaway notes north of SF.',
          folderId: 'fld_recipes',
          tags: ['travel', 'california', 'hiking'],
          savedAt: '2026-02-16T12:30:00Z',
          inDailyRoutine: false,
          flipCount: 89,
          indexedText: 'Point Reyes National Seashore offers misty coastal trails, tule elk preserves, Tomales Bay oysters, and dramatic Pacific cliffs an hour north of San Francisco.'
        },
        {
          id: 'bm_020',
          url: 'https://weather.gov/',
          title: 'National Weather Service — San Francisco Forecast',
          description: 'Fast, ad-free morning weather check before heading out.',
          folderId: 'fld_recipes',
          tags: ['weather', 'daily', 'san-francisco'],
          savedAt: '2026-02-23T07:05:00Z',
          inDailyRoutine: true,
          flipCount: 110,
          indexedText: 'Official NOAA National Weather Service hourly forecast, Bay Area marine fog advisories, wind speed, and seven-day coastal outlook.'
        }
      ]
    };
  }

  // Static Community / Portal Home Dataset (What's Hot, Hot Topics, Public Folders, Spotlight)
  const COMMUNITY = {
    whatsHot: [
      {
        title: 'Internet Archive: Wayback Machine',
        url: 'https://web.archive.org/',
        description: 'Time-travel through classic 1999-2004 web portals and archived sites.',
        flips: 331,
        indexedText: 'Explore billions of saved web pages from 1996 to today, including original Netscape and Backflip.com snapshots.'
      },
      {
        title: 'MDN Web Docs',
        url: 'https://developer.mozilla.org/en-US/',
        description: 'The developer encyclopedia for HTML, CSS, JavaScript, and Web APIs.',
        flips: 284,
        indexedText: 'Comprehensive tutorials and specifications for CSS Flexbox, Grid, accessibility, and browser APIs.'
      },
      {
        title: 'NASA Astronomy Picture of the Day (APOD)',
        url: 'https://apod.nasa.gov/apod/',
        description: 'A new photograph of our universe every day since 1995 with astronomer notes.',
        flips: 249,
        indexedText: 'Discover the cosmos! Each day a different image or photograph of our fascinating universe is featured, along with a brief explanation written by a professional astronomer.'
      },
      {
        title: 'Project Gutenberg — Free eBooks',
        url: 'https://www.gutenberg.org/',
        description: 'Over 70,000 free public-domain classic books in plain text and HTML.',
        flips: 218,
        indexedText: 'Project Gutenberg is a volunteer library of free eBooks founded in 1971, offering classic literature for online reading and download.'
      },
      {
        title: 'A List Apart — Web Design & Standards',
        url: 'https://alistapart.com/',
        description: 'Timeless essays on web standards, CSS layout, and human-centered design.',
        flips: 215,
        indexedText: 'Articles on semantic HTML, typography, accessibility, and clean web craftsmanship since 1998.'
      }
    ],
    hotTopics: {
      Education: [
        {
          title: 'MIT OpenCourseWare',
          url: 'https://ocw.mit.edu/',
          description: 'Free lecture notes, exams, and videos from thousands of MIT courses.',
          indexedText: 'MIT OpenCourseWare is a web-based publication of virtually all MIT course content, openly available for students and lifelong learners.'
        },
        {
          title: 'Khan Academy',
          url: 'https://www.khanacademy.org/',
          description: 'Interactive math, science, computing, and history lessons for everyone.',
          indexedText: 'Free world-class education for anyone, anywhere with practice exercises and instructional videos.'
        },
        {
          title: 'Stanford Encyclopedia of Philosophy',
          url: 'https://plato.stanford.edu/',
          description: 'Peer-reviewed dynamic reference work covering philosophy and logic.',
          indexedText: 'Maintained by Stanford University scholars, offering deep scholarly articles on epistemology, ethics, logic, and history of ideas.'
        },
        {
          title: 'Library of Congress Digital Collections',
          url: 'https://www.loc.gov/collections/',
          description: 'Historic maps, photographs, manuscripts, and American Memory archives.',
          indexedText: 'Digitized primary sources, historic newspapers, maps, and recordings from the Library of Congress.'
        },
        {
          title: 'Exploratorium — San Francisco Science Snacks',
          url: 'https://www.exploratorium.edu/snacks',
          description: 'Hands-on science experiments from San Francisco’s beloved museum.',
          indexedText: 'Teacher-tested classroom science activities and tabletop physics experiments built from everyday materials.'
        }
      ],
      'Web Engineering': [
        {
          title: 'Can I Use — Browser Support Tables',
          url: 'https://caniuse.com/',
          description: 'Up-to-date compatibility tables for HTML5, CSS, and JS features.',
          indexedText: 'Check browser support across Chrome, Firefox, Safari, and Edge for modern web platform APIs.'
        },
        {
          title: 'Web.dev by Google',
          url: 'https://web.dev/',
          description: 'Guidance on performance, Core Web Vitals, accessibility, and PWAs.',
          indexedText: 'Learn modern web performance optimization, responsive images, and accessible UI engineering.'
        },
        {
          title: 'HTTP Status Dogs & MDN HTTP Reference',
          url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
          description: 'Complete reference for HTTP status codes, headers, and caching.',
          indexedText: 'Understand 200 OK, 301 Moved Permanently, 404 Not Found, ETag caching, and REST semantics.'
        },
        {
          title: 'SQLite Documentation',
          url: 'https://www.sqlite.org/docs.html',
          description: 'Single-file relational database with FTS5 full-text search.',
          indexedText: 'SQLite is a C-language library implementing a small, fast, self-contained SQL database engine with FTS5 full-text search.'
        },
        {
          title: 'W3C Web Accessibility Initiative (WAI)',
          url: 'https://www.w3.org/WAI/',
          description: 'WCAG guidelines and ARIA patterns for inclusive web applications.',
          indexedText: 'Strategies, standards, and supporting resources to make the Web accessible to people with disabilities.'
        }
      ],
      'Retro Web': [
        {
          title: 'GeoCities Gallery — Restored 90s Web',
          url: 'https://geocities.restorativland.org/',
          description: 'Browsable neighborhood gallery of handcrafted 1990s homepages.',
          indexedText: 'Explore classic personal homepages from SiliconValley, Tokyo, and SoHo neighborhoods of GeoCities.'
        },
        {
          title: 'Web Design Museum (1990s–2000s)',
          url: 'https://www.webdesignmuseum.org/',
          description: 'Curated exhibition of iconic websites from 1991 to 2006.',
          indexedText: 'Visual history of early web portals, table layouts, pixel buttons, and browser evolution.'
        },
        {
          title: 'Wiby — Search Engine for the Classic Web',
          url: 'https://wiby.me/',
          description: 'Discover lightweight, handcrafted, ad-free pages from the classic web.',
          indexedText: 'Wiby indexes older-style HTML pages, personal blogs, and nostalgic web directories.'
        },
        {
          title: 'OldWeb.today — Emulated Retro Browsers',
          url: 'https://oldweb.today/',
          description: 'Browse archived 1999 sites inside emulated Netscape Navigator & Mosaic.',
          indexedText: 'Run legacy Netscape and Internet Explorer browsers in the cloud against Wayback Machine archives.'
        },
        {
          title: 'Computer History Museum (Mountain View)',
          url: 'https://computerhistory.org/',
          description: 'Online exhibits covering ARPANET, Xerox PARC, and the dot-com era.',
          indexedText: 'Preserving the artifacts and stories of the information age in Silicon Valley.'
        }
      ],
      Design: [
        {
          title: 'Typewolf — Typography Inspiration',
          url: 'https://www.typewolf.com/',
          description: 'Curated font pairings and real-world editorial web typography.',
          indexedText: 'Independent typography resource showcasing serif, sans-serif, and monospace web font combinations.'
        },
        {
          title: 'Laws of UX',
          url: 'https://lawsofux.com/',
          description: 'Best practices and psychological principles for interface design.',
          indexedText: 'Hick’s Law, Fitts’s Law, Jakob’s Law, and Miller’s Law explained for product designers.'
        },
        {
          title: 'ColorBrewer 2.0',
          url: 'https://colorbrewer2.org/',
          description: 'Accessible color palettes for maps, charts, and dense interfaces.',
          indexedText: 'Color advice for cartography and data visualization with colorblind-safe palettes.'
        },
        {
          title: 'Smashing Magazine',
          url: 'https://www.smashingmagazine.com/',
          description: 'Deep-dive guides on CSS architecture, UX patterns, and front-end craft.',
          indexedText: 'Practical articles for web designers and developers covering layout, accessibility, and design systems.'
        },
        {
          title: '1000 True Fans — Kevin Kelly',
          url: 'https://kk.org/thetechnium/1000-true-fans/',
          description: 'Classic essay on independent creators and niche internet communities.',
          indexedText: 'Kevin Kelly explains how direct web distribution empowers independent artists, writers, and makers.'
        }
      ]
    },
    publicFolders: [
      {
        id: 'pub_sarah_arch',
        name: 'Librarian’s Guide to the Open Web',
        owner: 'sarah_m',
        description: 'Trusted reference libraries, digital archives, and primary research tools.',
        links: [
          { title: 'Internet Archive: Wayback Machine', url: 'https://web.archive.org/', description: 'Preserving the living history of the web since 1996.', indexedText: 'Digital library of archived websites, books, audio, and historical software.' },
          { title: 'Library of Congress Digital Collections', url: 'https://www.loc.gov/collections/', description: 'Maps, manuscripts, and historic photography.', indexedText: 'Open primary sources and digitized newspapers from the Library of Congress.' },
          { title: 'Project Gutenberg', url: 'https://www.gutenberg.org/', description: 'Free public domain books in HTML and plain text.', indexedText: '70,000+ free classic books available without DRM.' },
          { title: 'WorldCat Library Catalog', url: 'https://search.worldcat.org/', description: 'Search collections across thousands of public libraries.', indexedText: 'Locate books, periodicals, and rare archives in local libraries worldwide.' }
        ]
      },
      {
        id: 'pub_dchen_dev',
        name: 'Essential Web Engineering Docs',
        owner: 'dchen',
        description: 'Fast, bookmark-worthy references for HTML, CSS, JS, and SQL.',
        links: [
          { title: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/', description: 'The gold-standard web platform reference.', indexedText: 'HTML elements, CSS Flexbox, Grid, Fetch API, and JavaScript reference.' },
          { title: 'Can I Use', url: 'https://caniuse.com/', description: 'Browser feature compatibility tables.', indexedText: 'Track CSS and JavaScript support across all major desktop and mobile browsers.' },
          { title: 'SQLite FTS5 Full-Text Search', url: 'https://www.sqlite.org/fts5.html', description: 'Lightweight full-text indexing in a single database file.', indexedText: 'FTS5 virtual table module providing blazing-fast full-text search ranking and snippets.' }
        ]
      },
      {
        id: 'pub_edu_lab',
        name: 'Free University Courses & Lectures',
        owner: 'edutech_lab',
        description: 'Open syllabi, science labs, and self-paced learning portals.',
        links: [
          { title: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/', description: 'Complete MIT courses openly published online.', indexedText: 'Computer science, physics, calculus, and humanities courses from MIT.' },
          { title: 'Khan Academy', url: 'https://www.khanacademy.org/', description: 'Step-by-step interactive lessons in math and science.', indexedText: 'Free mastery-based learning for students and teachers.' },
          { title: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/', description: 'Scholarly philosophy reference.', indexedText: 'Peer-reviewed essays on logic, ethics, and philosophy of science.' }
        ]
      },
      {
        id: 'pub_sf_coffee',
        name: 'San Francisco Coffee & Reading Spots',
        owner: 'sf_coffee',
        description: 'Neighborhood roasters, sunny Mission cafes, and quiet corners.',
        links: [
          { title: 'Sightglass Coffee (SoMa)', url: 'https://sightglasscoffee.com/', description: 'Independent SF roaster in a converted warehouse on 7th Street.', indexedText: 'Single-origin espresso and pour-over coffee roasted in San Francisco SoMa.' },
          { title: 'City Lights Booksellers (North Beach)', url: 'https://citylights.com/', description: 'Historic independent bookstore and publisher since 1953.', indexedText: 'Beat Generation literary landmark on Columbus Avenue in San Francisco.' },
          { title: 'Tartine Bakery (Mission)', url: 'https://tartinebakery.com/', description: 'Country sourdough loaves and morning buns on Guerrero Street.', indexedText: 'Artisanal San Francisco sourdough bread, croissants, and pastries.' }
        ]
      },
      {
        id: 'pub_retro',
        name: '1999–2004 Classic Web Gems',
        owner: 'retro_computing',
        description: 'Portals, emulators, and museums celebrating the early web.',
        links: [
          { title: 'Web Design Museum', url: 'https://www.webdesignmuseum.org/', description: 'Screenshots of classic 1990s and 2000s websites.', indexedText: 'Retro web design gallery featuring early Yahoo, Netscape, Apple, and portal layouts.' },
          { title: 'Wiby Classic Web Search', url: 'https://wiby.me/', description: 'Search engine for simple, fast classic HTML pages.', indexedText: 'Rediscover personal hobbyist websites built in pure HTML.' },
          { title: 'Computer History Museum', url: 'https://computerhistory.org/', description: 'Silicon Valley computing timeline and oral histories.', indexedText: 'Exhibits on mainframes, personal computers, and the birth of the internet.' }
        ]
      },
      {
        id: 'pub_indie',
        name: 'Indie Web & Personal Directories',
        owner: 'indie_web',
        description: 'Tools and essays for building a calmer, human-curated web.',
        links: [
          { title: 'IndieWeb.org', url: 'https://indieweb.org/', description: 'Principles and building blocks for owning your online presence.', indexedText: 'Personal websites, RSS feeds, Webmentions, and portable bookmark directories.' },
          { title: 'Curlie — Open Web Directory', url: 'https://curlie.org/', description: 'Human-edited web directory carrying the DMOZ torch.', indexedText: 'Volunteer-curated hierarchical directory of the World Wide Web.' },
          { title: 'Marginalia Search', url: 'https://search.marginalia.nu/', description: 'Independent DIY search engine favoring text-rich non-commercial sites.', indexedText: 'Find small personal blogs, essays, and hidden gems across the open web.' }
        ]
      }
    ],
    spotlight: {
      username: 'sarah_m',
      displayName: 'Sarah M. (sarah_m)',
      location: 'San Francisco, CA',
      bio: 'Public librarian & web archivist who curates 140+ links on open-access archives, Bay Area history, and classic typography.',
      folderId: 'pub_sarah_arch'
    },
    sampleFlipPages: [
      {
        title: 'Slashdot: Linux 2.4 Kernel & Open Source News',
        url: 'https://slashdot.org/story/linux-open-source',
        folderId: 'fld_tech_retro',
        description: 'Community discussion on open-source web infrastructure and Linux milestones.',
        tags: 'linux, opensource, retro',
        indexedText: 'Slashdot readers discuss the Linux kernel, Apache web server performance, and open-source bookmarking tools.'
      },
      {
        title: 'CSS-Tricks: A Complete Guide to CSS Grid',
        url: 'https://css-tricks.com/snippets/css/complete-guide-grid/',
        folderId: 'fld_tech_web',
        description: 'Handy visual reference for two-dimensional CSS Grid layouts.',
        tags: 'css, grid, layout',
        indexedText: 'CSS Grid Layout introduces a two-dimensional grid system to CSS with grid-template-columns, gap, and responsive areas.'
      },
      {
        title: 'Wayback Machine: Backflip.com Archive (May 2000)',
        url: 'https://web.archive.org/web/20000511/http://www.backflip.com/',
        folderId: 'fld_tech_retro',
        description: 'Original 2000 snapshot of Backflip.com — Stop Bookmarking and Start Backflipping!',
        tags: 'backflip, wayback, archive',
        indexedText: 'Backflip provides you with a new view of the World Wide Web—your view. Web-based bookmarks under your control and privacy.'
      },
      {
        title: 'Paul Graham: Hackers and Painters',
        url: 'https://paulgraham.com/hp.html',
        folderId: 'fld_startups',
        description: 'Why software makers have more in common with painters and architects than scientists.',
        tags: 'essay, startups, craft',
        indexedText: 'Hackers and painters are both makers. Like architects and composers, software engineers learn by building prototypes and iterating.'
      },
      {
        title: 'San Francisco Chronicle: Best Bay Area Coffee Roasters',
        url: 'https://www.sfchronicle.com/food/coffee-guide',
        folderId: 'fld_recipes',
        description: 'Neighborhood guide to independent espresso bars across San Francisco and Oakland.',
        tags: 'coffee, san-francisco, local',
        indexedText: 'From North Beach Italian espresso to SoMa single-origin pour-overs, explore San Francisco’s finest independent coffee shops.'
      }
    ]
  };

  // =========================================================================
  // 2. STATE & PERSISTENCE
  // =========================================================================
  let state = loadState();

  // Ephemeral UI state
  const ui = {
    view: 'home',                // 'home' | 'directory' | 'public' | 'routine' | 'search'
    selectedFolderId: null,      // null = Folder Tree root, '__ALL__' = All Bookmarks, or folderId
    selectedPublicId: null,      // null = Public Folders index, or public folder id
    hotTopic: 'Education',
    sortBy: 'savedAt',           // 'title' | 'savedAt' | 'flipCount' | 'url'
    page: 1,
    searchQuery: '',
    searchScope: 'public',       // 'mybackflip' | 'public' | 'web'
    tour: { title: '', items: [], index: 0 }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.folders) && Array.isArray(parsed.bookmarks)) {
          return parsed;
        }
      }
    } catch (e) {
      // Fallback to seed state if storage is unavailable or corrupted
    }
    return createSeedState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota errors in private browsing
    }
  }

  // =========================================================================
  // 3. HELPERS
  // =========================================================================
  function uid(prefix) {
    return prefix + '_' + Math.random().toString(36).slice(2, 9);
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function getFolderById(id) {
    return state.folders.find(f => f.id === id) || null;
  }

  function getChildFolders(parentId) {
    return state.folders.filter(f => (f.parentId || null) === (parentId || null));
  }

  function getFolderPathNames(folderId) {
    const names = [];
    let cur = getFolderById(folderId);
    let guard = 0;
    while (cur && guard < 8) {
      names.unshift(cur.name);
      cur = cur.parentId ? getFolderById(cur.parentId) : null;
      guard++;
    }
    return names;
  }

  function getFolderPathString(folderId) {
    const names = getFolderPathNames(folderId);
    return names.length ? 'My Backflip » ' + names.join(' » ') : 'My Backflip';
  }

  function getDescendantFolderIds(folderId) {
    const ids = [folderId];
    const children = getChildFolders(folderId);
    children.forEach(c => {
      ids.push(...getDescendantFolderIds(c.id));
    });
    return ids;
  }

  function countBookmarksInFolder(folderId, recursive = true) {
    const ids = recursive ? getDescendantFolderIds(folderId) : [folderId];
    return state.bookmarks.filter(b => ids.includes(b.folderId)).length;
  }

  function getAllPublicFolders() {
    // Combine curated community public folders + user's own folders marked 'public'
    const userPublic = state.folders
      .filter(f => f.visibility === 'public')
      .map(f => ({
        id: 'user_' + f.id,
        sourceFolderId: f.id,
        name: f.name,
        owner: state.user.username,
        description: f.description || 'Shared personal Backflip folder.',
        isOwn: true,
        links: state.bookmarks
          .filter(b => getDescendantFolderIds(f.id).includes(b.folderId))
          .map(b => ({
            title: b.title,
            url: b.url,
            description: b.description,
            indexedText: b.indexedText
          }))
      }))
      .filter(pf => pf.links.length > 0);

    return [...COMMUNITY.publicFolders, ...userPublic];
  }

  let statusTimer = null;
  function showStatus(msg) {
    const el = document.getElementById('statusBanner');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      el.hidden = true;
    }, 3800);
  }

  // Highlight query tokens safely inside escaped HTML
  function highlightTerms(text, query) {
    const safe = escHtml(text || '');
    const tokens = (query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return safe;
    const escapedTokens = tokens.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const re = new RegExp('(' + escapedTokens.join('|') + ')', 'gi');
    return safe.replace(re, '<mark class="bf-hl">$1</mark>');
  }

  function extractSnippet(text, query) {
    if (!text) return '';
    const tokens = (query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    const lower = text.toLowerCase();
    let idx = -1;
    for (const t of tokens) {
      const pos = lower.indexOf(t);
      if (pos !== -1) {
        idx = pos;
        break;
      }
    }
    if (idx === -1) return '';
    const start = Math.max(0, idx - 45);
    const end = Math.min(text.length, idx + 135);
    const prefix = start > 0 ? '…' : '';
    const suffix = end < text.length ? '…' : '';
    return prefix + highlightTerms(text.slice(start, end), query) + suffix;
  }

  // =========================================================================
  // 4. FULL-TEXT WEIGHTED SEARCH
  // =========================================================================
  function searchPersonalBookmarks(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    const results = [];

    for (const bm of state.bookmarks) {
      const folderPath = getFolderPathString(bm.folderId);
      const titleL = (bm.title || '').toLowerCase();
      const tagsL = (bm.tags || []).join(' ').toLowerCase();
      const pathL = folderPath.toLowerCase();
      const descL = (bm.description || '').toLowerCase();
      const urlL = (bm.url || '').toLowerCase();
      const textL = (bm.indexedText || '').toLowerCase();

      let score = 0;
      let matchedAll = true;
      let matchedInCachedText = false;

      for (const tok of tokens) {
        let tokScore = 0;
        if (titleL.includes(tok)) tokScore += 4.0;
        if (tagsL.includes(tok)) tokScore += 3.0;
        if (pathL.includes(tok)) tokScore += 2.5;
        if (descL.includes(tok)) tokScore += 2.0;
        if (urlL.includes(tok)) tokScore += 1.5;
        if (textL.includes(tok)) {
          tokScore += 1.0;
          matchedInCachedText = true;
        }
        if (tokScore === 0) {
          matchedAll = false;
          break;
        }
        score += tokScore;
      }

      if (matchedAll && score > 0) {
        results.push({ bm, score, folderPath, matchedInCachedText });
      }
    }

    return results.sort((a, b) => b.score - a.score || b.bm.flipCount - a.bm.flipCount);
  }

  function searchPublicLinks(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    const results = [];

    const allPub = getAllPublicFolders();
    for (const pf of allPub) {
      for (const link of pf.links) {
        const hayTitle = (link.title || '').toLowerCase();
        const hayFolder = (pf.name + ' ' + pf.owner).toLowerCase();
        const hayDesc = (link.description || '').toLowerCase();
        const hayUrl = (link.url || '').toLowerCase();
        const hayText = (link.indexedText || '').toLowerCase();

        let score = 0;
        let matchedAll = true;
        let matchedInCachedText = false;

        for (const tok of tokens) {
          let s = 0;
          if (hayTitle.includes(tok)) s += 4.0;
          if (hayFolder.includes(tok)) s += 2.5;
          if (hayDesc.includes(tok)) s += 2.0;
          if (hayUrl.includes(tok)) s += 1.5;
          if (hayText.includes(tok)) {
            s += 1.0;
            matchedInCachedText = true;
          }
          if (s === 0) {
            matchedAll = false;
            break;
          }
          score += s;
        }

        if (matchedAll && score > 0) {
          results.push({ link, folder: pf, score, matchedInCachedText });
        }
      }
    }

    return results.sort((a, b) => b.score - a.score);
  }

  // =========================================================================
  // 5. RENDERING: HEADER, SIDEBAR, TABS
  // =========================================================================
  function renderMemberBox() {
    const box = document.getElementById('memberBox');
    if (!state.loggedIn) {
      box.innerHTML = `
        <form id="memberLoginForm" autocomplete="off">
          <table class="member-login-table" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td class="member-login-left">
                <div class="member-login-hdr">Member Login</div>
                <div class="member-login-links">
                  <a href="#new-user" id="newUserLink">New user? Click here</a>
                  <a href="#forgot-pass" id="forgotPassLink">Forgot your password?</a>
                </div>
              </td>
              <td class="member-login-right">
                <div class="login-field-row">
                  <input type="text" id="loginUser" class="nsform login-input" size="12" value="${escHtml(state.user.username)}" placeholder="user name" aria-label="User name">
                </div>
                <div class="login-field-row">
                  <input type="password" id="loginPass" class="nsform login-input" size="12" value="backflip99" placeholder="password" aria-label="Password">
                  <button type="submit" class="go-btn-18" title="Sign in to My Backflip">GO</button>
                </div>
                <label class="save-pass-label">
                  <input type="checkbox" id="savePassCheck" checked>
                  <span>Save Password</span>
                </label>
              </td>
            </tr>
          </table>
        </form>
      `;

      document.getElementById('memberLoginForm').addEventListener('submit', e => {
        e.preventDefault();
        const u = document.getElementById('loginUser').value.trim() || 'john';
        state.user.username = u;
        state.loggedIn = true;
        ui.searchScope = 'mybackflip';
        syncSearchScopeRadio();
        saveState();
        ui.view = 'directory';
        ui.selectedFolderId = null;
        renderAll();
        showStatus(`Welcome back, ${u}! Your Personal Directory is ready.`);
      });

      document.getElementById('newUserLink').addEventListener('click', e => {
        e.preventDefault();
        state.loggedIn = true;
        ui.searchScope = 'mybackflip';
        syncSearchScopeRadio();
        saveState();
        ui.view = 'directory';
        ui.selectedFolderId = null;
        renderAll();
        showStatus('Demo account activated! Welcome to My Backflip.');
      });

      document.getElementById('forgotPassLink').addEventListener('click', e => {
        e.preventDefault();
        openInfoModal(
          'Forgot Your Password?',
          '<p>In this local Classic Revival prototype, any username and password signs you right into your local <strong>My Backflip</strong> directory.</p><p>Just click <strong>GO</strong> to jump in!</p>'
        );
      });
    } else {
      const routineCount = state.bookmarks.filter(b => b.inDailyRoutine).length;
      box.innerHTML = `
        <div class="signed-in-greeting">Welcome, ${escHtml(state.user.username)}!</div>
        <div class="signed-in-stats">
          <strong>${state.bookmarks.length}</strong> bookmarks in <strong>${state.folders.length}</strong> folders &middot;
          <strong>${routineCount}</strong> Daily Routine
        </div>
        <div class="signed-in-links">
          <a href="#my-backflip" id="hdrMyBackflip">My Backflip</a>
          <a href="#portal-home" id="hdrPortalHome">Portal Home</a>
          <a href="#backflip-it" id="hdrQuickFlip">Backflip It!</a>
          <a href="#sign-out" id="hdrSignOut" class="signout-link">Sign Out</a>
        </div>
      `;

      document.getElementById('hdrMyBackflip').addEventListener('click', e => {
        e.preventDefault();
        navigateTo('directory');
      });
      document.getElementById('hdrPortalHome').addEventListener('click', e => {
        e.preventDefault();
        navigateTo('home');
      });
      document.getElementById('hdrQuickFlip').addEventListener('click', e => {
        e.preventDefault();
        openBackflipItModal();
      });
      document.getElementById('hdrSignOut').addEventListener('click', e => {
        e.preventDefault();
        state.loggedIn = false;
        ui.searchScope = 'public';
        syncSearchScopeRadio();
        saveState();
        ui.view = 'home';
        renderAll();
        showStatus('You have signed out. Viewing the 1999–2000 Backflip Portal Home.');
      });
    }
  }

  function renderTabsAndSidebar() {
    // Update badge counts
    document.getElementById('tabBookmarkCount').textContent = state.bookmarks.length;
    document.getElementById('tabRoutineCount').textContent = state.bookmarks.filter(b => b.inDailyRoutine).length;

    // Highlight active tab
    document.querySelectorAll('.portal-tab[data-view]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.view === ui.view);
    });

    // Update header CTA button label
    const joinBtn = document.getElementById('headerJoinBtn');
    joinBtn.textContent = state.loggedIn ? 'Open My Backflip »' : 'Start Backflipping »';

    // Render Sidebar Quick Folders box
    const listEl = document.getElementById('sidebarFoldersList');
    const topFolders = getChildFolders(null);
    let html = `
      <div class="sb-folder-item ${ui.view === 'directory' && ui.selectedFolderId === null ? 'is-active' : ''}">
        <a href="#dir-root" class="sb-folder-link" data-sb-folder="">&#128193; Folder Directory</a>
        <span class="sb-folder-count">(${state.folders.length})</span>
      </div>
      <div class="sb-folder-item ${ui.view === 'directory' && ui.selectedFolderId === '__ALL__' ? 'is-active' : ''}">
        <a href="#dir-all" class="sb-folder-link" data-sb-folder="__ALL__">&#128214; All Bookmarks</a>
        <span class="sb-folder-count">(${state.bookmarks.length})</span>
      </div>
    `;

    for (const f of topFolders) {
      const cnt = countBookmarksInFolder(f.id, true);
      html += `
        <div class="sb-folder-item ${ui.view === 'directory' && ui.selectedFolderId === f.id ? 'is-active' : ''}">
          <a href="#folder-${escHtml(f.id)}" class="sb-folder-link" data-sb-folder="${escHtml(f.id)}">&#128194; ${escHtml(f.name)}</a>
          <span class="sb-folder-count">(${cnt})</span>
        </div>
      `;
      const subs = getChildFolders(f.id);
      for (const sf of subs) {
        const scnt = countBookmarksInFolder(sf.id, true);
        html += `
          <div class="sb-folder-item is-sub ${ui.view === 'directory' && ui.selectedFolderId === sf.id ? 'is-active' : ''}">
            <a href="#folder-${escHtml(sf.id)}" class="sb-folder-link" data-sb-folder="${escHtml(sf.id)}">&#8627; ${escHtml(sf.name)}</a>
            <span class="sb-folder-count">(${scnt})</span>
          </div>
        `;
      }
    }

    listEl.innerHTML = html;
    listEl.querySelectorAll('[data-sb-folder]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        if (!state.loggedIn) {
          state.loggedIn = true;
          saveState();
        }
        ui.view = 'directory';
        ui.selectedFolderId = a.dataset.sbFolder || null;
        ui.page = 1;
        renderAll();
      });
    });
  }

  function syncSearchScopeRadio() {
    document.querySelectorAll('input[name="searchScope"]').forEach(r => {
      r.checked = r.value === ui.searchScope;
    });
  }

  // =========================================================================
  // 6. MAIN VIEWPORT RENDERERS
  // =========================================================================
  function renderViewport() {
    const vp = document.getElementById('contentViewport');
    if (ui.view === 'search') {
      renderSearchView(vp);
    } else if (ui.view === 'directory') {
      renderDirectoryView(vp);
    } else if (ui.view === 'public') {
      renderPublicFoldersView(vp);
    } else if (ui.view === 'routine') {
      renderDailyRoutineView(vp);
    } else {
      renderPortalHomeView(vp);
    }
  }

  // --- A. PORTAL HOME VIEW (50/50 split with vertical dotted divider) ---
  function renderPortalHomeView(vp) {
    const topicLinks = COMMUNITY.hotTopics[ui.hotTopic] || COMMUNITY.hotTopics.Education;
    const featuredPublic = getAllPublicFolders().slice(0, 6);
    const sp = COMMUNITY.spotlight;

    vp.innerHTML = `
      <table class="portal-home-table" cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <!-- LEFT COLUMN: What's Hot + Hot Topics -->
          <td class="portal-home-col" valign="top">
            <section class="home-module">
              <div class="home-module-hdr-row">
                <h2 class="retro-section-hdr">What's Hot on Backflip</h2>
                <button type="button" class="tour-it-mini" id="tourWhatsHotBtn">Tour It!</button>
              </div>
              <p class="module-subhead">Check out the most popular links of the day.</p>
              <ul class="hot-list">
                ${COMMUNITY.whatsHot.map((item, idx) => `
                  <li>
                    <div class="hot-item-row">
                      <a href="${escHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="hot-link">${escHtml(item.title)}</a>
                      <button type="button" class="mini-flip-btn" data-flip-hot="${idx}" title="Save to My Backflip">+Flip</button>
                    </div>
                    <div class="hot-desc">${escHtml(item.description)} <span class="linknumb">(${item.flips} flips)</span></div>
                  </li>
                `).join('')}
              </ul>
            </section>

            <section class="home-module">
              <div class="home-module-hdr-row">
                <h2 class="retro-section-hdr retro-section-hdr-purple">Hot Topics</h2>
                <button type="button" class="tour-it-mini" id="tourHotTopicBtn">Tour It!</button>
              </div>
              <p class="module-subhead">Here's what people are backflipping about <strong>${escHtml(ui.hotTopic)}</strong>.</p>
              <div class="topic-pills" role="tablist" aria-label="Hot Topics">
                ${Object.keys(COMMUNITY.hotTopics).map(topic => `
                  <button type="button" class="topic-pill ${topic === ui.hotTopic ? 'is-active' : ''}" data-topic="${escHtml(topic)}">${escHtml(topic)}</button>
                `).join('')}
              </div>
              <ul class="hot-list">
                ${topicLinks.map((item, idx) => `
                  <li>
                    <div class="hot-item-row">
                      <a href="${escHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="hot-link">${escHtml(item.title)}</a>
                      <button type="button" class="mini-flip-btn" data-flip-topic="${idx}" title="Save to My Backflip">+Flip</button>
                    </div>
                    <div class="hot-desc">${escHtml(item.description)}</div>
                  </li>
                `).join('')}
              </ul>
            </section>
          </td>

          <!-- 16px VERTICAL DOTTED DIVIDER -->
          <td class="portal-home-divider" width="16">&nbsp;</td>

          <!-- RIGHT COLUMN: Public Folders + Browse Callout + Backflip Spotlight -->
          <td class="portal-home-col" valign="top">
            <section class="home-module">
              <div class="home-module-hdr-row">
                <h2 class="retro-section-hdr retro-section-hdr-purple">Public Folders</h2>
              </div>
              <p class="module-subhead">Here are some public folders we think you'll like.</p>
              <ul class="pub-folder-list">
                ${featuredPublic.map(pf => `
                  <li>
                    <button type="button" class="tour-it-mini" data-tour-pub="${escHtml(pf.id)}">Tour It!</button>
                    <div class="pub-folder-meta">
                      <div>
                        <a href="#pub-${escHtml(pf.id)}" class="pub-folder-link" data-open-pub="${escHtml(pf.id)}">${escHtml(pf.name)}</a>
                        <span class="linknumb">(${pf.links.length})</span>
                      </div>
                      <div class="pub-folder-by">Brought to you by <strong>${escHtml(pf.owner)}</strong></div>
                    </div>
                  </li>
                `).join('')}
              </ul>

              <div class="browse-callout">
                <span class="browse-arrow-icon" aria-hidden="true">&raquo;</span>
                <a href="#browse-public" class="browse-callout-link" id="browseMorePublicLink">
                  Want more? Browse what others have backflipped!
                </a>
              </div>
            </section>

            <section class="home-module">
              <div class="home-module-hdr-row">
                <h2 class="retro-section-hdr">Backflip Spotlight</h2>
              </div>
              <p class="module-subhead">Take a look at what others have backflipped.</p>
              <div class="spotlight-card">
                <!-- 60x70 Retro Illustrated Member Avatar -->
                <svg class="spotlight-avatar" viewBox="0 0 60 70" width="60" height="70" role="img" aria-label="Sarah M. avatar">
                  <rect width="60" height="70" fill="#eeeef1"/>
                  <circle cx="30" cy="24" r="14" fill="#ffcc99" stroke="#660099" stroke-width="1.5"/>
                  <path d="M15 24 C15 10, 45 10, 45 24 C42 18, 36 16, 30 16 C24 16, 18 18, 15 24 Z" fill="#660099"/>
                  <circle cx="25" cy="24" r="1.6" fill="#333333"/>
                  <circle cx="35" cy="24" r="1.6" fill="#333333"/>
                  <path d="M26 30 Q30 33 34 30" fill="none" stroke="#660099" stroke-width="1.5" stroke-linecap="round"/>
                  <path d="M10 68 C10 48, 50 48, 50 68 Z" fill="#ff9900" stroke="#660099" stroke-width="1.5"/>
                  <rect x="22" y="54" width="16" height="10" rx="1" fill="#ffffff" stroke="#660099" stroke-width="1"/>
                </svg>
                <div>
                  <div class="spotlight-name">${escHtml(sp.displayName)} &middot; <span class="location">${escHtml(sp.location)}</span></div>
                  <p class="spotlight-bio">${escHtml(sp.bio)}</p>
                  <a href="#spotlight" class="spotlight-cta" id="spotlightOpenLink">
                    Check out what she backflips <span class="yellow-arrow">&raquo;</span>
                  </a>
                </div>
              </div>
            </section>
          </td>
        </tr>
      </table>
    `;

    // Bind Portal Home events
    document.getElementById('tourWhatsHotBtn').addEventListener('click', () => {
      openTourModal("What's Hot on Backflip", COMMUNITY.whatsHot);
    });
    document.getElementById('tourHotTopicBtn').addEventListener('click', () => {
      openTourModal(`Hot Topics: ${ui.hotTopic}`, topicLinks);
    });
    vp.querySelectorAll('[data-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.hotTopic = btn.dataset.topic;
        renderViewport();
      });
    });
    vp.querySelectorAll('[data-flip-hot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = COMMUNITY.whatsHot[Number(btn.dataset.flipHot)];
        if (item) openBackflipItModal(item);
      });
    });
    vp.querySelectorAll('[data-flip-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = topicLinks[Number(btn.dataset.flipTopic)];
        if (item) openBackflipItModal(item);
      });
    });
    vp.querySelectorAll('[data-tour-pub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pf = getAllPublicFolders().find(x => x.id === btn.dataset.tourPub);
        if (pf) openTourModal(`${pf.name} (by ${pf.owner})`, pf.links);
      });
    });
    vp.querySelectorAll('[data-open-pub]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        ui.view = 'public';
        ui.selectedPublicId = a.dataset.openPub;
        renderAll();
      });
    });
    document.getElementById('browseMorePublicLink').addEventListener('click', e => {
      e.preventDefault();
      ui.view = 'public';
      ui.selectedPublicId = null;
      renderAll();
    });
    document.getElementById('spotlightOpenLink').addEventListener('click', e => {
      e.preventDefault();
      ui.view = 'public';
      ui.selectedPublicId = sp.folderId;
      renderAll();
    });
  }

  // --- B. MY BACKFLIP LOGGED-IN DIRECTORY VIEW (table.directory) ---
  function renderDirectoryView(vp) {
    const activeFolder = ui.selectedFolderId && ui.selectedFolderId !== '__ALL__'
      ? getFolderById(ui.selectedFolderId)
      : null;

    // Build orange .breadcrumb
    let breadcrumbHtml = `<a href="#root" data-crumb="">My Backflip</a>`;
    if (ui.selectedFolderId === '__ALL__') {
      breadcrumbHtml += ` &raquo; <span>All Bookmarks (${state.bookmarks.length})</span>`;
    } else if (activeFolder) {
      const chain = [];
      let cur = activeFolder;
      while (cur) {
        chain.unshift(cur);
        cur = cur.parentId ? getFolderById(cur.parentId) : null;
      }
      chain.forEach((f, i) => {
        if (i < chain.length - 1) {
          breadcrumbHtml += ` &raquo; <a href="#f-${escHtml(f.id)}" data-crumb="${escHtml(f.id)}">${escHtml(f.name)}</a>`;
        } else {
          breadcrumbHtml += ` &raquo; <span>${escHtml(f.name)}</span>`;
        }
      });
    } else {
      breadcrumbHtml += ` &raquo; <span>Personal Directory</span>`;
    }

    // Determine bookmarks to display
    let listBookmarks = [];
    if (ui.selectedFolderId === '__ALL__') {
      listBookmarks = [...state.bookmarks];
    } else if (activeFolder) {
      const ids = getDescendantFolderIds(activeFolder.id);
      listBookmarks = state.bookmarks.filter(b => ids.includes(b.folderId));
    }

    // Sort bookmarks
    listBookmarks.sort((a, b) => {
      if (ui.sortBy === 'title') return a.title.localeCompare(b.title);
      if (ui.sortBy === 'url') return a.url.localeCompare(b.url);
      if (ui.sortBy === 'flipCount') return (b.flipCount || 0) - (a.flipCount || 0);
      return new Date(b.savedAt) - new Date(a.savedAt);
    });

    // Pagination
    const totalPages = Math.max(1, Math.ceil(listBookmarks.length / PAGE_SIZE));
    if (ui.page > totalPages) ui.page = totalPages;
    const pageSlice = listBookmarks.slice((ui.page - 1) * PAGE_SIZE, ui.page * PAGE_SIZE);

    // Build authentic 2-column Folder Directory Tree when at root or viewing a parent folder
    const foldersToShow = activeFolder ? getChildFolders(activeFolder.id) : (ui.selectedFolderId === null ? getChildFolders(null) : []);
    let folderTableHtml = '';

    if (foldersToShow.length > 0) {
      const rows = [];
      for (let i = 0; i < foldersToShow.length; i += 2) {
        const left = foldersToShow[i];
        const right = foldersToShow[i + 1];
        rows.push(`
          <tr class="folder-grid-row">
            <td>${renderFolderCell(left)}</td>
            <td>${right ? renderFolderCell(right) : ''}</td>
          </tr>
        `);
      }
      folderTableHtml = `
        <table class="directory" cellpadding="0" cellspacing="0" border="0" width="100%">
          ${rows.join('')}
        </table>
      `;
    }

    // Build bookmark list table
    let bookmarkTableHtml = '';
    if (ui.selectedFolderId !== null) {
      if (pageSlice.length === 0) {
        bookmarkTableHtml = `
          <div class="empty-state-box" style="margin-top: 10px;">
            No bookmarks in this folder yet.
            <button type="button" class="toolbar-btn toolbar-btn-primary" id="emptyAddBmBtn" style="margin-left: 8px;">+ Add Bookmark</button>
          </div>
        `;
      } else {
        bookmarkTableHtml = `
          <table class="directory" cellpadding="0" cellspacing="0" border="0" width="100%">
            ${pageSlice.map(bm => renderBookmarkRow(bm, null)).join('')}
          </table>
        `;
      }
    } else {
      // At root directory, also show "Recently Backflipped" 5 links below the folder tree
      const recent = [...state.bookmarks]
        .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt))
        .slice(0, 6);
      bookmarkTableHtml = `
        <div style="margin-top: 14px; border-top: 1px solid #d8d8e6; padding-top: 8px;">
          <div class="dir-header-bar" style="border-bottom-width: 1px;">
            <span class="head">Recently Backflipped</span>
            <a href="#all-bm" id="viewAllBookmarksLink" class="bold">View All ${state.bookmarks.length} Bookmarks &raquo;</a>
          </div>
          <table class="directory" cellpadding="0" cellspacing="0" border="0" width="100%">
            ${recent.map(bm => renderBookmarkRow(bm, null)).join('')}
          </table>
        </div>
      `;
    }

    // Pagination bar
    let paginationHtml = '';
    if (ui.selectedFolderId !== null && totalPages > 1) {
      const links = [];
      for (let p = 1; p <= totalPages; p++) {
        if (p === ui.page) {
          links.push(`<span>[${p}]</span>`);
        } else {
          links.push(`<a href="#page-${p}" data-page="${p}">${p}</a>`);
        }
      }
      paginationHtml = `<div class="pagination" style="margin-top: 10px; text-align: right;">Pages: ${links.join(' ')}</div>`;
    }

    vp.innerHTML = `
      <!-- Authentic .addtoolbar -->
      <div class="addtoolbar">
        <div class="addtoolbar-actions">
          <button type="button" class="toolbar-btn toolbar-btn-primary" id="dirAddBookmarkBtn">+ Add Bookmark</button>
          <button type="button" class="toolbar-btn" id="dirNewFolderBtn">+ New Folder</button>
          <button type="button" class="toolbar-btn" id="dirFlipSimBtn">Backflip It! Popup</button>
          ${activeFolder ? `
            <button type="button" class="toolbar-btn" id="dirTourFolderBtn">Tour This Folder</button>
            <button type="button" class="toolbar-btn" id="dirEditFolderBtn">Edit Folder</button>
            <button type="button" class="toolbar-btn" id="dirDeleteFolderBtn">Delete Folder</button>
          ` : ''}
        </div>
        <div class="addtoolbar-actions">
          <button type="button" class="toolbar-btn" id="dirViewTreeBtn">Folder Tree</button>
          <button type="button" class="toolbar-btn" id="dirViewAllBtn">All Bookmarks (${state.bookmarks.length})</button>
        </div>
      </div>

      <!-- Breadcrumb + Sort Bar -->
      <div class="dir-header-bar">
        <div class="breadcrumb">
          ${breadcrumbHtml}
          ${activeFolder ? `<span class="vis-badge ${activeFolder.visibility === 'public' ? 'vis-public' : 'vis-private'}">${activeFolder.visibility === 'public' ? 'PUBLIC' : 'PRIVATE'}</span>` : ''}
        </div>
        ${ui.selectedFolderId !== null ? `
          <div class="sort">
            Sort by:
            <button type="button" data-sort="savedAt" class="${ui.sortBy === 'savedAt' ? 'is-active' : ''}">Newest</button> |
            <button type="button" data-sort="title" class="${ui.sortBy === 'title' ? 'is-active' : ''}">Title</button> |
            <button type="button" data-sort="flipCount" class="${ui.sortBy === 'flipCount' ? 'is-active' : ''}">Most Flipped</button> |
            <button type="button" data-sort="url" class="${ui.sortBy === 'url' ? 'is-active' : ''}">URL</button>
          </div>
        ` : `<div class="subtext">Click any folder to browse or manage its bookmarks.</div>`}
      </div>

      ${activeFolder && activeFolder.description ? `<p class="subtext" style="margin: 0 0 8px 0;">${escHtml(activeFolder.description)}</p>` : ''}

      ${folderTableHtml}
      ${bookmarkTableHtml}
      ${paginationHtml}
    `;

    // Bind Directory events
    document.getElementById('dirAddBookmarkBtn').addEventListener('click', () => {
      openBookmarkModal(null, activeFolder ? activeFolder.id : null);
    });
    document.getElementById('dirNewFolderBtn').addEventListener('click', () => {
      openFolderModal(null, activeFolder ? activeFolder.id : null);
    });
    document.getElementById('dirFlipSimBtn').addEventListener('click', () => openBackflipItModal());
    document.getElementById('dirViewTreeBtn').addEventListener('click', () => {
      ui.selectedFolderId = null;
      ui.page = 1;
      renderAll();
    });
    document.getElementById('dirViewAllBtn').addEventListener('click', () => {
      ui.selectedFolderId = '__ALL__';
      ui.page = 1;
      renderAll();
    });

    const viewAllLink = document.getElementById('viewAllBookmarksLink');
    if (viewAllLink) {
      viewAllLink.addEventListener('click', e => {
        e.preventDefault();
        ui.selectedFolderId = '__ALL__';
        ui.page = 1;
        renderAll();
      });
    }

    const emptyAdd = document.getElementById('emptyAddBmBtn');
    if (emptyAdd) {
      emptyAdd.addEventListener('click', () => openBookmarkModal(null, activeFolder ? activeFolder.id : null));
    }

    if (activeFolder) {
      document.getElementById('dirTourFolderBtn').addEventListener('click', () => {
        if (listBookmarks.length === 0) {
          showStatus('Add at least one bookmark to tour this folder.');
          return;
        }
        openTourModal(activeFolder.name, listBookmarks);
      });
      document.getElementById('dirEditFolderBtn').addEventListener('click', () => openFolderModal(activeFolder));
      document.getElementById('dirDeleteFolderBtn').addEventListener('click', () => deleteFolder(activeFolder.id));
    }

    vp.querySelectorAll('[data-crumb]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        ui.selectedFolderId = a.dataset.crumb || null;
        ui.page = 1;
        renderAll();
      });
    });

    vp.querySelectorAll('[data-open-folder]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        ui.selectedFolderId = a.dataset.openFolder;
        ui.page = 1;
        renderAll();
      });
    });

    vp.querySelectorAll('[data-edit-folder]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = getFolderById(btn.dataset.editFolder);
        if (f) openFolderModal(f);
      });
    });

    vp.querySelectorAll('[data-del-folder]').forEach(btn => {
      btn.addEventListener('click', () => deleteFolder(btn.dataset.delFolder));
    });

    vp.querySelectorAll('[data-toggle-vis]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = getFolderById(btn.dataset.toggleVis);
        if (!f) return;
        f.visibility = f.visibility === 'public' ? 'private' : 'public';
        saveState();
        renderAll();
        showStatus(`Folder "${f.name}" is now ${f.visibility.toUpperCase()}.`);
      });
    });

    vp.querySelectorAll('[data-sort]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.sortBy = btn.dataset.sort;
        ui.page = 1;
        renderViewport();
      });
    });

    vp.querySelectorAll('[data-page]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        ui.page = Number(a.dataset.page);
        renderViewport();
      });
    });

    bindBookmarkRowActions(vp);
  }

  function renderFolderCell(folder) {
    const count = countBookmarksInFolder(folder.id, true);
    const subs = getChildFolders(folder.id);
    return `
      <div class="folderhead">
        &#128193; <a href="#f-${escHtml(folder.id)}" data-open-folder="${escHtml(folder.id)}">${escHtml(folder.name)}</a>
        <span class="linknumb">(${count})</span>
        <span class="vis-badge ${folder.visibility === 'public' ? 'vis-public' : 'vis-private'}">${folder.visibility === 'public' ? 'Public' : 'Private'}</span>
        <span class="folder-inline-actions">
          <button type="button" class="inline-action-btn" data-toggle-vis="${escHtml(folder.id)}" title="Toggle Public / Private">${folder.visibility === 'public' ? 'Make Private' : 'Make Public'}</button>
          <button type="button" class="inline-action-btn" data-edit-folder="${escHtml(folder.id)}">Rename</button>
          <button type="button" class="inline-action-btn inline-action-danger" data-del-folder="${escHtml(folder.id)}">Del</button>
        </span>
      </div>
      ${folder.description ? `<div class="location" style="margin-top: 2px;">${escHtml(folder.description)}</div>` : ''}
      ${subs.length ? `
        <div class="subfolder">
          ${subs.map(sf => `
            <div class="subfolderhead">
              &#8627; <a href="#f-${escHtml(sf.id)}" data-open-folder="${escHtml(sf.id)}">${escHtml(sf.name)}</a>
              <span class="linknumb">(${countBookmarksInFolder(sf.id, true)})</span>
              <span class="folder-inline-actions">
                <button type="button" class="inline-action-btn" data-edit-folder="${escHtml(sf.id)}">Edit</button>
              </span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  function renderBookmarkRow(bm, query, matchedInCachedText = false) {
    const titleHtml = query ? highlightTerms(bm.title, query) : escHtml(bm.title);
    const descHtml = query ? highlightTerms(bm.description, query) : escHtml(bm.description);
    const urlHtml = query ? highlightTerms(bm.url, query) : escHtml(bm.url);
    const pathStr = getFolderPathString(bm.folderId);
    const snippet = query && matchedInCachedText ? extractSnippet(bm.indexedText, query) : '';

    return `
      <tr class="bm-row">
        <td>
          <div class="bm-title-line">
            <div>
              ${bm.inDailyRoutine ? '<span class="routine-star" title="In My Daily Routine">&#9733;</span> ' : ''}
              <a href="${escHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="bm-title-link">${titleHtml}</a>
              <span class="linknumb">(${bm.flipCount || 1} flips)</span>
            </div>
            <div class="folder-inline-actions">
              <button type="button" class="inline-action-btn" data-toggle-routine="${escHtml(bm.id)}">${bm.inDailyRoutine ? '★ Routine' : '☆ Add Routine'}</button>
              <button type="button" class="inline-action-btn" data-edit-bm="${escHtml(bm.id)}">Edit</button>
              <button type="button" class="inline-action-btn inline-action-danger" data-del-bm="${escHtml(bm.id)}">Delete</button>
            </div>
          </div>
          ${bm.description ? `<div class="bm-desc">${descHtml}</div>` : ''}
          <div class="url">${urlHtml}</div>
          ${snippet ? `
            <div class="cached-match-box">
              <span class="cached-match-label">Matched in cached page text:</span> ${snippet}
            </div>
          ` : ''}
          <div class="bm-meta-row">
            <span class="location">${escHtml(pathStr)}</span>
            <span class="date">Saved ${formatDate(bm.savedAt)}</span>
            ${(bm.tags || []).map(t => `<button type="button" class="bm-tag" data-search-tag="${escHtml(t)}">#${escHtml(t)}</button>`).join('')}
          </div>
        </td>
      </tr>
    `;
  }

  function bindBookmarkRowActions(container) {
    container.querySelectorAll('[data-edit-bm]').forEach(btn => {
      btn.addEventListener('click', () => {
        const bm = state.bookmarks.find(b => b.id === btn.dataset.editBm);
        if (bm) openBookmarkModal(bm);
      });
    });

    container.querySelectorAll('[data-del-bm]').forEach(btn => {
      btn.addEventListener('click', () => {
        const bm = state.bookmarks.find(b => b.id === btn.dataset.delBm);
        if (!bm) return;
        if (!confirm(`Delete bookmark "${bm.title}"?`)) return;
        state.bookmarks = state.bookmarks.filter(b => b.id !== bm.id);
        saveState();
        renderAll();
        showStatus(`Deleted "${bm.title}".`);
      });
    });

    container.querySelectorAll('[data-toggle-routine]').forEach(btn => {
      btn.addEventListener('click', () => {
        const bm = state.bookmarks.find(b => b.id === btn.dataset.toggleRoutine);
        if (!bm) return;
        bm.inDailyRoutine = !bm.inDailyRoutine;
        saveState();
        renderAll();
        showStatus(bm.inDailyRoutine
          ? `Added "${bm.title}" to My Daily Routine.`
          : `Removed "${bm.title}" from My Daily Routine.`);
      });
    });

    container.querySelectorAll('[data-search-tag]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.searchTag;
        document.getElementById('searchInput').value = tag;
        ui.searchQuery = tag;
        ui.searchScope = 'mybackflip';
        syncSearchScopeRadio();
        ui.view = 'search';
        document.getElementById('searchClearBtn').hidden = false;
        renderAll();
      });
    });
  }

  // --- C. PUBLIC FOLDERS DIRECTORY / SINGLE PUBLIC FOLDER VIEW ---
  function renderPublicFoldersView(vp) {
    const allPub = getAllPublicFolders();
    const activePub = ui.selectedPublicId ? allPub.find(p => p.id === ui.selectedPublicId) : null;

    if (activePub) {
      vp.innerHTML = `
        <div class="dir-header-bar">
          <div class="breadcrumb">
            <a href="#pub-all" id="backToPublicIndex">Public Folders</a> &raquo;
            <span>${escHtml(activePub.name)}</span>
          </div>
          <div>
            <button type="button" class="tour-it-mini" id="tourActivePubBtn">Tour It!</button>
          </div>
        </div>
        <p class="subtext" style="margin: 0 0 10px 0;">
          Brought to you by <strong>${escHtml(activePub.owner)}</strong> &mdash; ${escHtml(activePub.description)}
        </p>
        <table class="directory" cellpadding="0" cellspacing="0" border="0" width="100%">
          ${activePub.links.map((item, idx) => `
            <tr class="bm-row">
              <td>
                <div class="bm-title-line">
                  <a href="${escHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="bm-title-link">${escHtml(item.title)}</a>
                  <button type="button" class="mini-flip-btn" data-flip-pub-item="${idx}">+ Flip to My Backflip</button>
                </div>
                <div class="bm-desc">${escHtml(item.description)}</div>
                <div class="url">${escHtml(item.url)}</div>
              </td>
            </tr>
          `).join('')}
        </table>
      `;

      document.getElementById('backToPublicIndex').addEventListener('click', e => {
        e.preventDefault();
        ui.selectedPublicId = null;
        renderViewport();
      });
      document.getElementById('tourActivePubBtn').addEventListener('click', () => {
        openTourModal(`${activePub.name} (by ${activePub.owner})`, activePub.links);
      });
      vp.querySelectorAll('[data-flip-pub-item]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = activePub.links[Number(btn.dataset.flipPubItem)];
          if (item) openBackflipItModal(item);
        });
      });
      return;
    }

    // Index of all Public Folders
    vp.innerHTML = `
      <div class="dir-header-bar">
        <div class="breadcrumb">Public Folders Directory (${allPub.length} Shared Folders)</div>
        <div class="subtext">Browse human-curated folders shared by Backflip members.</div>
      </div>
      <table class="directory" cellpadding="0" cellspacing="0" border="0" width="100%">
        ${allPub.map(pf => `
          <tr class="bm-row">
            <td>
              <div class="bm-title-line">
                <div>
                  <button type="button" class="tour-it-mini" data-tour-pub="${escHtml(pf.id)}" style="margin-right: 6px;">Tour It!</button>
                  <a href="#pub-${escHtml(pf.id)}" class="folderhead" data-open-pub="${escHtml(pf.id)}">${escHtml(pf.name)}</a>
                  <span class="linknumb">(${pf.links.length} links)</span>
                  ${pf.isOwn ? '<span class="vis-badge vis-public">YOUR FOLDER</span>' : ''}
                </div>
                <span class="location">Brought to you by <strong>${escHtml(pf.owner)}</strong></span>
              </div>
              <div class="bm-desc" style="margin-top: 3px;">${escHtml(pf.description)}</div>
            </td>
          </tr>
        `).join('')}
      </table>
    `;

    vp.querySelectorAll('[data-open-pub]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        ui.selectedPublicId = a.dataset.openPub;
        renderViewport();
      });
    });
    vp.querySelectorAll('[data-tour-pub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pf = allPub.find(x => x.id === btn.dataset.tourPub);
        if (pf) openTourModal(`${pf.name} (by ${pf.owner})`, pf.links);
      });
    });
  }

  // --- D. MY DAILY ROUTINE LAUNCHER VIEW ---
  function renderDailyRoutineView(vp) {
    const routineBms = state.bookmarks.filter(b => b.inDailyRoutine);

    vp.innerHTML = `
      <div class="addtoolbar">
        <div class="addtoolbar-actions">
          <button type="button" class="retro-pill-btn retro-pill-xs" id="launchRoutineTourBtn">&#9749; Launch Routine Tour &raquo;</button>
          <button type="button" class="toolbar-btn" id="openSelectedRoutineBtn">Open Selected in New Tabs</button>
        </div>
        <div class="subtext">The easiest way to visit the sites you use everyday.</div>
      </div>

      <div class="dir-header-bar">
        <div class="breadcrumb">My Backflip &raquo; My Daily Routine (${routineBms.length} Everyday Sites)</div>
        <a href="#manage-all" id="routineAddMoreLink" class="bold">+ Pick more from All Bookmarks</a>
      </div>

      ${routineBms.length === 0 ? `
        <div class="empty-state-box">
          No sites in your Daily Routine yet. Click <strong>☆ Add Routine</strong> on any bookmark in My Backflip!
        </div>
      ` : `
        <table class="directory" cellpadding="0" cellspacing="0" border="0" width="100%">
          ${routineBms.map(bm => `
            <tr class="bm-row">
              <td width="24" valign="top" style="padding-top: 7px;">
                <input type="checkbox" class="routine-launch-check" value="${escHtml(bm.url)}" checked aria-label="Select ${escHtml(bm.title)}">
              </td>
              <td>
                <div class="bm-title-line">
                  <a href="${escHtml(bm.url)}" target="_blank" rel="noopener noreferrer" class="bm-title-link">${escHtml(bm.title)}</a>
                  <button type="button" class="inline-action-btn" data-toggle-routine="${escHtml(bm.id)}">Remove from Routine</button>
                </div>
                <div class="bm-desc">${escHtml(bm.description)}</div>
                <div class="url">${escHtml(bm.url)}</div>
              </td>
            </tr>
          `).join('')}
        </table>
      `}
    `;

    document.getElementById('launchRoutineTourBtn').addEventListener('click', () => {
      if (!routineBms.length) {
        showStatus('Add at least one bookmark to My Daily Routine first.');
        return;
      }
      openTourModal('My Daily Routine', routineBms);
    });

    document.getElementById('openSelectedRoutineBtn').addEventListener('click', () => {
      const checked = Array.from(vp.querySelectorAll('.routine-launch-check:checked')).map(c => c.value);
      if (!checked.length) {
        showStatus('Select at least one site to open.');
        return;
      }
      checked.forEach(url => window.open(url, '_blank', 'noopener,noreferrer'));
      showStatus(`Launched ${checked.length} Daily Routine site(s).`);
    });

    document.getElementById('routineAddMoreLink').addEventListener('click', e => {
      e.preventDefault();
      if (!state.loggedIn) {
        state.loggedIn = true;
        saveState();
      }
      ui.view = 'directory';
      ui.selectedFolderId = '__ALL__';
      renderAll();
    });

    bindBookmarkRowActions(vp);
  }

  // --- E. SEARCH RESULTS VIEW (My Backflip / Public Folders / The Web) ---
  function renderSearchView(vp) {
    const q = ui.searchQuery.trim();
    const myHits = searchPersonalBookmarks(q);
    const pubHits = searchPublicLinks(q);

    let bodyHtml = '';
    if (!q) {
      bodyHtml = `<div class="empty-state-box">Type a keyword in the Search bar above to search titles, URLs, notes, folders, and cached page text!</div>`;
    } else if (ui.searchScope === 'mybackflip') {
      if (!myHits.length) {
        bodyHtml = `<div class="empty-state-box">No matches for <strong>&ldquo;${escHtml(q)}&rdquo;</strong> in My Backflip. Try switching to <strong>Public Folders</strong> or <strong>The Web</strong>.</div>`;
      } else {
        bodyHtml = `
          <table class="directory" cellpadding="0" cellspacing="0" border="0" width="100%">
            ${myHits.map(hit => renderBookmarkRow(hit.bm, q, hit.matchedInCachedText)).join('')}
          </table>
        `;
      }
    } else if (ui.searchScope === 'public') {
      if (!pubHits.length) {
        bodyHtml = `<div class="empty-state-box">No matches for <strong>&ldquo;${escHtml(q)}&rdquo;</strong> in Public Folders.</div>`;
      } else {
        bodyHtml = `
          <table class="directory" cellpadding="0" cellspacing="0" border="0" width="100%">
            ${pubHits.map((hit, idx) => {
              const snippet = hit.matchedInCachedText ? extractSnippet(hit.link.indexedText, q) : '';
              return `
                <tr class="bm-row">
                  <td>
                    <div class="bm-title-line">
                      <a href="${escHtml(hit.link.url)}" target="_blank" rel="noopener noreferrer" class="bm-title-link">${highlightTerms(hit.link.title, q)}</a>
                      <button type="button" class="mini-flip-btn" data-flip-search-pub="${idx}">+ Flip to My Backflip</button>
                    </div>
                    <div class="bm-desc">${highlightTerms(hit.link.description, q)}</div>
                    <div class="url">${highlightTerms(hit.link.url, q)}</div>
                    ${snippet ? `
                      <div class="cached-match-box">
                        <span class="cached-match-label">Matched in cached page text:</span> ${snippet}
                      </div>
                    ` : ''}
                    <div class="location">Public Folder: <strong>${escHtml(hit.folder.name)}</strong> &middot; Brought to you by ${escHtml(hit.folder.owner)}</div>
                  </td>
                </tr>
              `;
            }).join('')}
          </table>
        `;
      }
    } else {
      // 'web' scope (classic Yahoo! Search handoff + local matches)
      const encQ = encodeURIComponent(q);
      bodyHtml = `
        <div class="spotlight-card" style="margin-bottom: 12px;">
          <div>
            <div class="searchhead">Search The Web for &ldquo;${escHtml(q)}&rdquo;</div>
            <p class="subtext" style="margin: 4px 0 8px;">In 1999–2000, Backflip partnered with <strong>Yahoo! Search</strong> for wider Web queries. Open your query on:</p>
            <div class="ie-btn-row">
              <a href="https://search.yahoo.com/search?p=${encQ}" target="_blank" rel="noopener noreferrer" class="retro-pill-btn retro-pill-xs">Search Yahoo! &nearr;</a>
              <a href="https://duckduckgo.com/?q=${encQ}" target="_blank" rel="noopener noreferrer" class="retro-btn-secondary">DuckDuckGo &nearr;</a>
              <a href="https://web.archive.org/web/*/${encQ}" target="_blank" rel="noopener noreferrer" class="retro-btn-secondary">Wayback Machine &nearr;</a>
            </div>
          </div>
        </div>
        ${myHits.length ? `
          <div class="head" style="margin-bottom: 6px;">Also matched ${myHits.length} bookmark(s) in My Backflip:</div>
          <table class="directory" cellpadding="0" cellspacing="0" border="0" width="100%">
            ${myHits.slice(0, 5).map(hit => renderBookmarkRow(hit.bm, q, hit.matchedInCachedText)).join('')}
          </table>
        ` : ''}
      `;
    }

    vp.innerHTML = `
      <div class="dir-header-bar">
        <div class="breadcrumb">Search Results for &ldquo;${escHtml(q)}&rdquo;</div>
        <button type="button" class="inline-action-btn" id="exitSearchBtn">&laquo; Back to ${state.loggedIn ? 'My Backflip' : 'Portal Home'}</button>
      </div>
      <div class="search-scope-tabs">
        <button type="button" class="scope-tab-btn ${ui.searchScope === 'mybackflip' ? 'is-active' : ''}" data-result-scope="mybackflip">My Backflip (${myHits.length})</button>
        <button type="button" class="scope-tab-btn ${ui.searchScope === 'public' ? 'is-active' : ''}" data-result-scope="public">Public Folders (${pubHits.length})</button>
        <button type="button" class="scope-tab-btn ${ui.searchScope === 'web' ? 'is-active' : ''}" data-result-scope="web">The Web (Yahoo!)</button>
      </div>
      ${bodyHtml}
    `;

    document.getElementById('exitSearchBtn').addEventListener('click', () => clearSearch());
    vp.querySelectorAll('[data-result-scope]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.searchScope = btn.dataset.resultScope;
        syncSearchScopeRadio();
        renderViewport();
      });
    });
    vp.querySelectorAll('[data-flip-search-pub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const hit = pubHits[Number(btn.dataset.flipSearchPub)];
        if (hit) openBackflipItModal(hit.link);
      });
    });

    bindBookmarkRowActions(vp);
  }

  function renderAll() {
    renderMemberBox();
    renderTabsAndSidebar();
    renderViewport();
  }

  function navigateTo(view) {
    if (view === 'directory' && !state.loggedIn) {
      state.loggedIn = true;
      ui.searchScope = 'mybackflip';
      syncSearchScopeRadio();
      saveState();
    }
    ui.view = view;
    if (view !== 'search') {
      ui.searchQuery = '';
      document.getElementById('searchInput').value = '';
      document.getElementById('searchClearBtn').hidden = true;
    }
    renderAll();
  }

  function clearSearch() {
    ui.searchQuery = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('searchClearBtn').hidden = true;
    ui.view = state.loggedIn ? 'directory' : 'home';
    renderAll();
  }

  // =========================================================================
  // 7. MODALS: BACKFLIP IT!, TOUR IT!, BOOKMARK CRUD, FOLDER CRUD, IMPORT/EXPORT
  // =========================================================================
  function showModal(id) {
    const el = document.getElementById(id);
    el.hidden = false;
    el.setAttribute('aria-hidden', 'false');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    el.hidden = true;
    el.setAttribute('aria-hidden', 'true');
  }

  function populateFolderSelect(selectEl, selectedId, includeRootOption = false, excludeIds = []) {
    let html = includeRootOption ? '<option value="">-- Top-Level Folder --</option>' : '';
    const topFolders = getChildFolders(null);
    for (const f of topFolders) {
      if (excludeIds.includes(f.id)) continue;
      html += `<option value="${escHtml(f.id)}" ${f.id === selectedId ? 'selected' : ''}>${escHtml(f.name)}</option>`;
      for (const sf of getChildFolders(f.id)) {
        if (excludeIds.includes(sf.id)) continue;
        html += `<option value="${escHtml(sf.id)}" ${sf.id === selectedId ? 'selected' : ''}>&nbsp;&nbsp;&rdsh; ${escHtml(sf.name)}</option>`;
      }
    }
    selectEl.innerHTML = html;
  }

  // --- Backflip It! Retro Popup Simulator ---
  function openBackflipItModal(prefillItem = null) {
    const sel = document.getElementById('flipSampleSelect');
    const folderSel = document.getElementById('flipFolder');
    populateFolderSelect(folderSel, prefillItem && prefillItem.folderId ? prefillItem.folderId : (ui.selectedFolderId && ui.selectedFolderId !== '__ALL__' ? ui.selectedFolderId : state.folders[0]?.id));

    if (prefillItem) {
      sel.value = 'custom';
      document.getElementById('flipTitle').value = prefillItem.title || '';
      document.getElementById('flipUrl').value = prefillItem.url || '';
      document.getElementById('flipDesc').value = prefillItem.description || '';
      document.getElementById('flipTags').value = Array.isArray(prefillItem.tags) ? prefillItem.tags.join(', ') : (prefillItem.tags || '');
      document.getElementById('flipIndexed').value = prefillItem.indexedText || '';
      document.getElementById('flipRoutine').checked = false;
    } else {
      sel.value = '0';
      applySampleFlipPage(0);
    }

    // Build real draggable bookmarklet href pointing to current page
    const baseUrl = window.location.href.split('?')[0].split('#')[0];
    const bmCode = `javascript:(function(){var u=encodeURIComponent(location.href),t=encodeURIComponent(document.title),s=encodeURIComponent((window.getSelection?window.getSelection().toString():''));window.open('${baseUrl}?action=flip&url='+u+'&title='+t+'&selection='+s,'backflip','width=560,height=540,scrollbars=yes');})();`;
    document.getElementById('realBookmarkletLink').setAttribute('href', bmCode);

    showModal('backflipItModal');
  }

  function applySampleFlipPage(idx) {
    const sample = COMMUNITY.sampleFlipPages[idx];
    if (!sample) return;
    document.getElementById('flipTitle').value = sample.title;
    document.getElementById('flipUrl').value = sample.url;
    document.getElementById('flipDesc').value = sample.description;
    document.getElementById('flipTags').value = sample.tags;
    document.getElementById('flipIndexed').value = sample.indexedText;
    const folderSel = document.getElementById('flipFolder');
    if (getFolderById(sample.folderId)) {
      folderSel.value = sample.folderId;
    }
    document.getElementById('flipRoutine').checked = false;
  }

  // --- Tour It! Preview Modal ---
  function openTourModal(title, items) {
    if (!items || !items.length) return;
    ui.tour = { title, items, index: 0 };
    document.getElementById('tourModalTitle').textContent = `Backflip Tour It! — ${title}`;
    renderTourSlide();
    showModal('tourModal');
  }

  function renderTourSlide() {
    const { items, index } = ui.tour;
    const item = items[index];
    document.getElementById('tourCounter').textContent = `Site ${index + 1} of ${items.length}`;
    document.getElementById('tourPrevBtn').disabled = index === 0;
    document.getElementById('tourNextBtn').disabled = index >= items.length - 1;
    document.getElementById('tourOpenExternal').setAttribute('href', item.url);

    document.getElementById('tourPreviewBody').innerHTML = `
      <div class="tour-browser-frame">
        <div class="tour-url-bar">${escHtml(item.url)}</div>
        <h3 class="tour-site-title">${escHtml(item.title)}</h3>
        <p class="tour-site-desc">${escHtml(item.description || 'Curated link on Backflip.')}</p>
        <div class="tour-cached-text">
          <div class="bold" style="color: var(--bf-purple); margin-bottom: 4px;">Backflip Cached Full-Text Preview:</div>
          ${escHtml(item.indexedText || item.description || 'Full-text preview ready when indexed by Backflip.')}
        </div>
      </div>
    `;
  }

  // --- Add / Edit Bookmark Modal ---
  function openBookmarkModal(bm = null, defaultFolderId = null) {
    document.getElementById('bookmarkModalTitle').textContent = bm ? 'Edit Bookmark' : 'Add New Bookmark';
    document.getElementById('bmId').value = bm ? bm.id : '';
    document.getElementById('bmTitle').value = bm ? bm.title : '';
    document.getElementById('bmUrl').value = bm ? bm.url : '';
    document.getElementById('bmDesc').value = bm ? (bm.description || '') : '';
    document.getElementById('bmTags').value = bm ? (bm.tags || []).join(', ') : '';
    document.getElementById('bmIndexed').value = bm ? (bm.indexedText || '') : '';
    document.getElementById('bmRoutine').checked = bm ? !!bm.inDailyRoutine : false;
    populateFolderSelect(document.getElementById('bmFolder'), bm ? bm.folderId : (defaultFolderId || state.folders[0]?.id));
    showModal('bookmarkModal');
  }

  // --- Create / Edit Folder Modal ---
  function openFolderModal(folder = null, defaultParentId = null) {
    document.getElementById('folderModalTitle').textContent = folder ? `Edit Folder: ${folder.name}` : 'Create New Folder';
    document.getElementById('fldId').value = folder ? folder.id : '';
    document.getElementById('fldName').value = folder ? folder.name : '';
    document.getElementById('fldDesc').value = folder ? (folder.description || '') : '';
    const vis = folder ? folder.visibility : 'private';
    document.querySelectorAll('input[name="fldVisibility"]').forEach(r => {
      r.checked = r.value === vis;
    });
    const exclude = folder ? getDescendantFolderIds(folder.id) : [];
    populateFolderSelect(document.getElementById('fldParent'), folder ? (folder.parentId || '') : (defaultParentId || ''), true, exclude);
    showModal('folderModal');
  }

  function deleteFolder(folderId) {
    const f = getFolderById(folderId);
    if (!f) return;
    const descIds = getDescendantFolderIds(folderId);
    const affectedBms = state.bookmarks.filter(b => descIds.includes(b.folderId));
    const msg = affectedBms.length
      ? `Delete folder "${f.name}"? Its ${affectedBms.length} bookmark(s) will be moved to another folder (or removed if no folders remain).`
      : `Delete empty folder "${f.name}"?`;
    if (!confirm(msg)) return;

    state.folders = state.folders.filter(x => !descIds.includes(x.id));
    const fallbackFolder = (f.parentId && getFolderById(f.parentId)) || state.folders[0] || null;
    if (fallbackFolder) {
      state.bookmarks.forEach(b => {
        if (descIds.includes(b.folderId)) b.folderId = fallbackFolder.id;
      });
    } else {
      state.bookmarks = state.bookmarks.filter(b => !descIds.includes(b.folderId));
    }

    if (descIds.includes(ui.selectedFolderId)) {
      ui.selectedFolderId = f.parentId || null;
    }
    saveState();
    renderAll();
    showStatus(`Deleted folder "${f.name}".`);
  }

  // --- Netscape HTML & JSON Import / Export ---
  function generateNetscapeHtml() {
    const nowSec = Math.floor(Date.now() / 1000);
    function renderLevel(parentId, indent) {
      let out = '';
      const flds = getChildFolders(parentId);
      for (const f of flds) {
        out += `${indent}<DT><H3 ADD_DATE="${nowSec}">${escHtml(f.name)}</H3>\n`;
        out += `${indent}<DL><p>\n`;
        const bms = state.bookmarks.filter(b => b.folderId === f.id);
        for (const bm of bms) {
          const ts = Math.floor(new Date(bm.savedAt || Date.now()).getTime() / 1000);
          out += `${indent}  <DT><A HREF="${escHtml(bm.url)}" ADD_DATE="${ts}" TAGS="${escHtml((bm.tags || []).join(','))}">${escHtml(bm.title)}</A>\n`;
          if (bm.description) {
            out += `${indent}  <DD>${escHtml(bm.description)}\n`;
          }
        }
        out += renderLevel(f.id, indent + '  ');
        out += `${indent}</DL><p>\n`;
      }
      return out;
    }

    return [
      '<!DOCTYPE NETSCAPE-Bookmark-file-1>',
      '<!-- Exported from Backflip.com Classic Revival -->',
      '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
      '<TITLE>Backflip Bookmarks</TITLE>',
      '<H1>My Backflip Personal Directory</H1>',
      '<DL><p>',
      renderLevel(null, '  ').trimEnd(),
      '</DL><p>'
    ].join('\n');
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importBookmarksText(rawText) {
    const trimmed = (rawText || '').trim();
    if (!trimmed) {
      showStatus('Please choose a file or paste Netscape HTML / JSON to import.');
      return;
    }

    let importedFolders = 0;
    let importedBookmarks = 0;

    // Try JSON first
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        const data = JSON.parse(trimmed);
        if (Array.isArray(data.folders)) {
          const idMap = {};
          for (const f of data.folders) {
            const existing = state.folders.find(x => x.name.toLowerCase() === (f.name || '').toLowerCase());
            if (existing) {
              idMap[f.id] = existing.id;
            } else {
              const newId = uid('fld');
              idMap[f.id] = newId;
              state.folders.push({
                id: newId,
                name: f.name || 'Imported Folder',
                parentId: null,
                visibility: f.visibility === 'public' ? 'public' : 'private',
                description: f.description || '',
                createdAt: new Date().toISOString()
              });
              importedFolders++;
            }
          }
          // Wire parentIds
          for (const f of data.folders) {
            if (f.parentId && idMap[f.id] && idMap[f.parentId]) {
              const target = getFolderById(idMap[f.id]);
              if (target && target.id !== idMap[f.parentId]) target.parentId = idMap[f.parentId];
            }
          }
          if (Array.isArray(data.bookmarks)) {
            for (const b of data.bookmarks) {
              if (!b.url) continue;
              state.bookmarks.unshift({
                id: uid('bm'),
                url: b.url,
                title: b.title || b.url,
                description: b.description || '',
                folderId: idMap[b.folderId] || state.folders[0]?.id,
                tags: Array.isArray(b.tags) ? b.tags : [],
                savedAt: b.savedAt || new Date().toISOString(),
                inDailyRoutine: !!b.inDailyRoutine,
                flipCount: b.flipCount || 1,
                indexedText: b.indexedText || b.description || ''
              });
              importedBookmarks++;
            }
          }
        }
        saveState();
        closeModal('importExportModal');
        navigateTo('directory');
        showStatus(`Imported ${importedBookmarks} bookmark(s) and ${importedFolders} folder(s) from JSON!`);
        return;
      } catch (e) {
        // Fall through to HTML parser
      }
    }

    // Netscape HTML Parser
    const parser = new DOMParser();
    const doc = parser.parseFromString(trimmed, 'text/html');
    const rootDl = doc.querySelector('dl');
    if (!rootDl) {
      showStatus('Could not find Netscape <DL> bookmark structure or valid JSON.');
      return;
    }

    function ensureFolder(name, parentId) {
      const clean = (name || 'Imported Bookmarks').trim();
      const existing = state.folders.find(
        f => f.name.toLowerCase() === clean.toLowerCase() && (f.parentId || null) === (parentId || null)
      );
      if (existing) return existing.id;
      const newId = uid('fld');
      state.folders.push({
        id: newId,
        name: clean,
        parentId: parentId || null,
        visibility: 'private',
        description: 'Imported from browser bookmarks.html',
        createdAt: new Date().toISOString()
      });
      importedFolders++;
      return newId;
    }

    function walkDl(dlEl, currentFolderId) {
      const children = Array.from(dlEl.children);
      let lastFolderId = currentFolderId;

      for (let i = 0; i < children.length; i++) {
        const node = children[i];
        const tag = node.tagName;

        if (tag === 'DT') {
          const h3 = node.querySelector(':scope > h3');
          const a = node.querySelector(':scope > a');
          const nestedDl = node.querySelector(':scope > dl');

          if (h3) {
            const newFldId = ensureFolder(h3.textContent, currentFolderId);
            lastFolderId = newFldId;
            if (nestedDl) {
              walkDl(nestedDl, newFldId);
            }
          } else if (a && a.getAttribute('href')) {
            const targetFld = currentFolderId || ensureFolder('Imported Bookmarks', null);
            const rawTags = (a.getAttribute('tags') || '').split(',').map(t => t.trim()).filter(Boolean);
            state.bookmarks.unshift({
              id: uid('bm'),
              url: a.getAttribute('href'),
              title: (a.textContent || a.getAttribute('href')).trim(),
              description: '',
              folderId: targetFld,
              tags: rawTags,
              savedAt: new Date().toISOString(),
              inDailyRoutine: false,
              flipCount: 1,
              indexedText: (a.textContent || '').trim()
            });
            importedBookmarks++;
          }
        } else if (tag === 'DL') {
          walkDl(node, lastFolderId);
        }
      }
    }

    walkDl(rootDl, null);
    saveState();
    closeModal('importExportModal');
    navigateTo('directory');
    showStatus(`Imported ${importedBookmarks} bookmark(s) and ${importedFolders} folder(s) from Netscape HTML!`);
  }

  // --- Classic Info / Press Modal ---
  const INFO_COPY = {
    news: {
      title: 'Backflip in the News (1999–2000)',
      body: `<p>Backflip earned praise across the tech press for inventing cloud-based, searchable personal bookmark directories:</p>
        <ul>
          <li><strong>FastCompany:</strong> &ldquo;You'll really flip over this feature&rdquo;</li>
          <li><strong>Traffick:</strong> &ldquo;Someday, We'll all Backflip&rdquo;</li>
          <li><strong>PC Magazine:</strong> Named one of <em>PC Magazine's Top 100 Web Sites</em></li>
          <li><strong>Inter@ctive Week Online:</strong> &ldquo;Smarter Ways to Slice &amp; Dice the Web&rdquo;</li>
          <li><strong>PCWorld.com:</strong> &ldquo;Show Off Your Web Links&rdquo;</li>
        </ul>`
    },
    about: {
      title: 'About Backflip, Inc.',
      body: `<p><strong>Stop Bookmarking and Start Backflipping Your Favorite Places.</strong></p>
        <p>Founded in San Francisco in 1999, Backflip provides you with a new view of the World Wide Web&mdash;your view. Web-based bookmarks under your control and privacy, organized in a searchable personal directory accessible from any web-connected computer.</p>`
    },
    jobs: {
      title: 'Jobs at Backflip (San Francisco)',
      body: `<p>Backflip was built by a small, passionate team in San Francisco who believed your bookmarks belonged to <em>you</em>—not locked inside one browser on one PC.</p>`
    },
    contact: {
      title: 'Contact Backflip',
      body: `<p>Backflip, Inc. &middot; San Francisco, California.<br>Prototype 1: Authentic 2000–2004 Classic Revival.</p>`
    },
    privacy: {
      title: 'Backflip Privacy Promise',
      body: `<p>Your folders are <strong>Private</strong> by default. Only folders you explicitly mark as <strong>Public</strong> appear in the Public Folders directory. In this prototype, all data stays 100% private in your browser's <code>localStorage</code>.</p>`
    },
    help: {
      title: 'Backflip Help & Quick Tips',
      body: `<ul>
        <li><strong>Full-Text Search:</strong> Type any word (try <em>flexbox</em>, <em>sourdough</em>, <em>memex</em>, or <em>wayback</em>) in the gray Search bar to search titles, URLs, notes, and cached page text!</li>
        <li><strong>Backflip It!:</strong> Click <em>+ Backflip It!</em> to test the retro 1-click browser popup simulator.</li>
        <li><strong>Tour It!:</strong> Preview any Hot list, Public Folder, or Personal Folder site-by-site.</li>
        <li><strong>Import / Export:</strong> Download or upload standard Netscape <code>bookmarks.html</code> files anytime.</li>
      </ul>`
    },
    routineInfo: {
      title: "What's My Daily Routine?",
      body: `<p><strong>My Daily Routine</strong> is the easiest way to visit the sites you use everyday—morning news, weather, reference docs, and favorite portals—all launched from one place with a single click or guided <em>Tour It!</em> walkthrough.</p>`
    },
    mybInfo: {
      title: 'Learn More About My Backflip',
      body: `<p><strong>My Backflip</strong> gives you your own Personal Directory and Search Engine. Organize bookmarks in familiar nested folders, mark favorite folders Public to share with friends, and full-text search everything you've saved.</p>`
    }
  };

  function openInfoModal(title, htmlBody) {
    document.getElementById('infoModalTitle').textContent = title;
    document.getElementById('infoModalBody').innerHTML = htmlBody;
    showModal('infoModal');
  }

  // =========================================================================
  // 8. GLOBAL EVENT WIRING
  // =========================================================================
  function bindGlobalEvents() {
    // Logo click -> Home
    document.getElementById('logoHomeLink').addEventListener('click', e => {
      e.preventDefault();
      navigateTo('home');
    });

    // Portal Tabs
    document.querySelectorAll('.portal-tab[data-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.view === 'public') ui.selectedPublicId = null;
        navigateTo(btn.dataset.view);
      });
    });

    document.getElementById('tabBackflipIt').addEventListener('click', () => openBackflipItModal());
    document.getElementById('tabImportExport').addEventListener('click', () => showModal('importExportModal'));
    document.getElementById('headerJoinBtn').addEventListener('click', () => navigateTo('directory'));
    document.getElementById('headerFlipBtn').addEventListener('click', () => openBackflipItModal());
    document.getElementById('bannerFlipTrigger').addEventListener('click', () => openBackflipItModal());

    // Sidebar Promo Buttons & Info Links
    document.getElementById('sidebarTryRoutineBtn').addEventListener('click', () => navigateTo('routine'));
    document.getElementById('sidebarStartHereBtn').addEventListener('click', () => navigateTo('directory'));
    document.getElementById('sidebarNewFolderBtn').addEventListener('click', () => openFolderModal());
    document.getElementById('routineWhatsThis').addEventListener('click', e => {
      e.preventDefault();
      openInfoModal(INFO_COPY.routineInfo.title, INFO_COPY.routineInfo.body);
    });
    document.getElementById('mybLearnMore').addEventListener('click', e => {
      e.preventDefault();
      openInfoModal(INFO_COPY.mybInfo.title, INFO_COPY.mybInfo.body);
    });

    // Sidebar Press Links
    document.querySelectorAll('[data-press]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        openInfoModal(INFO_COPY.news.title, INFO_COPY.news.body);
      });
    });

    // Footer Info Links & Reset Demo Data
    document.querySelectorAll('[data-info]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        const entry = INFO_COPY[a.dataset.info] || INFO_COPY.about;
        openInfoModal(entry.title, entry.body);
      });
    });

    document.getElementById('footerResetBtn').addEventListener('click', () => {
      if (!confirm('Reset all folders and bookmarks back to the original demo dataset?')) return;
      state = createSeedState();
      saveState();
      ui.view = 'home';
      ui.selectedFolderId = null;
      ui.selectedPublicId = null;
      ui.searchQuery = '';
      ui.searchScope = 'public';
      document.getElementById('searchInput').value = '';
      document.getElementById('searchClearBtn').hidden = true;
      syncSearchScopeRadio();
      renderAll();
      showStatus('Demo data restored.');
    });

    // Search Bar (Instant + Submit)
    const searchInput = document.getElementById('searchInput');
    const searchClearBtn = document.getElementById('searchClearBtn');

    function triggerSearch() {
      const q = searchInput.value;
      ui.searchQuery = q;
      searchClearBtn.hidden = !q.trim();
      if (q.trim()) {
        ui.view = 'search';
      } else if (ui.view === 'search') {
        ui.view = state.loggedIn ? 'directory' : 'home';
      }
      renderAll();
    }

    searchInput.addEventListener('input', triggerSearch);
    document.getElementById('searchForm').addEventListener('submit', e => {
      e.preventDefault();
      triggerSearch();
    });
    searchClearBtn.addEventListener('click', () => clearSearch());

    document.querySelectorAll('input[name="searchScope"]').forEach(r => {
      r.addEventListener('change', () => {
        ui.searchScope = r.value;
        if (ui.searchQuery.trim()) {
          ui.view = 'search';
          renderAll();
        }
      });
    });

    // Modal Close Buttons & Backdrop Click / Escape
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach(bd => {
      bd.addEventListener('click', e => {
        if (e.target === bd) closeModal(bd.id);
      });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(bd => closeModal(bd.id));
      }
    });

    // Backflip It! Simulator events
    document.getElementById('flipSampleSelect').addEventListener('change', e => {
      if (e.target.value === 'custom') {
        document.getElementById('flipTitle').value = '';
        document.getElementById('flipUrl').value = '';
        document.getElementById('flipDesc').value = '';
        document.getElementById('flipTags').value = '';
        document.getElementById('flipIndexed').value = '';
      } else {
        applySampleFlipPage(Number(e.target.value));
      }
    });

    document.getElementById('flipQuickNewFolderBtn').addEventListener('click', () => {
      const name = prompt('New folder name:');
      if (!name || !name.trim()) return;
      const newFld = {
        id: uid('fld'),
        name: name.trim(),
        parentId: null,
        visibility: 'private',
        description: '',
        createdAt: new Date().toISOString()
      };
      state.folders.push(newFld);
      saveState();
      populateFolderSelect(document.getElementById('flipFolder'), newFld.id);
      renderTabsAndSidebar();
    });

    document.getElementById('backflipItForm').addEventListener('submit', e => {
      e.preventDefault();
      const title = document.getElementById('flipTitle').value.trim();
      const url = document.getElementById('flipUrl').value.trim();
      const folderId = document.getElementById('flipFolder').value || state.folders[0]?.id;
      const description = document.getElementById('flipDesc').value.trim();
      const tags = document.getElementById('flipTags').value.split(',').map(t => t.trim()).filter(Boolean);
      const indexedText = document.getElementById('flipIndexed').value.trim() || description || title;
      const inDailyRoutine = document.getElementById('flipRoutine').checked;

      if (!title || !url) return;

      state.bookmarks.unshift({
        id: uid('bm'),
        url,
        title,
        description,
        folderId,
        tags,
        savedAt: new Date().toISOString(),
        inDailyRoutine,
        flipCount: 1,
        indexedText
      });
      state.loggedIn = true;
      saveState();
      closeModal('backflipItModal');
      ui.view = 'directory';
      ui.selectedFolderId = folderId;
      ui.page = 1;
      renderAll();
      showStatus(`Backflipped "${title}" into ${getFolderPathString(folderId)}!`);
    });

    // Tour It! Modal buttons
    document.getElementById('tourPrevBtn').addEventListener('click', () => {
      if (ui.tour.index > 0) {
        ui.tour.index--;
        renderTourSlide();
      }
    });
    document.getElementById('tourNextBtn').addEventListener('click', () => {
      if (ui.tour.index < ui.tour.items.length - 1) {
        ui.tour.index++;
        renderTourSlide();
      }
    });
    document.getElementById('tourFlipBtn').addEventListener('click', () => {
      const item = ui.tour.items[ui.tour.index];
      closeModal('tourModal');
      if (item) openBackflipItModal(item);
    });

    // Bookmark Add/Edit Form
    document.getElementById('bookmarkForm').addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('bmId').value;
      const title = document.getElementById('bmTitle').value.trim();
      const url = document.getElementById('bmUrl').value.trim();
      const folderId = document.getElementById('bmFolder').value || state.folders[0]?.id;
      const description = document.getElementById('bmDesc').value.trim();
      const tags = document.getElementById('bmTags').value.split(',').map(t => t.trim()).filter(Boolean);
      const indexedText = document.getElementById('bmIndexed').value.trim() || description || title;
      const inDailyRoutine = document.getElementById('bmRoutine').checked;

      if (!title || !url) return;

      if (id) {
        const bm = state.bookmarks.find(b => b.id === id);
        if (bm) {
          bm.title = title;
          bm.url = url;
          bm.folderId = folderId;
          bm.description = description;
          bm.tags = tags;
          bm.indexedText = indexedText;
          bm.inDailyRoutine = inDailyRoutine;
        }
        showStatus(`Updated "${title}".`);
      } else {
        state.bookmarks.unshift({
          id: uid('bm'),
          url,
          title,
          description,
          folderId,
          tags,
          savedAt: new Date().toISOString(),
          inDailyRoutine,
          flipCount: 1,
          indexedText
        });
        showStatus(`Saved "${title}" to ${getFolderPathString(folderId)}.`);
      }

      saveState();
      closeModal('bookmarkModal');
      renderAll();
    });

    // Folder Create/Edit Form
    document.getElementById('folderForm').addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('fldId').value;
      const name = document.getElementById('fldName').value.trim();
      const parentId = document.getElementById('fldParent').value || null;
      const description = document.getElementById('fldDesc').value.trim();
      const visibility = document.querySelector('input[name="fldVisibility"]:checked')?.value || 'private';

      if (!name) return;

      if (id) {
        const f = getFolderById(id);
        if (f) {
          f.name = name;
          f.parentId = parentId;
          f.description = description;
          f.visibility = visibility;
        }
        showStatus(`Updated folder "${name}".`);
      } else {
        const newId = uid('fld');
        state.folders.push({
          id: newId,
          name,
          parentId,
          visibility,
          description,
          createdAt: new Date().toISOString()
        });
        ui.selectedFolderId = newId;
        showStatus(`Created folder "${name}".`);
      }

      saveState();
      closeModal('folderModal');
      if (ui.view !== 'directory') {
        state.loggedIn = true;
        ui.view = 'directory';
      }
      renderAll();
    });

    // Import / Export buttons
    document.getElementById('exportHtmlBtn').addEventListener('click', () => {
      downloadFile('backflip-bookmarks.html', generateNetscapeHtml(), 'text/html;charset=utf-8');
      showStatus('Exported Netscape bookmarks.html!');
    });

    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      const payload = JSON.stringify({
        exportedAt: new Date().toISOString(),
        source: 'Backflip Classic Revival',
        folders: state.folders,
        bookmarks: state.bookmarks
      }, null, 2);
      downloadFile('backflip-export.json', payload, 'application/json;charset=utf-8');
      showStatus('Exported backflip-export.json!');
    });

    document.getElementById('importFileInput').addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById('importPasteArea').value = String(reader.result || '');
      };
      reader.readAsText(file);
    });

    document.getElementById('importRunBtn').addEventListener('click', () => {
      importBookmarksText(document.getElementById('importPasteArea').value);
    });
  }

  // Handle real bookmarklet ?action=flip&url=...&title=... query params
  function checkBookmarkletParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('action') === 'flip') {
      openBackflipItModal({
        title: params.get('title') || '',
        url: params.get('url') || '',
        description: params.get('selection') || '',
        indexedText: params.get('selection') || ''
      });
    }
  }

  // =========================================================================
  // 9. BOOT
  // =========================================================================
  bindGlobalEvents();
  syncSearchScopeRadio();
  renderAll();
  checkBookmarkletParams();
})();
