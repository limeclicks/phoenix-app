#!/bin/bash

# Phoenix App Fast Deployment Script
# One script for everything: install → build → deploy → cache purge

set -e

echo "🚀 Phoenix App Fast Deployment"
echo "=============================="

# Configuration
APP_NAME="phoenix-app"
PORTS=(6500 6501 6502 6503)
INSTANCES=4
NODE_VERSION="20.19.5"

# Navigate to project directory - use source directly (no symlinks)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="/home/ubuntu/phoenix-app/source"
echo "📂 Working in: $PROJECT_DIR"
cd "$PROJECT_DIR"

# Source Cloudflare config
if [ -f ".cloudflare-env" ]; then
    source .cloudflare-env
    echo "✅ Cloudflare config loaded"
fi

# Fast Node.js setup
echo "⚡ Setting up Node.js..."
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
    source "$NVM_DIR/nvm.sh"
    nvm use $NODE_VERSION >/dev/null 2>&1
fi
echo "   Node: $(node --version) | NPM: $(npm --version)"

# Fast npm install with optimizations
echo "📦 Fast npm install..."
# Use npm ci for faster, reliable installs in production
if [ -f "package-lock.json" ]; then
    echo "   Using npm ci (faster than npm install)..."
    npm ci --only=production --silent --no-audit --no-fund
else
    echo "   Using npm install..."
    npm install --only=production --silent --no-audit --no-fund
fi
echo "   ✅ Dependencies installed"

# Fast build with optimizations
echo "🔨 Fast build..."
# Set build optimizations
export NODE_ENV=production
export NEXT_TELEMETRY_DISABLED=1
export DISABLE_ESLINT_PLUGIN=true

# Build with minimal output
npm run build --silent

# Verify build output
if [ ! -d ".next" ]; then
    echo "❌ Build failed - .next directory not found"
    exit 1
fi

# Quick build fixes - ensure prerender-manifest.json has proper content
if [ -f ".next/prerender-manifest.json" ] && [ ! -s ".next/prerender-manifest.json" ]; then
    echo '{"version":3,"routes":{},"dynamicRoutes":{},"notFoundRoutes":[],"preview":{"previewModeId":"__next_preview_data","previewModeSigningKey":"__next_preview_signature","previewModeEncryptionKey":"__next_preview_encryption"}}' > .next/prerender-manifest.json
fi

BUILD_ID=$(cat .next/BUILD_ID 2>/dev/null || echo "unknown")
echo "   ✅ Build complete - ID: $BUILD_ID"

# Fast deployment - parallel stop and start
echo "🚀 Fast deployment..."

# Stop all instances in parallel
echo "   Stopping all instances..."
for i in $(seq 1 $INSTANCES); do
    pm2 delete "${APP_NAME}-${i}" 2>/dev/null &
done
wait # Wait for all stops to complete
echo "   ✅ All instances stopped"

# Small delay for cleanup
sleep 1

# Start all instances in parallel
echo "   Starting all instances..."
for i in $(seq 1 $INSTANCES); do
    instance_name="${APP_NAME}-${i}"
    port=${PORTS[$((i-1))]}

    (
        NODE_ENV=production PORT=$port pm2 start \
            --cwd "$PROJECT_DIR" \
            --name "$instance_name" \
            --silent \
            ./node_modules/next/dist/bin/next \
            -- start
    ) &
done
wait # Wait for all starts to complete
echo "   ✅ All instances started"

# Quick health check (parallel)
echo "🔍 Quick health check..."
sleep 5 # Brief startup time

ALL_HEALTHY=true
for i in $(seq 1 $INSTANCES); do
    port=${PORTS[$((i-1))]}
    instance_name="${APP_NAME}-${i}"

    if timeout 3 curl -s -f "http://localhost:$port" >/dev/null 2>&1; then
        echo "   ✅ $instance_name (port $port) - healthy"
    else
        echo "   ⚠️  $instance_name (port $port) - checking..."
        ALL_HEALTHY=false
    fi
done

# Fast Cloudflare cache purge
if [ "$CLOUDFLARE_ENABLED" = "true" ] && [ -n "$CLOUDFLARE_ZONE_ID" ] && [ -n "$CLOUDFLARE_API_TOKEN" ]; then
    echo "☁️  Purging Cloudflare cache..."

    # Fast purge everything
    response=$(timeout 10 curl -s -X POST "https://api.cloudflare.com/client/v4/zones/$CLOUDFLARE_ZONE_ID/purge_cache" \
        -H "Content-Type: application/json" \
        -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
        -d '{"purge_everything":true}' 2>/dev/null || echo '{"success":false}')

    if echo "$response" | grep -q '"success":true'; then
        echo "   ✅ Cache purged successfully"
    else
        echo "   ⚠️  Cache purge failed (continuing anyway)"
    fi
else
    echo "   ⏩ Cloudflare not configured"
fi

# Save PM2 state
pm2 save >/dev/null 2>&1

# Final status
echo ""
echo "📊 Final Status:"
pm2 status --no-daemon

echo ""
echo "=============================="
if [ "$ALL_HEALTHY" = true ]; then
    echo "🎉 DEPLOYMENT SUCCESSFUL!"
    echo "⚡ Fast deployment completed"
    echo "✅ All $INSTANCES instances healthy"
    echo "🌐 Application ready on ports: ${PORTS[*]}"
    echo "🔗 BUILD_ID: $BUILD_ID"
else
    echo "⚠️  DEPLOYMENT COMPLETED"
    echo "🔍 Some instances may need a moment to start"
    echo "📝 Check: pm2 logs"
fi

echo ""
echo "⚡ Total deployment time: $(date)"
echo "📋 Commands: pm2 status | pm2 logs | pm2 restart all"
echo "🚀 Fast deployment complete!"