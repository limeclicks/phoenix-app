#!/bin/bash
set -euo pipefail

# Phoenix App Rolling Deploy Script
# Deploys one server at a time behind Cloudflare Load Balancer
#
# Usage:
#   ./scripts/deploy.sh staging      # Deploy to staging (single server)
#   ./scripts/deploy.sh production   # Rolling deploy to production servers
#
# Required env vars (set in .cloudflare-env or export):
#   CF_API_TOKEN, CF_ACCOUNT_ID, CF_POOL_ID

ENVIRONMENT="${1:-staging}"
APP_NAME="phoenix-app"
HEALTH_PORT=6500
HEALTH_PATH="/api/health"
MAX_HEALTH_RETRIES=30
HEALTH_RETRY_INTERVAL=2

# Navigate to project directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

# Load Cloudflare config if available
if [ -f "${PROJECT_DIR}/.cloudflare-env" ]; then
  source "${PROJECT_DIR}/.cloudflare-env"
fi

# Server definitions per environment
# Format: "name:origin_id:ip"
# Replace ORIGIN_ID values with actual Cloudflare origin IDs after LB setup
if [ "$ENVIRONMENT" = "production" ]; then
  GIT_BRANCH="main"
  CF_API_TOKEN="${CF_API_TOKEN:?Error: CF_API_TOKEN not set}"
  CF_ACCOUNT_ID="${CF_ACCOUNT_ID:?Error: CF_ACCOUNT_ID not set}"
  CF_POOL_ID="${CF_POOL_ID:?Error: CF_POOL_ID not set}"
  SERVERS=(
    "prod-1:ORIGIN_ID_1:PROD_IP_1"
    "prod-2:ORIGIN_ID_2:PROD_IP_2"
    "prod-3:ORIGIN_ID_3:PROD_IP_3"
  )
else
  GIT_BRANCH="staging"
  SERVERS=(
    "staging::185.217.126.238"
  )
fi

log() {
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1"
}

error() {
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERROR: $1" >&2
}

# Disable an origin in the Cloudflare LB pool
cf_disable_origin() {
  local origin_id="$1"
  local server_name="$2"

  log "Disabling $server_name in Cloudflare LB pool..."
  curl -sf -X PATCH \
    "https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/load_balancers/pools/${CF_POOL_ID}/origins/${origin_id}" \
    -H "Authorization: Bearer ${CF_API_TOKEN}" \
    -H "Content-Type: application/json" \
    -d '{"enabled": false}' > /dev/null

  log "Waiting 10s for connections to drain from $server_name..."
  sleep 10
}

# Enable an origin in the Cloudflare LB pool
cf_enable_origin() {
  local origin_id="$1"
  local server_name="$2"

  log "Re-enabling $server_name in Cloudflare LB pool..."
  curl -sf -X PATCH \
    "https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/load_balancers/pools/${CF_POOL_ID}/origins/${origin_id}" \
    -H "Authorization: Bearer ${CF_API_TOKEN}" \
    -H "Content-Type: application/json" \
    -d '{"enabled": true}' > /dev/null

  log "$server_name re-enabled"
}

# Purge Cloudflare cache
cf_purge_cache() {
  local zone_id="${CLOUDFLARE_ZONE_ID:-}"
  local token="${CF_API_TOKEN:-${CLOUDFLARE_API_TOKEN:-}}"

  if [ -n "$zone_id" ] && [ -n "$token" ]; then
    log "Purging Cloudflare cache..."
    if curl -sf -X POST \
      "https://api.cloudflare.com/client/v4/zones/${zone_id}/purge_cache" \
      -H "Authorization: Bearer ${token}" \
      -H "Content-Type: application/json" \
      -d '{"purge_everything":true}' > /dev/null; then
      log "Cloudflare cache purged"
    else
      log "WARN: Cloudflare cache purge failed (non-fatal)"
    fi
  else
    log "Skipping cache purge (CLOUDFLARE_ZONE_ID not set)"
  fi
}

