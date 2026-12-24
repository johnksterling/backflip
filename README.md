# Backflip Revival

> *"Stop Bookmarking and Start Backflipping Your Favorite Places."*

A modern, lightweight revival of **Backflip.com**—the pioneering late-1990s San Francisco bookmark storing, full-text searching, and folder sharing web application—faithful to its original visual identity and engineered to run for pennies (or free) on **Google Cloud Run**.

---

## Highlights

- **Real Full-Text Search (SQLite FTS5):** Every URL you save is automatically fetched, cleaned with Mozilla Readability (`@mozilla/readability` + `linkedom`), and indexed into SQLite's **FTS5** virtual table with Porter stemming, weighted **BM25** relevance ranking, and highlighted page snippets.
- **One-Click "Backflip It!" Bookmarklet:** Drag the live bookmarklet from the app onto your browser's bookmarks bar to save and full-text index any webpage on the internet.
- **Human-Curated Social Discovery:** Browse **What's Hot on Backflip**, explore **Public Folders**, preview collections with **Tour It!**, follow/clone folders, and flip community links straight into your personal directory.
- **Hierarchical Folders & Flexible Sharing:** Organize bookmarks into nested folders with **Private**, **Unlisted Link** (`/shared/:folderId`), or **Public Directory** visibility.
- **My Daily Routine:** Pin everyday sites and launch your morning routine in one click.
- **Zero Lock-In:** Full **Netscape `bookmarks.html`** and **JSON** import/export.
- **Ultra-Cheap Cloud Run Hosting:** Built on Node.js 22+'s built-in `node:sqlite` (zero native C++ compilation), scales to zero (`--min-instances=0`), and persists SQLite cheaply on a Google Cloud Storage FUSE volume mount.

---

## Screenshots

### Explore Community & What's Hot on Backflip
![Backflip Explore Community View](docs/screenshots/explore-community.png)

### Live SQLite FTS5 Full-Text Search (BM25 + Highlighted Page Snippets)
![Backflip SQLite FTS5 Full-Text Search](docs/screenshots/fulltext-search.png)

### My Backflip — Personal Directory, Nested Folders & Indexing Controls
![Backflip Personal Directory](docs/screenshots/my-backflip.png)

---

## Repository Structure

```text
backflip/
├── app/                          # Full-stack Cloud Run web app (Node.js + SQLite FTS5)
│   ├── src/
│   │   ├── server.js             # Express REST API, deep links & static server
│   │   ├── db.js                 # Built-in node:sqlite schema, FTS5 indexing & BM25 search
│   │   ├── indexer.js            # SSRF-safe live URL crawler & Readability text extractor
│   │   └── seed.js               # Starter personal & community bookmarks/folders
│   ├── public/                   # Frontend UI (based on Prototype 3) + self-contained assets
│   ├── Dockerfile                # Minimal node:22-slim production image
│   ├── deploy-cloudrun.sh        # One-command Google Cloud Run + GCS volume deploy script
│   └── README.md                 # App-specific deployment & endpoint docs
├── assets/
│   ├── backflip-logo.svg         # Crisp SVG recreation of the classic Backflip logo
│   ├── backflip-icon.svg         # Square app icon / favicon
│   ├── brand.css                 # Shared CSS custom properties for the authentic palette
│   └── archive/                  # Original 1999–2004 Wayback Machine GIF artifacts
├── prototypes/                   # 3 standalone static UI prototypes (zero backend needed)
│   ├── 01-retro-classic/         # Authentic 2000–2004 classic portal revival
│   ├── 02-modern-faithful/       # Clean modern productivity app in the Backflip palette
│   └── 03-social-discovery/      # Community & shared folders prototype (basis for app/)
├── DESIGN.md                     # Historical research, Wayback analysis & product design spec
├── index.html                    # Prototype comparison hub & archive showcase
└── hub.css                       # Styles for the prototype hub
```

---

## Authentic Backflip Brand Palette

