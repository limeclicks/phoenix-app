#!/bin/bash

# Phoenix App Complete Deployment Script
# Handles: npm install -> build -> zero-downtime rollout

set -e

echo "🚀 Phoenix App Complete Deployment"
echo "=================================="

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
echo "📦 Setting up Node.js $NODE_VERSION..."
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
    source "$NVM_DIR/nvm.sh"
    nvm use $NODE_VERSION
    echo "✅ Using Node.js: $(node --version)"
else
    echo "⚠️  NVM not found, using system Node.js: $(node --version)"
fi

# Verify Node.js version
CURRENT_NODE_VERSION=$(node --version)
if [[ ! "$CURRENT_NODE_VERSION" =~ ^v20\. ]]; then
    echo "❌ Error: Required Node.js 20.x.x, but found $CURRENT_NODE_VERSION"
    exit 1
fi

# Install/update dependencies (preserve node_modules)
echo "📦 Installing/updating dependencies..."
npm install --production

# Build the application
echo "🔨 Building application..."
npm run build

# Verify build completed
if [ ! -d ".next" ]; then
    echo "❌ Error: Build failed - .next directory not found"
    exit 1
fi

echo "✅ Build completed successfully"

# Function to check if instance is healthy
check_instance_health() {
    local port=$1
    local max_retries=30
    local retry_count=0

    echo "     Health checking port $port..."
    while [ $retry_count -lt $max_retries ]; do
        if curl -f -s -m 3 http://localhost:$port >/dev/null 2>&1; then
            echo "     ✅ Port $port is healthy"
            return 0
        fi
        sleep 1
        retry_count=$((retry_count + 1))
    done
    echo "     ❌ Port $port health check failed"
    return 1
}

# Zero-downtime deployment
echo "🔄 Starting zero-downtime deployment..."

# Check if instances are already running
RUNNING_INSTANCES=($(pm2 jlist | jq -r '.[] | select(.name | startswith("'$APP_NAME'-")) | .name' 2>/dev/null || echo ""))

if [ ${#RUNNING_INSTANCES[@]} -eq 0 ]; then
    # First deployment - start all instances
    echo "🚀 First deployment - starting all $INSTANCES instances..."

    for i in $(seq 1 $INSTANCES); do
        port=${PORTS[$((i-1))]}
        instance_name="${APP_NAME}-${i}"

        echo "   Starting $instance_name on port $port..."
        PORT=$port pm2 start ./node_modules/next/dist/bin/next --name "$instance_name" -- start

        # Health check
        if check_instance_health $port; then
            echo "   ✅ $instance_name started successfully"
        else
            echo "   ⚠️  $instance_name health check failed"
        fi

        # Small delay between starts
        sleep 3
    done

else
    # Zero-downtime rolling deployment
    echo "🔄 Zero-downtime rolling deployment..."
    echo "   Strategy: Update one instance at a time to maintain service availability"

    for i in $(seq 1 $INSTANCES); do
        instance_name="${APP_NAME}-${i}"
        port=${PORTS[$((i-1))]}

        echo ""
        echo "   📱 Processing $instance_name (port $port)..."

        if pm2 describe "$instance_name" >/dev/null 2>&1; then
            # Instance exists - perform graceful update

            # First try graceful reload (zero downtime)
            echo "     🔄 Attempting graceful reload..."
            pm2 reload "$instance_name" >/dev/null 2>&1 || echo "     ⚠️  Reload failed, will try restart"

            # Wait for reload to complete
            sleep 5

            # Health check after reload
            if check_instance_health $port; then
                echo "     ✅ $instance_name graceful reload successful"
            else
                # Reload failed, try restart
                echo "     🔄 Graceful reload failed, attempting restart..."
                pm2 restart "$instance_name"

                # Wait for restart
                sleep 5

                # Health check after restart
                if check_instance_health $port; then
                    echo "     ✅ $instance_name restart successful"
                else
                    echo "     ❌ $instance_name restart failed - check logs"
                    echo "     🔍 Run: pm2 logs $instance_name"
                fi
            fi

        else
            # Instance doesn't exist - start new one
            echo "     🆕 Starting new instance $instance_name..."
            PORT=$port pm2 start ./node_modules/next/dist/bin/next --name "$instance_name" -- start

            # Wait for startup
            sleep 5

            # Health check
            if check_instance_health $port; then
                echo "     ✅ $instance_name started successfully"
            else
                echo "     ⚠️  $instance_name startup health check failed"
            fi
        fi

        # Delay between instance updates to ensure stability
        if [ $i -lt $INSTANCES ]; then
            echo "     ⏳ Waiting before next instance update..."
            sleep 3
        fi
    done
fi

# Final comprehensive health check
echo ""
echo "🔍 Final health check of all instances..."
ALL_HEALTHY=true

for i in $(seq 1 $INSTANCES); do
    port=${PORTS[$((i-1))]}
    instance_name="${APP_NAME}-${i}"

    if check_instance_health $port; then
        echo "✅ $instance_name (port $port) is healthy"
    else
        echo "❌ $instance_name (port $port) is unhealthy"
        ALL_HEALTHY=false
    fi
done

# Show PM2 status
echo ""
echo "📊 PM2 Status:"
pm2 status

# Save PM2 configuration
echo ""
echo "💾 Saving PM2 configuration..."
pm2 save

# Summary
echo ""
echo "=================================="
if [ "$ALL_HEALTHY" = true ]; then
    echo "🎉 DEPLOYMENT SUCCESSFUL!"
    echo "✅ All $INSTANCES instances are healthy and serving traffic"
    echo "🌐 Application is ready at ports: ${PORTS[*]}"
else
    echo "⚠️  DEPLOYMENT COMPLETED WITH ISSUES"
    echo "🔍 Some instances may need attention"
    echo "📝 Check logs: pm2 logs"
fi

echo ""
echo "📋 Deployment Summary:"
echo "   - Node.js: $(node --version)"
echo "   - Instances: $INSTANCES"
echo "   - Ports: ${PORTS[*]}"
echo "   - Strategy: Zero-downtime rolling deployment"
echo "   - Build: ✅ Completed"
echo "   - Dependencies: ✅ Updated"
echo ""
echo "📝 Management commands:"
echo "   - View status: pm2 status"
echo "   - View logs: pm2 logs"
echo "   - Monitor: pm2 monit"
echo "   - Stop all: ./scripts/stop-production.sh"
echo ""
echo "🌐 Nginx upstream configuration:"
echo "   upstream phoenix_app {"
echo "       least_conn;"
for port in "${PORTS[@]}"; do
    echo "       server 127.0.0.1:$port;"
done
echo "   }"
echo ""
echo "🚀 Deployment completed!"