# Deploy to a single server via SSH
deploy_to_server() {
  local server_name="$1"
  local server_ip="$2"
  local app_dir="/home/ubuntu/phoenix-app/source"

  log "Deploying to $server_name ($server_ip)..."

  ssh -o StrictHostKeyChecking=no -o ConnectTimeout=10 "ubuntu@${server_ip}" bash -s <<REMOTE_SCRIPT
    set -euo pipefail

    export NVM_DIR="\$HOME/.nvm"
    [ -s "\$NVM_DIR/nvm.sh" ] && source "\$NVM_DIR/nvm.sh"
    nvm use 20

    cd ${app_dir}

    echo "Pulling ${GIT_BRANCH}..."
    git fetch origin ${GIT_BRANCH}
    git checkout ${GIT_BRANCH}
    git reset --hard origin/${GIT_BRANCH}

    echo "Installing dependencies..."
    npm ci --production=false

    echo "Building..."
    npm run build

    # Fix empty prerender manifest if needed
    if [ -f ".next/prerender-manifest.json" ] && [ ! -s ".next/prerender-manifest.json" ]; then
      echo "{}" > .next/prerender-manifest.json
      echo "Fixed empty prerender-manifest.json"
    fi

    echo "Reloading PM2 (graceful restart)..."
    pm2 reload ecosystem.config.js --update-env

    pm2 save
    echo "Deploy complete on \$(hostname)"
REMOTE_SCRIPT

  log "Deploy to $server_name finished"
}

# Health check a server
health_check() {
  local server_ip="$1"
  local server_name="$2"
  local retries=0

  log "Health checking $server_name..."

  while [ $retries -lt $MAX_HEALTH_RETRIES ]; do
    if curl -sf "http://${server_ip}:${HEALTH_PORT}${HEALTH_PATH}" > /dev/null 2>&1; then
      log "Health check passed on $server_name"
      return 0
    fi
    retries=$((retries + 1))
    sleep $HEALTH_RETRY_INTERVAL
  done

  error "Health check FAILED on $server_name after ${MAX_HEALTH_RETRIES} retries"
  return 1
}

# Main
main() {
  log "=== Rolling deploy: ${ENVIRONMENT} (branch: ${GIT_BRANCH}) ==="
  log "Deploying to ${#SERVERS[@]} server(s)"

  local is_multi_server=false
  if [ ${#SERVERS[@]} -gt 1 ]; then
    is_multi_server=true
  fi

  for server_entry in "${SERVERS[@]}"; do
    IFS=':' read -r server_name origin_id server_ip <<< "$server_entry"

    log "--- $server_name ---"

    # Step 1: Remove from LB pool (multi-server only)
    if [ "$is_multi_server" = true ] && [ -n "$origin_id" ]; then
      cf_disable_origin "$origin_id" "$server_name"
    fi

    # Step 2: Deploy
    if ! deploy_to_server "$server_name" "$server_ip"; then
      error "Deploy FAILED on $server_name. Aborting."
      if [ "$is_multi_server" = true ] && [ -n "$origin_id" ]; then
        cf_enable_origin "$origin_id" "$server_name"
      fi
      exit 1
    fi

    # Step 3: Health check
    if ! health_check "$server_ip" "$server_name"; then
      error "Health check FAILED on $server_name. NOT re-enabled in LB."
      error "Manual intervention required!"
      exit 1
    fi

    # Step 4: Re-enable in LB pool
    if [ "$is_multi_server" = true ] && [ -n "$origin_id" ]; then
      cf_enable_origin "$origin_id" "$server_name"
      log "Waiting 5s before next server..."
      sleep 5
    fi

    log "--- $server_name complete ---"
  done

  # Purge cache after all servers are deployed
  cf_purge_cache

  log "=== Rolling deploy complete! ==="
}

main