Extracted directly from the [Feb 26, 2004 Wayback Machine archive](https://web.archive.org/web/20040226121445/http://backflip.com/index2.html) of `backflip.com/index2.html` and defined in [`assets/brand.css`](assets/brand.css):

| Role | Hex | Usage |
| --- | --- | --- |
| Primary Purple | `#660099` | Header bar, borders, primary brand identity |
| Backflip Orange | `#ff9900` | Primary CTAs (`+ Backflip It!`), badges, breadcrumbs |
| Warm Yellow | `#ffcc66` | Sidebar framing, discovery banners |
| Cream | `#fff3cc` | Sidebar card headers, spotlight callouts |
| Search Bar Gray | `#eeeef1` | Universal search bar & subtle surfaces |
| Classic Violet Link | `#6600ff` | Bookmark links & folder headers |

---

## Quick Start (Local Development)

### 1. Run the Full-Stack App (`app/`)

Requires **Node.js 22.5+** (uses built-in `node:sqlite` with FTS5 enabled).

```bash
cd app
npm install
npm start
```

Open **http://localhost:8080** in your browser.

- The SQLite database is created automatically at `app/data/backflip.db` and pre-seeded with starter personal and community folders.
- Try searching `porter`, `sourdough`, or `memex` in the top search bar to see SQLite FTS5 BM25 ranking and highlighted page snippets.
- Click **+ Backflip It!**, paste any live URL (e.g., `https://example.com`), and save—the backend fetches the page, extracts readable text, and indexes it immediately.

### 2. Explore the 3 Static Prototypes (Optional)

From the repository root, start any static file server to compare all three UI directions side-by-side:

```bash
python3 -m http.server 8000
```

Open **http://localhost:8000**.

---

## Deploying Cheaply on Google Cloud Run

The `app/` directory is designed to run for **$0.00 – $0.05/month** for personal or small-community traffic by combining:

- **Scale-to-zero (`--min-instances=0`)** so you pay $0 while idle (Cloud Run's free tier includes 2M requests and 180,000 vCPU-seconds/month).
- **Single-writer SQLite (`--max-instances=1`)** persisted on a **Google Cloud Storage FUSE volume mount** (`/data/backflip.db` with `SQLITE_JOURNAL_MODE=DELETE`), staying well within GCS's 5 GB free tier.
- **Lightweight `node:22-slim` container** (`512Mi` RAM, `1` vCPU, sub-second cold starts, zero native build dependencies).

### One-Command Deploy

Ensure the [Google Cloud CLI (`gcloud`)](https://cloud.google.com/sdk/docs/install) is authenticated and Cloud Run, Cloud Build, and Artifact Registry APIs are enabled:

```bash
cd app
PROJECT_ID=your-gcp-project-id REGION=us-central1 ./deploy-cloudrun.sh
```

### Optional Write Protection

If you deploy your instance publicly on the internet and want to restrict edits/imports to yourself while keeping reading and public folders open, set `BACKFLIP_ACCESS_KEY`:

```bash
PROJECT_ID=your-gcp-project-id BACKFLIP_ACCESS_KEY=choose-a-strong-secret ./deploy-cloudrun.sh
```

Mutating API requests (`POST`, `PUT`, `DELETE`) will then require the `x-backflip-key` header (or `?key=...`).

---

## REST API Overview

| Method & Path | Description |
| --- | --- |
| `GET /healthz` | Cloud Run health check |
| `GET /api/state` | Returns all personal folders, personal bookmarks, and community folders |
| `GET /api/search?q=...&scope=all\|personal\|community` | SQLite FTS5 BM25-ranked full-text search with highlighted snippets |
| `POST /api/fetch-preview` | Live-fetches a URL and returns extracted title, description, and readable text |
| `POST /api/bookmarks` | Creates a bookmark and automatically crawls & FTS5-indexes its webpage |
| `PUT /api/bookmarks/:id` | Updates a bookmark and refreshes its FTS5 entry |
| `DELETE /api/bookmarks/:id` | Deletes a personal bookmark |
| `POST /api/bookmarks/:id/reindex` | Re-crawls and refreshes the cached full text for a bookmark |
| `POST /api/folders`, `PUT /api/folders/:id`, `DELETE /api/folders/:id` | Full CRUD for nested folders and visibility settings |
| `POST /api/community/flip` | Copies a community bookmark into a personal folder and increments flip count |
| `POST /api/community/follow/:folderId` | Toggles following a public community folder |
| `POST /api/community/clone/:folderId` | Clones an entire public folder into My Backflip |
| `GET /api/shared/:folderId` & `GET /shared/:folderId` | Public/unlisted shareable folder JSON & web view |
| `GET /api/export/html` & `GET /api/export/json` | Download Netscape `bookmarks.html` or JSON backup |
| `POST /api/import` | Bulk import bookmarks from Netscape HTML or JSON |
| `POST /api/reset` | Resets the SQLite database back to the starter demo dataset |

---

## Tech Stack

- **Backend:** Node.js 22+ (`node:sqlite` with FTS5), Express 5, `@mozilla/readability`, `linkedom`
- **Frontend:** Vanilla HTML5, CSS3, ES2022 JavaScript (zero build step)
- **Infrastructure:** Docker (`node:22-slim`), Google Cloud Run (gen2), Google Cloud Storage FUSE

---

## License

MIT — see [`LICENSE`](LICENSE).
