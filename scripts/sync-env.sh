#!/bin/bash
set -e

# Sync a master .env file to all production servers
# Usage:
#   ./scripts/sync-env.sh                    # sync from server 1 (source of truth) to all others
#   ./scripts/sync-env.sh /path/to/.env      # sync a local .env file to all servers
#   ./scripts/sync-env.sh --pull             # pull current .env from server 1 to ./env-production

SERVERS=("87.99.132.59" "185.218.125.180" "207.244.250.194")
USER="ubuntu"
ENV_PATH="/var/www/phoenix-app/shared/.env"
SOURCE_SERVER="${SERVERS[0]}"

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

log() { echo -e "${GREEN}[ENV-SYNC]${NC} $1"; }
warn() { echo -e "${YELLOW}[WARN]${NC} $1"; }
err() { echo -e "${RED}[ERROR]${NC} $1"; }

# Pull mode — download .env from source server
if [ "$1" == "--pull" ]; then
    log "Pulling .env from ${SOURCE_SERVER} to ./env-production"
    scp ${USER}@${SOURCE_SERVER}:${ENV_PATH} ./env-production
    log "Done! Edit ./env-production then run: ./scripts/sync-env.sh ./env-production"
    exit 0
fi

# Determine source file
if [ -n "$1" ]; then
    # Local file provided
    LOCAL_ENV="$1"
    if [ ! -f "$LOCAL_ENV" ]; then
        err "File not found: $LOCAL_ENV"
        exit 1
    fi
    log "Source: local file $LOCAL_ENV"
else
    # No file provided — pull from server 1 as source of truth
    LOCAL_ENV=$(mktemp)
    trap "rm -f $LOCAL_ENV" EXIT
    log "Source: ${SOURCE_SERVER} (primary server)"
    scp ${USER}@${SOURCE_SERVER}:${ENV_PATH} "$LOCAL_ENV"
fi

# Show diff on each server before syncing
log "Comparing .env across servers..."
echo ""
for SERVER in "${SERVERS[@]}"; do
    REMOTE_ENV=$(mktemp)
    scp -q ${USER}@${SERVER}:${ENV_PATH} "$REMOTE_ENV" 2>/dev/null || true
    DIFF=$(diff "$LOCAL_ENV" "$REMOTE_ENV" 2>/dev/null || true)
    if [ -z "$DIFF" ]; then
        log "${SERVER}: ✓ already in sync"
    else
        warn "${SERVER}: has differences"
        echo "$DIFF" | head -20
    fi
    rm -f "$REMOTE_ENV"
done

echo ""
read -p "Push .env to all servers? (y/N) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    log "Aborted."
    exit 0
fi

# Sync to all servers
for SERVER in "${SERVERS[@]}"; do
    log "Syncing to ${SERVER}..."
    scp "$LOCAL_ENV" ${USER}@${SERVER}:${ENV_PATH}
    log "${SERVER}: ✓ synced"
done

echo ""
log "All servers synced!"
log "NOTE: Run 'pm2 reload' on each server or redeploy for changes to take effect."
