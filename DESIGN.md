# Backflip.com Revival — Product & UI/UX Design Specification

> **"Stop Bookmarking and Start Backflipping Your Favorite Places."**
> *A modern revival of the pioneering 1999 San Francisco web-bookmarking service—preserving its joyful purple-and-orange DNA, hierarchical personal directory, and community folder sharing while fulfilling its original vision of a blazing-fast personal search engine.*

---

## 1. Original Backflip DNA (1999–2000 Archive)

### Historical Context
Launched in late 1999 in San Francisco, **Backflip, Inc.** predated `del.icio.us` by nearly four years as a first-generation ("Web 1.0") cloud bookmarking portal. Backflip freed users from machine- and browser-locked Netscape Bookmarks and IE Favorites, giving them a **searchable personal directory** organized in familiar hierarchical folders, a one-click **"Backflip It!"** capture workflow, **"My Daily Routine"** quick-launch lists, and **Public Folders** for human-curated community discovery.

### Authentic Color Palette
All prototypes import [`assets/brand.css`](assets/brand.css) so the brand remains unmistakable across every direction.

| Role | Hex | CSS Variable | Original Usage |
| :--- | :--- | :--- | :--- |
| **Primary Purple** | `#660099` | `--bf-purple` | Top header bar, `2px` outer/column frame borders, logo wordmark, `.subfolderhead`, module links |
| **Brand Orange** | `#ff9900` | `--bf-orange` | Acrobat icon, oversized `i` dot, `.breadcrumb`, `.pagination`, "What's Hot" headers, CTA pills |
| **Hover Orange** | `#ff6600` | `--bf-orange-hover` | Link hover state across sidebar, directory, and footer |
| **Signout Hover** | `#cc6600` | `--bf-signout-hover` | Secondary burnt-orange hover |
| **Sidebar Yellow** | `#ffcc66` | `--bf-yellow` | `208px` left sidebar background & promo card base |
| **Card Cream** | `#fff3cc` | `--bf-cream` | "My Backflip" promo card header strip |
| **Search Gray** | `#eeeef1` | `--bf-bg-search` | Top search bar strip & utility panels |
| **Page White** | `#ffffff` | `--bf-bg-page` | Main content pane & logo backdrop |
| **Link Violet** | `#6600ff` | `--bf-link-violet` | Default links, `.folderhead`, `.linknumb` bookmark counts |
| **Link Clicked** | `#663399` | `--bf-link-click` | Visited/active link purple |
| **Header Lavender** | `#cc99ff` | `--bf-link-lavender` | "New user?" / "Forgot password?" links on `#660099` |
| **Periwinkle** | `#9999cc` | `--bf-link-periwinkle` | Footer links & `.sort` controls |
| **Body Gray** | `#333333` | `--bf-text-body` | Primary body copy |
| **Muted Gray** | `#666666` | `--bf-text-muted` | `.url` strings, copyright, metadata |
| **Location Gray** | `#999999` | `--bf-text-location` | `.location` folder path breadcrumbs |
| **Error Red** | `#ff0000` | `--bf-error` | Form validation & dead-link warnings |

### Logo Anatomy & Assets
- **Horizontal Lockup** ([`assets/backflip-logo.svg`](assets/backflip-logo.svg)): Faithful vector recreation of `r3_myb2_logo.gif`. Features the stylized `#ff9900` mid-backflip acrobat on the left (sweeping legs arched top-left, curved torso, two downward-reaching arms, tucked oval head) paired with the all-lowercase bold serif wordmark **`backflip`** in `#660099`, crowned by the signature oversized `#ff9900` circular dot over the `i`.
- **Square App Icon / Favicon** ([`assets/backflip-icon.svg`](assets/backflip-icon.svg)): Faithful vector recreation of the circular orange badge from `r3_myb2_btn_mybackflip.gif`—white acrobat silhouette knocked out inside a `#ff9900` circle with a subtle `#fff3cc` inner rim.

