#!/bin/bash

# Phoenix App Server Deployment Script
# Optimized for production server deployment with NVM 20.19.5

set -e  # Exit on any error

echo "🚀 Starting Phoenix App server deployment..."

# Server configuration
APP_NAME="phoenix-app"
PORT=6500
NODE_VERSION="20.19.5"
INSTANCES=2

# Get current directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

echo "📂 Project directory: $PROJECT_DIR"
cd "$PROJECT_DIR"

# Load NVM if available
if [ -s "$HOME/.nvm/nvm.sh" ]; then
    echo "📦 Loading NVM..."
    export NVM_DIR="$HOME/.nvm"
    source "$NVM_DIR/nvm.sh"

    # Install Node.js 20.19.5 if not present
    if ! nvm list | grep -q "v$NODE_VERSION"; then
        echo "📦 Installing Node.js $NODE_VERSION..."
        nvm install $NODE_VERSION
    fi

    echo "🔧 Using Node.js $NODE_VERSION..."
    nvm use $NODE_VERSION
else
    echo "⚠️  NVM not found. Assuming Node.js $NODE_VERSION is available in PATH"
fi

# Verify Node.js version
CURRENT_NODE_VERSION=$(node --version)
echo "✅ Current Node.js version: $CURRENT_NODE_VERSION"

if [[ ! "$CURRENT_NODE_VERSION" =~ ^v20\. ]]; then
    echo "❌ Error: Required Node.js 20.x.x, but found $CURRENT_NODE_VERSION"
    exit 1
fi

# Install/update PM2 globally
echo "📦 Installing/updating PM2..."
npm install -g pm2@latest

# Stop and remove existing processes
echo "🛑 Stopping existing $APP_NAME processes..."
pm2 delete $APP_NAME 2>/dev/null || echo "No existing $APP_NAME process found"

# Kill any processes on target port
if command -v lsof >/dev/null 2>&1; then
    echo "🔍 Checking for processes on port $PORT..."
    if lsof -ti:$PORT >/dev/null 2>&1; then
        echo "⚠️  Killing processes on port $PORT..."
        lsof -ti:$PORT | xargs kill -9 2>/dev/null || true
        sleep 2
    fi
fi

# Install/update dependencies (preserve node_modules if possible)
echo "📦 Installing/updating dependencies..."
if [ ! -d "node_modules" ]; then
    echo "📁 No node_modules found, installing from scratch..."
    npm ci --only=production
else
    echo "📁 node_modules exists, updating dependencies..."
    npm ci --only=production
fi

# Build the application
echo "🔨 Building application..."
npm run build

# Verify build completed
if [ ! -d ".next" ]; then
    echo "❌ Error: Build failed - .next directory not found"
    exit 1
fi

echo "✅ Build completed successfully"

# Start application with PM2
echo "🚀 Starting $APP_NAME with PM2..."
echo "   - Port: $PORT"
echo "   - Instances: $INSTANCES"
echo "   - Mode: cluster"

pm2 start ecosystem.server.config.js --env production

# Wait for startup
echo "⏳ Waiting for application startup..."
sleep 10

# Verify PM2 status
echo "📊 PM2 Status:"
pm2 status

# Save PM2 configuration
echo "💾 Saving PM2 configuration..."
pm2 save

# Set up PM2 startup (will prompt for sudo if needed)
echo "⚙️  Setting up PM2 startup script..."
pm2 startup 2>/dev/null || echo "⚠️  PM2 startup setup requires manual configuration"

# Test application
echo "🔍 Testing application..."
sleep 5

# Test if application is responding
MAX_RETRIES=6
RETRY_COUNT=0
while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
    if curl -f -s -m 10 http://localhost:$PORT >/dev/null 2>&1; then
        echo "✅ Application is responding on port $PORT"
        break
    else
        RETRY_COUNT=$((RETRY_COUNT + 1))
        echo "⏳ Attempt $RETRY_COUNT/$MAX_RETRIES - waiting for application..."
        sleep 10
    fi
done

if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
    echo "⚠️  Application may still be starting. Check logs manually."
fi

# Display final status
echo ""
echo "🎉 Server deployment completed!"
echo "📋 Application Summary:"
echo "   - Name: $APP_NAME"
echo "   - Port: $PORT"
echo "   - Instances: $INSTANCES"
echo "   - Node.js: $CURRENT_NODE_VERSION"
echo "   - Status: $(pm2 jlist | jq -r '.[] | select(.name=="'$APP_NAME'") | .pm2_env.status' 2>/dev/null || echo "Unknown")"
echo ""
echo "📝 Useful commands:"
echo "   - View logs: pm2 logs $APP_NAME"
echo "   - Monitor: pm2 monit"
echo "   - Restart: pm2 restart $APP_NAME"
echo "   - Stop: pm2 stop $APP_NAME"
echo ""

# Check if all instances are online
ONLINE_INSTANCES=$(pm2 jlist | jq '[.[] | select(.name=="'$APP_NAME'" and .pm2_env.status=="online")] | length' 2>/dev/null || echo "0")
if [ "$ONLINE_INSTANCES" = "$INSTANCES" ]; then
    echo "✅ All $INSTANCES instances are online and running"
    exit 0
else
    echo "⚠️  Only $ONLINE_INSTANCES out of $INSTANCES instances are online"
    echo "🔍 Check logs with: pm2 logs $APP_NAME"
    exit 1
fi