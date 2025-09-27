#!/bin/bash

# Phoenix App Production Deployment Script
# Runs 4 Next.js instances on ports 6500-6503 for high availability

set -e

echo "🚀 Phoenix App Production Deployment"
echo "===================================="

# Configuration
APP_NAME="phoenix-app"
PORTS=(6500 6501 6502 6503)
INSTANCES=4
NODE_VERSION="20.19.5"

# Navigate to project directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
echo "📂 Project directory: $PROJECT_DIR"
cd "$PROJECT_DIR"

# Load NVM and use Node.js 20.19.5
echo "📦 Loading NVM and Node.js $NODE_VERSION..."
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
    source "$NVM_DIR/nvm.sh"
    nvm use $NODE_VERSION
    echo "✅ Using Node.js: $(node --version)"
else
    echo "⚠️  NVM not found, using system Node.js: $(node --version)"
fi

# Stop existing PM2 processes
echo "🛑 Stopping existing processes..."
for i in $(seq 1 $INSTANCES); do
    pm2 delete "${APP_NAME}-${i}" 2>/dev/null || echo "Process ${APP_NAME}-${i} not found"
done

# Kill any processes using our ports
echo "🔍 Clearing ports ${PORTS[@]}..."
for port in "${PORTS[@]}"; do
    if lsof -ti:$port >/dev/null 2>&1; then
        echo "⚠️  Killing processes on port $port..."
        lsof -ti:$port | xargs kill -9 2>/dev/null || true
    fi
done

# Wait for ports to be freed
sleep 3

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm ci --only=production
fi

# Build if .next doesn't exist
if [ ! -d ".next" ]; then
    echo "🔨 Building application..."
    npm run build
fi

# Start PM2 instances
echo "🚀 Starting $INSTANCES Next.js instances..."
for i in $(seq 1 $INSTANCES); do
    port=${PORTS[$((i-1))]}
    instance_name="${APP_NAME}-${i}"

    echo "   Starting $instance_name on port $port..."
    PORT=$port pm2 start ./node_modules/next/dist/bin/next --name "$instance_name" -- start

    # Wait a moment between starts
    sleep 2
done

# Wait for all instances to start
echo "⏳ Waiting for all instances to start..."
sleep 10

# Check status
echo "📊 PM2 Status:"
pm2 status

# Verify all instances are online
ONLINE_COUNT=$(pm2 jlist | jq '[.[] | select(.name | startswith("'$APP_NAME'-") and .pm2_env.status=="online")] | length' 2>/dev/null || echo "0")

if [ "$ONLINE_COUNT" = "$INSTANCES" ]; then
    echo "✅ All $INSTANCES instances are online!"
else
    echo "⚠️  Only $ONLINE_COUNT out of $INSTANCES instances are online"
    pm2 logs --lines 5
fi

# Save PM2 configuration
echo "💾 Saving PM2 configuration..."
pm2 save

# Test all ports
echo "🔍 Testing all ports..."
for port in "${PORTS[@]}"; do
    if curl -f -s -m 5 http://localhost:$port >/dev/null 2>&1; then
        echo "✅ Port $port is responding"
    else
        echo "⚠️  Port $port is not responding yet"
    fi
done

echo ""
echo "🎉 Production deployment completed!"
echo "📋 Summary:"
echo "   - Instances: $INSTANCES"
echo "   - Ports: ${PORTS[*]}"
echo "   - Node.js: $(node --version)"
echo "   - Mode: Fork (production ready)"
echo ""
echo "📝 Management commands:"
echo "   - View status: pm2 status"
echo "   - View logs: pm2 logs"
echo "   - Monitor: pm2 monit"
echo "   - Restart all: pm2 restart ${APP_NAME}-1 ${APP_NAME}-2 ${APP_NAME}-3 ${APP_NAME}-4"
echo "   - Stop all: pm2 stop ${APP_NAME}-1 ${APP_NAME}-2 ${APP_NAME}-3 ${APP_NAME}-4"
echo ""
echo "🌐 Configure nginx upstream with:"
echo "   upstream phoenix_app {"
echo "       server 127.0.0.1:6500;"
echo "       server 127.0.0.1:6501;"
echo "       server 127.0.0.1:6502;"
echo "       server 127.0.0.1:6503;"
echo "   }"