### Typography
- **Classic Portal Stack**: `Verdana, Arial, Helvetica, sans-serif` (`10px` metadata/footer/URLs, `11px` subtext/search, `12px` base/body/subfolder heads, `14px bold` section heads/greetings, `16px bold` page titles & `.flipit`). Form inputs use `Lucida` (`12px`).
- **Modern Revival Stack**: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` for clean legibility at `13px–15px` body sizes, retaining `Georgia, "Times New Roman", serif` for brand wordmark moments and `ui-monospace` for URLs/shortcuts.

### Iconic Copy & Vocabulary
- *"Stop Bookmarking and Start Backflipping Your Favorite Places"*
- *"Get your own Personal Directory and Search Engine"*
- **My Backflip** (personal folder tree) · **My Daily Routine** (everyday launchpad) · **Backflip It!** / **Backflip This Page** (one-click save) · **Tour It!** (quick-preview a folder or hot list) · **What's Hot on Backflip** · **Hot Topics** · **Public Folders** · **Backflip Spotlight**

---

## 2. Core Product Revival Spec

### Architecture (Prototype-Ready & Production-Path)
All three prototypes run **100% client-side with zero build step** (pure HTML5, CSS3, vanilla ES6 JS) backed by `localStorage` persistence and a rich pre-seeded dataset, so they open immediately in any browser.

For a production deployment, the same data layer swaps cleanly to a lightweight backend:
- **Database**: SQLite (single-node / Turso / Litestream) or Postgres with `FTS5` / `tsvector` full-text search.
- **API**: Thin JSON REST API (`/api/bookmarks`, `/api/folders`, `/api/search?q=...`, `/api/public/:username/:slug`, `/api/import/netscape`).
- **Archiver Worker**: Background fetcher using Mozilla Readability to extract clean page text for full-text search and link-rot-proof reader snapshots.

### Core Data Model

```json
{
  "Folder": {
    "id": "fld_tech_dev",
    "name": "Web Engineering",
    "parentId": "fld_tech",
    "visibility": "public | unlisted | private",
    "shareSlug": "john/web-engineering",
    "description": "Essential docs, standards, and retro web tools.",
    "isDailyRoutine": false,
    "owner": { "username": "john", "displayName": "John S." },
    "createdAt": "2026-01-15T18:00:00Z"
  },
  "Bookmark": {
    "id": "bm_001",
    "url": "https://developer.mozilla.org/en-US/",
    "title": "MDN Web Docs",
    "description": "Authoritative reference for HTML, CSS, and Web APIs.",
    "folderId": "fld_tech_dev",
    "tags": ["reference", "css", "javascript"],
    "savedAt": "2026-02-10T09:15:00Z",
    "lastCheckedAt": "2026-12-20T04:00:00Z",
    "status": "ok | redirect | broken",
    "inDailyRoutine": true,
    "flipCount": 142,
    "indexedText": "MDN Web Docs Resources for Developers, by Developers..."
  }
}
```

### Full-Text Search Strategy
- **Indexed Fields (weighted)**: `title` (weight `4.0`), `tags` (`3.0`), `folderPath` (`2.5`), `description` (`2.0`), `url` (`1.5`), `indexedText` reader snippet (`1.0`).
- **Query UX**: Instant keystroke filtering (`<50ms`), term highlighting in matched titles/snippets, and scope toggles (`My Backflip` vs. `Public Folders` vs. `The Web`).
- **Modern Enhancements**: Substring + token-prefix fuzzy matching, `tag:css` or `folder:work` filter chips, and keyboard-first result selection (`↑`/`↓`, `Enter` to open, `e` to edit).

### "Backflip It!" Bookmarklet Flow
1. **Real Bookmarklet**: Every prototype exposes a draggable `javascript:` link (`Backflip It!`) that opens Backflip's quick-save endpoint with `?action=flip&url=...&title=...&selection=...`.
2. **Interactive Simulator**: Because users test prototypes locally, each prototype also provides an in-app **"Backflip It!"** trigger button that opens a realistic quick-save modal/popup pre-populated with a sample webpage (or custom URL), letting users pick/create a folder, add notes/tags, toggle **My Daily Routine**, and save in one click.

### Netscape / Browser HTML Bookmark Import & Export
- **Import**: File picker accepting standard browser exports (`<!DOCTYPE NETSCAPE-Bookmark-file-1>` `.html` files from Chrome, Firefox, Safari, Edge, or legacy Netscape/IE) plus JSON. Parses nested `<DL><DT><H3>` folder hierarchies and `<DT><A HREF="...">` links into Backflip folders & bookmarks.
- **Export**: One-click download as standard `backflip-bookmarks.html` (Netscape HTML format) or `backflip-export.json`—guaranteeing complete data portability.

### Seed Data Requirements
Each prototype should boot with a lively, believable seed dataset (resettable via a "Reset Demo Data" control):
- **Personal Folders** (2-level hierarchy): `My Daily Routine` (5–6 everyday sites), `Work & Engineering` (subfolders: `Docs & Specs`, `Design Inspiration`), `Reading List`, `SF & Local`, `Retro Web & History`.
- **Bookmarks**: 18–25 realistic bookmarks with rich descriptions, tags, `indexedText` excerpts, and 1–2 intentionally marked `broken` (with snapshot/Wayback fallback) in the modern prototype to demonstrate link hygiene.
- **Community / Public Folders**: 6–8 curated public folders by distinct community members (e.g., `sarah_m`, `dchen`, `edutech_lab`, `sf_coffee`, `retro_computing`, `indie_web`) + "What's Hot on Backflip" trending links + a "Backflip Spotlight" curator profile.

---

## 3. Three Prototype Directions

Each prototype lives in its own self-contained folder under `/Users/johnsterling/src/backflip/prototypes/` and links to `../../assets/brand.css`, `../../assets/backflip-logo.svg`, and `../../assets/backflip-icon.svg`.

### Prototype 1: `prototypes/01-retro-classic/` — Authentic 2000–2004 Classic Revival
**Goal**: Make Backflip's original first hire smile immediately—a lovingly faithful, fully interactive recreation of the 1999–2000 Backflip.com portal that actually works as a real bookmark manager.

- **Layout & Visual Fidelity**:
  - Full-width `#660099` top header framed by crisp `2px solid #660099` outer and column borders on a `#ffffff` canvas (`topmargin: 4px`).
  - **Stepped Logo Header**: White-backed `backflip-logo.svg` in the `278px` left header column with the signature curved purple transition into the right column's `12px` white top strip and "Join Backflip / Personal Directory" banner.
  - **Member Login / Signed-In Bar**: Directly beneath the logo on `#660099`—toggleable between logged-out portal view (Member Login form with `#cc99ff` links + `GO` button) and logged-in **My Backflip** view (user greeting, quick `Sign Out`, `Backflip It!` toolbar).
  - **Fixed `208px` `#ffcc66` Left Sidebar**:
    - Glossy 3D pill-button promo cards (**My Daily Routine** with subtle coffee-mug watermark & `Try It!` pill; **My Backflip** with `#fff3cc` top strip, `backflip-icon.svg`, & `Start Here` pill) with subtle horizontal scanline texture.
    - **Backflip News** press quotes (`FastCompany`, `Traffick`, `PC Magazine Top 100`, `PCWorld.com`) in `10px Verdana`.
  - **Right Fluid Content Pane (`#ffffff`)**:
    - `#eeeef1` **Search Strip** with text input, `GO` button, and radio buttons (`My Backflip` / `Public Folders` / `The Web`).
    - **Portal Home Mode**: Two-column `50%/50%` split separated by a vertical dotted divider—left: *What's Hot on Backflip* + *Hot Topics*; right: *Public Folders* (with `Tour It!` links) + *Backflip Spotlight*.
    - **My Backflip Directory Mode**: Authentic `table.directory` folder hierarchy (`.folderhead` `#6600ff`, `.subfolderhead` `#660099`, `.linknumb` counts, `.url` `#666666`, `.location` `#999999`, orange `#ff9900` `.breadcrumb`, periwinkle `#9999cc` `.sort` links).
