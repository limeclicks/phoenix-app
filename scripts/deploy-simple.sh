#!/bin/bash

# Phoenix App Simple Deployment Script
# Handles: npm install -> build -> restart all instances

set -e

echo "🚀 Phoenix App Simple Deployment"
echo "================================"

# Configuration
APP_NAME="phoenix-app"
PORTS=(6500 6501 6502 6503)
INSTANCES=4
NODE_VERSION="20.19.5"

# Cloudflare Configuration
DOMAIN="${CLOUDFLARE_DOMAIN:-www.lidcore.com}"
CLOUDFLARE_ENABLED="${CLOUDFLARE_ENABLED:-true}"

# Navigate to project directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
echo "📂 Project directory: $PROJECT_DIR"
cd "$PROJECT_DIR"

# Source Cloudflare config if available
if [ -f ".cloudflare-env" ]; then
    source .cloudflare-env
    echo "✅ Loaded Cloudflare configuration"
fi

# Load NVM and use Node.js
echo "📦 Setting up Node.js $NODE_VERSION..."
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
    source "$NVM_DIR/nvm.sh"
    nvm use $NODE_VERSION
    echo "✅ Using Node.js: $(node --version)"
else
    echo "⚠️  NVM not found, using system Node.js: $(node --version)"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install --production

# Build application
echo "🔨 Building application..."
npm run build

# Fix empty prerender manifest if it exists
if [ -f ".next/prerender-manifest.json" ] && [ ! -s ".next/prerender-manifest.json" ]; then
    echo "{}" > .next/prerender-manifest.json
    echo "✅ Fixed empty prerender-manifest.json"
fi

# Simple Cloudflare cache purge function
purge_cloudflare_cache() {
    if [ "$CLOUDFLARE_ENABLED" = "true" ] && [ -n "$CLOUDFLARE_ZONE_ID" ] && [ -n "$CLOUDFLARE_API_TOKEN" ]; then
        echo "☁️  Purging Cloudflare cache..."
        local response=$(curl -s -X POST "https://api.cloudflare.com/client/v4/zones/$CLOUDFLARE_ZONE_ID/purge_cache" \
            -H "Content-Type: application/json" \
            -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
            -d '{"purge_everything":true}')

        if echo "$response" | grep -q '"success":true'; then
            echo "   ✅ Cloudflare cache purged successfully"
        else
            echo "   ⚠️  Cloudflare cache purge failed - continuing deployment"
        fi
    else
        echo "   ⏩ Cloudflare cache purge skipped (not configured)"
    fi
}

# Simple deployment: stop all, start all
echo ""
echo "🔄 Simple deployment: restart all instances..."

# Stop all instances
echo "🛑 Stopping all instances..."
pm2 delete "$APP_NAME-1" "$APP_NAME-2" "$APP_NAME-3" "$APP_NAME-4" 2>/dev/null || echo "   ℹ️  Some instances were not running"

# Wait a moment
sleep 2

# Start all instances fresh
echo "🚀 Starting all instances..."
for i in $(seq 1 $INSTANCES); do
    instance_name="${APP_NAME}-${i}"
    port=${PORTS[$((i-1))]}

    echo "   Starting $instance_name on port $port..."
    NODE_ENV=production PORT=$port pm2 start --cwd "$PROJECT_DIR" ./node_modules/next/dist/bin/next --name "$instance_name" -f -- start

    # Brief pause between starts
    sleep 2
done

# Wait for all to start
echo "⏳ Waiting for instances to start..."
sleep 10

# Check health
echo "🔍 Checking instance health..."
ALL_HEALTHY=true

for i in $(seq 1 $INSTANCES); do
    port=${PORTS[$((i-1))]}
    instance_name="${APP_NAME}-${i}"

    # Simple curl test
    if curl -s -f "http://localhost:$port" >/dev/null; then
        echo "✅ $instance_name (port $port) is healthy"
    else
        echo "❌ $instance_name (port $port) is unhealthy"
        ALL_HEALTHY=false
    fi
done

# Purge Cloudflare cache
purge_cloudflare_cache

# Save PM2 configuration
echo "💾 Saving PM2 configuration..."
pm2 save

# Final status
echo ""
echo "📊 PM2 Status:"
pm2 status

echo ""
echo "=================================="
if [ "$ALL_HEALTHY" = true ]; then
    echo "🎉 DEPLOYMENT SUCCESSFUL!"
    echo "✅ All $INSTANCES instances are healthy and serving traffic"
    echo "🌐 Application is ready at ports: ${PORTS[*]}"
else
    echo "⚠️  DEPLOYMENT COMPLETED WITH SOME ISSUES"
    echo "🔍 Some instances may need attention"
    echo "📝 Check logs: pm2 logs"
fi

echo ""
echo "📋 Management commands:"
echo "   - View status: pm2 status"
echo "   - View logs: pm2 logs"
echo "   - Monitor: pm2 monit"
echo "   - Restart all: pm2 restart all"

echo ""
echo "🚀 Simple deployment completed!"