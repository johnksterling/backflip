# Backflip Web App (SQLite FTS5 + Google Cloud Run)

A lightweight, full-stack revival of **Backflip** based on Prototype 3 (Community & Shared Folders) with real **SQLite FTS5 full-text search**, automatic live URL crawling & readability extraction, a working browser bookmarklet, and scale-to-zero **Google Cloud Run** deployment.

## Architecture & Why It's Ultra-Cheap on Cloud Run

- **Zero-compile Node.js 22+ runtime** using built-in `node:sqlite` (`DatabaseSync`) with **SQLite FTS5** (`porter unicode61` stemming, `bm25()` ranking, and `snippet()` highlighting).
- **Lightweight live page indexer** using `@mozilla/readability` + `linkedom` (no headless browser, fast cold starts, 512Mi memory).
- **Scale-to-zero (`--min-instances=0`)** with a **Google Cloud Storage FUSE volume mount** (`/data/backflip.db` in `DELETE` journal mode) and `--max-instances=1` (safe single-writer for SQLite).
- **Estimated monthly cost** for personal / small-community usage: **$0.00 – $0.05 / month** (fits almost entirely inside Cloud Run's monthly free tier of 2M requests + 180k vCPU-seconds and GCS's 5 GB free tier).

## Run Locally

Requires Node.js 22.5+ (tested on Node 25):

```bash
cd app
npm install
npm start
```

Open `http://localhost:8080`.

## Deploy to Google Cloud Run

1. Authenticate with `gcloud auth login` and enable Cloud Run, Cloud Build, and Artifact Registry APIs.
2. Run the deployment script:

```bash
cd app
chmod +x deploy-cloudrun.sh
PROJECT_ID=your-gcp-project-id REGION=us-central1 ./deploy-cloudrun.sh
```

### Optional Write Protection

If you deploy publicly and want to restrict bookmark/folder edits to yourself, pass `BACKFLIP_ACCESS_KEY`:

```bash
PROJECT_ID=your-gcp-project-id BACKFLIP_ACCESS_KEY=my-secret ./deploy-cloudrun.sh
```

## Key Endpoints

- `GET /healthz` — Health check
- `GET /api/state` — Full personal & community state
- `GET /api/search?q=...&scope=all|personal|community` — SQLite FTS5 BM25 full-text search
- `POST /api/fetch-preview` — Live URL metadata & Readability text extraction
- `POST /api/bookmarks` — Save bookmark & auto-index full text
- `POST /api/bookmarks/:id/reindex` — Re-crawl & re-index a bookmark's webpage
- `GET /shared/:folderId` — Shareable public/unlisted folder link
- `GET /backflip-it?url=...&title=...` — Live bookmarklet target
- `GET /api/export/html` & `GET /api/export/json` — Zero-lock-in exports