- **Interactive Features**: Add/edit/delete bookmarks & folders, instant search across folders/public links, interactive **"Backflip It!"** retro popup window simulator, **"Tour It!"** preview bar, **"My Daily Routine"** launcher, Netscape HTML import/export, and `localStorage` persistence.

---

### Prototype 2: `prototypes/02-modern-faithful/` — Modernized Backflip Web App
**Goal**: Show what Backflip would feel like today as a fast, calm, keyboard-first personal search engine and bookmark manager—keeping the iconic purple/orange/yellow brand DNA without looking dated.

- **Layout & Visual Direction**:
  - **Sticky `#660099` Top Bar** (56px height): Crisp white pill-tab housing `backflip-logo.svg`, centered instant full-text search input (`/` or `Cmd+K` to focus, live result count, scope switcher), and bright `#ff9900` **+ Backflip It!** primary button.
  - **Responsive 2-Column App Shell** (collapses cleanly to mobile drawer):
    - **Left Folder Sidebar (`260px`)**: Warm `#fff3cc` / `#ffcc66`-accented surface with collapsible nested folder tree, bookmark count badges, **My Daily Routine** pinned section, **All Bookmarks**, **Untagged**, **Broken Links** hygiene filter, and **Tags** cloud.
    - **Main Bookmark Workspace (`#ffffff`)**: Orange breadcrumb bar, sort selector (`Newest`, `Most Flipped`, `A–Z`), **List / Card density toggle**, and bulk/quick actions.
  - **Slide-Over Inspector & Editor Drawer**: Click any bookmark to view/edit title, URL, folder, tags, notes, toggle Daily Routine, inspect **Reader Snapshot** (clean archived full-text preview), and check link status (with Wayback fallback for broken links).
