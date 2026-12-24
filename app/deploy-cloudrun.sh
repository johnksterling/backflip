#!/usr/bin/env bash
set -euo pipefail

# Ultra-cheap Google Cloud Run deployment for Backflip (SQLite FTS5 + GCS volume)
# Usage:
#   PROJECT_ID=my-gcp-project REGION=us-central1 ./deploy-cloudrun.sh
#
# Optional:
#   SERVICE_NAME=backflip
#   BUCKET_NAME=my-gcp-project-backflip-data
#   BACKFLIP_ACCESS_KEY=your-secret-write-key

PROJECT_ID="${PROJECT_ID:?Set PROJECT_ID=your-gcp-project-id}"
REGION="${REGION:-us-central1}"
SERVICE_NAME="${SERVICE_NAME:-backflip}"
BUCKET_NAME="${BUCKET_NAME:-${PROJECT_ID}-backflip-data}"

echo "==> Ensuring GCS bucket gs://${BUCKET_NAME} exists in ${REGION}..."
if ! gcloud storage buckets describe "gs://${BUCKET_NAME}" --project="${PROJECT_ID}" >/dev/null 2>&1; then
  gcloud storage buckets create "gs://${BUCKET_NAME}" \
    --project="${PROJECT_ID}" \
    --location="${REGION}" \
    --uniform-bucket-level-access
fi

ENV_VARS="DATABASE_PATH=/data/backflip.db,SQLITE_JOURNAL_MODE=DELETE"
if [[ -n "${BACKFLIP_ACCESS_KEY:-}" ]]; then
  ENV_VARS="${ENV_VARS},BACKFLIP_ACCESS_KEY=${BACKFLIP_ACCESS_KEY}"
fi

echo "==> Deploying ${SERVICE_NAME} to Google Cloud Run (scale-to-zero, max 1 instance)..."
gcloud run deploy "${SERVICE_NAME}" \
  --project="${PROJECT_ID}" \
  --region="${REGION}" \
  --source="." \
  --allow-unauthenticated \
  --min-instances=0 \
  --max-instances=1 \
  --cpu=1 \
  --memory=512Mi \
  --execution-environment=gen2 \
  --set-env-vars="${ENV_VARS}" \
  --add-volume="name=backflip-data,type=cloud-storage,bucket=${BUCKET_NAME}" \
  --add-volume-mount="volume=backflip-data,mount-path=/data"

echo "==> Done! Your Backflip app is live on Google Cloud Run."
