#!/bin/bash
set -e

# Rolling deployment script for Phoenix App
# Deploys to each server one at a time, ensuring zero downtime

SERVERS=("87.99.132.59" "185.218.125.180" "207.244.250.194")
USER="ubuntu"
APP_DIR="/var/www/phoenix-app/current"
BRANCH="${1:-staging}"
ECOSYSTEM="ecosystem.production.config.js"

# Cloudflare Cache Purge (scoped token — cache purge only)
CF_ZONE_ID="e01f38b65fa2f35e6ae25ba439cb90ab"
CF_PURGE_TOKEN="${CF_PURGE_TOKEN:-8g_bO4kihSEIzqcuJ3f3ewSXrq-iUYROenPVN2G3}"

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

log() { echo -e "${GREEN}[DEPLOY]${NC} $1"; }
warn() { echo -e "${YELLOW}[WARN]${NC} $1"; }
err() { echo -e "${RED}[ERROR]${NC} $1"; }

deploy_server() {
    local SERVER=$1
    log "=========================================="
    log "Deploying to $SERVER"
    log "=========================================="

    ssh ${USER}@${SERVER} bash -s <<REMOTE
set -e

cd ${APP_DIR}

echo ">> Pulling latest from ${BRANCH}..."
git fetch origin ${BRANCH}
git reset --hard origin/${BRANCH}

echo ">> Ensuring .env symlink..."
ln -sf /var/www/phoenix-app/shared/.env .env

echo ">> Installing dependencies..."
npm ci --production=false

echo ">> Building Next.js..."
npm run build

echo ">> Reloading PM2 (rolling restart)..."
if pm2 describe phoenix-app > /dev/null 2>&1; then
    pm2 reload ecosystem.production.config.js
else
    pm2 start ecosystem.production.config.js
    pm2 save
fi

echo ">> Health check..."
sleep 3
HTTP_CODE=\$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 || echo "000")
if [ "\$HTTP_CODE" -ge 200 ] && [ "\$HTTP_CODE" -lt 400 ]; then
    echo ">> Health check passed (HTTP \$HTTP_CODE)"
else
    echo ">> WARNING: Health check returned HTTP \$HTTP_CODE"
    pm2 logs phoenix-app --lines 20 --nostream
    exit 1
fi
REMOTE

    if [ $? -eq 0 ]; then
        log "Server $SERVER deployed successfully!"
    else
        err "Server $SERVER deployment FAILED! Stopping rolling deploy."
        exit 1
    fi
}

log "Starting rolling deployment (branch: $BRANCH)"
log "Servers: ${SERVERS[*]}"
echo ""

for SERVER in "${SERVERS[@]}"; do
    deploy_server "$SERVER"
    echo ""
done

log "=========================================="
log "All servers deployed successfully!"
log "=========================================="
echo ""

log "Purging Cloudflare cache..."
PURGE_RESULT=$(curl -s -X POST "https://api.cloudflare.com/client/v4/zones/${CF_ZONE_ID}/purge_cache" \
    -H "Authorization: Bearer ${CF_PURGE_TOKEN}" \
    -H "Content-Type: application/json" \
    --data '{"purge_everything":true}')

if echo "$PURGE_RESULT" | python3 -c "import sys,json; exit(0 if json.load(sys.stdin)['success'] else 1)" 2>/dev/null; then
    log "Cloudflare cache purged successfully!"
else
    warn "Cloudflare cache purge failed — check token or zone ID"
fi

log "Deployment complete!"