- **Interactive Features**:
  - Blazing-fast client-side **full-text + fuzzy search** with highlighted match snippets from `indexedText`.
  - **Keyboard shortcuts**: `/` or `Cmd+K` (search), `n` (new bookmark), `v` (toggle list/card), `j`/`k` (navigate), `Enter` (open), `e` (edit), `?` (shortcut cheat sheet).
  - **Netscape HTML Import & Export** modal (drag-and-drop `.html` or paste HTML, plus one-click export) and draggable **"Backflip It!"** bookmarklet generator + live simulator.

---

### Prototype 3: `prototypes/03-social-discovery/` — Community & Shared Folders Focus
**Goal**: Celebrate what made Backflip feel human—curated public folders, trusted human discovery, and effortless sharing—combining a community "Explore" hub with a personal "My Backflip" library.

- **Layout & Visual Direction**:
  - **Brand-Rich Top Navigation (`#660099`)**: `backflip-logo.svg` in white corner badge, primary mode tabs (**Explore Community**, **Public Folders**, **My Backflip**, **Daily Routine**), universal search bar, and `#ff9900` **Backflip It!** CTA.
  - **Explore Community View**:
    - **Hero Discovery Strip** (`#ffcc66` / `#fff3cc` warm band): Featured "Hot Topic of the Day" filter pills (`Education`, `Web Engineering`, `Design`, `Indie Web`, `SF & Food`, `Retro Tech`) + trending stats.
    - **Two-Column Discovery Grid**:
      - *What's Hot on Backflip* feed: Ranked trending links with flip counts (`🔥 142 flips`), curator attribution, tags, and a one-click **`+ Flip to My Folders`** button (with instant folder picker popover).
      - *Backflip Spotlight*: Featured curator card with avatar, bio, top public folders, and "Check out what they backflip" drawer.
    - **Featured Public Folders Grid**: Rich folder cards showing owner handle, link count, preview of top 3 links, **`Tour It!`** interactive preview modal, and **`Clone / Subscribe Folder`** action.
  - **My Backflip & Sharing Studio**:
    - Personal folder tree where every folder has a clear **Visibility Pill** (`Private` / `Unlisted` / `Public Directory`).
    - **Share Folder Modal**: Generates a clean shareable public URL preview, lets the user toggle public listing, and includes Backflip's classic **"Email This Folder"** composer (generates formatted email preview / `mailto:` link).
- **Interactive Features**: One-click **"Flip to My Folders"** from any community link or folder (immediately updates personal library and increments flip count), live publishing of a personal folder into the Public Folders directory, **"Tour It!"** folder walkthrough viewer, search across community + personal links, and `localStorage` persistence.
