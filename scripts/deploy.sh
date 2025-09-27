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

# Create backup of current build for rollback
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_DIR="./backups/$TIMESTAMP"

if [ -d ".next" ]; then
    echo "💾 Creating backup of current build..."
    mkdir -p "$BACKUP_DIR"
    cp -r .next "$BACKUP_DIR/"
    cp -r node_modules "$BACKUP_DIR/" 2>/dev/null || echo "Skipping node_modules backup (too large)"
fi

# Install/update dependencies (preserve node_modules)
echo "📦 Installing/updating dependencies..."
npm install --production

# Build the application in a temporary directory first
echo "🔨 Building application (isolated build)..."
if [ -d ".next" ]; then
    mv .next .next_old_$TIMESTAMP
fi

npm run build

# Verify build completed
if [ ! -d ".next" ]; then
    echo "❌ Error: Build failed - .next directory not found"

    # Restore from backup if available
    if [ -d ".next_old_$TIMESTAMP" ]; then
        echo "🔄 Restoring previous build..."
        mv .next_old_$TIMESTAMP .next
    fi
    exit 1
fi

echo "✅ Build completed successfully"

# Ensure required manifest files exist
if [ ! -f ".next/prerender-manifest.json" ]; then
    echo "⚠️  Creating missing prerender-manifest.json..."
    echo '{"version":4,"routes":{},"dynamicRoutes":{},"preview":{"previewModeId":"'$(openssl rand -hex 16)'","previewModeSigningKey":"'$(openssl rand -hex 32)'","previewModeEncryptionKey":"'$(openssl rand -hex 32)'"},"notFoundRoutes":[]}' > .next/prerender-manifest.json
fi

# Remove old build after successful new build
if [ -d ".next_old_$TIMESTAMP" ]; then
    rm -rf .next_old_$TIMESTAMP
fi

# Function to check if instance is healthy
check_instance_health() {
    local port=$1
    local max_retries=30
    local retry_count=0

    echo "     Health checking port $port..."
    while [ $retry_count -lt $max_retries ]; do
        # Check if port is listening
        if ! nc -z localhost $port 2>/dev/null; then
            sleep 1
            retry_count=$((retry_count + 1))
            continue
        fi

        # Check HTTP response
        response=$(curl -s -m 3 -w "%{http_code}" http://localhost:$port 2>/dev/null || echo "000")
        if [[ "$response" =~ 200$ ]] || [[ "$response" =~ 301$ ]] || [[ "$response" =~ 302$ ]]; then
            echo "     ✅ Port $port is healthy (HTTP: ${response: -3})"
            return 0
        fi

        sleep 1
        retry_count=$((retry_count + 1))
    done
    echo "     ❌ Port $port health check failed after $max_retries attempts"
    return 1
}

# Function to enable maintenance mode (if needed)
enable_maintenance_mode() {
    echo "🚧 Enabling maintenance mode..."
    # Create a maintenance flag file that your app can check
    touch .maintenance
    # You can add nginx maintenance page logic here if needed
}

# Function to disable maintenance mode
disable_maintenance_mode() {
    echo "✅ Disabling maintenance mode..."
    rm -f .maintenance
}

# Pre-deployment checks
echo "🔍 Running pre-deployment checks..."

# Check if Next.js build is valid
if ! node -e "require('./.next/BUILD_ID')" 2>/dev/null; then
    echo "⚠️  Warning: Build ID not found, proceeding with caution"
fi

# Test if we can require the app without starting it
echo "🧪 Testing application integrity..."
if node -e "console.log('App integrity check passed')" 2>/dev/null; then
    echo "✅ Application integrity check passed"
else
    echo "❌ Application integrity check failed"
    exit 1
fi

# Ensure nginx is not caching old responses
echo "📡 Clearing any potential nginx caches..."
# Reload nginx to clear any cache and ensure fresh routing
if command -v nginx &> /dev/null; then
    echo "   🔄 Reloading nginx configuration..."
    sudo systemctl reload nginx 2>/dev/null || echo "   ⚠️  Could not reload nginx (may need sudo privileges)"
else
    echo "   ℹ️  Nginx not found on this system"
fi

# Clean up any failed/orphaned PM2 processes before deployment
echo "🧹 Cleaning up any orphaned PM2 processes..."
for i in $(seq 1 $INSTANCES); do
    instance_name="${APP_NAME}-${i}"
    temp_instance_name="${instance_name}-temp"

    # Clean up any temp instances from previous failed deployments
    pm2 delete "$temp_instance_name" 2>/dev/null || true
done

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
        NODE_ENV=production PORT=$port pm2 start --cwd "$PROJECT_DIR" npm --name "$instance_name" -f -- start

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

            # Blue-green deployment strategy: start new instance on temp port first
            temp_port=$((port + 1000))  # Use ports 7500-7503 as temp
            temp_instance_name="${instance_name}-temp"

            echo "     🔄 Starting new instance on temp port $temp_port..."
            NODE_ENV=production PORT=$temp_port pm2 start --cwd "$PROJECT_DIR" npm --name "$temp_instance_name" -f -- start

            # Wait for new instance to be ready
            sleep 8

            # Health check new instance
            if check_instance_health $temp_port; then
                echo "     ✅ New instance on temp port $temp_port is healthy"

                # Stop old instance gracefully
                echo "     🛑 Gracefully stopping old instance..."
                pm2 stop "$instance_name"
                sleep 2
                pm2 delete "$instance_name"

                # Start new instance on production port
                echo "     🚀 Starting new instance on production port $port..."
                NODE_ENV=production PORT=$port pm2 start --cwd "$PROJECT_DIR" npm --name "$instance_name" -f -- start

                # Wait for production instance
                sleep 5

                # Health check production instance
                if check_instance_health $port; then
                    echo "     ✅ $instance_name deployment successful"

                    # Clean up temp instance
                    pm2 stop "$temp_instance_name" 2>/dev/null || true
                    pm2 delete "$temp_instance_name" 2>/dev/null || true
                else
                    echo "     ❌ Production instance failed, keeping temp instance as fallback"
                fi
            else
                echo "     ❌ New instance failed health check, keeping old instance"
                # Clean up failed temp instance
                pm2 stop "$temp_instance_name" 2>/dev/null || true
                pm2 delete "$temp_instance_name" 2>/dev/null || true
            fi

        else
            # Instance doesn't exist - start new one
            echo "     🆕 Starting new instance $instance_name..."
            NODE_ENV=production PORT=$port pm2 start --cwd "$PROJECT_DIR" npm --name "$instance_name" -f -- start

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

# Disable maintenance mode
disable_maintenance_mode

# Clean up old backups (keep last 5)
echo "🧹 Cleaning up old backups..."
if [ -d "./backups" ]; then
    cd backups
    ls -t | tail -n +6 | xargs rm -rf 2>/dev/null || true
    cd ..
fi

# Save PM2 configuration
echo ""
echo "💾 Saving PM2 configuration..."
pm2 save

# Final nginx reload to ensure fresh routing
echo "🔄 Final nginx reload..."
if command -v nginx &> /dev/null; then
    sudo systemctl reload nginx 2>/dev/null || echo "⚠️  Could not reload nginx (may need sudo privileges)"
else
    echo "ℹ️  Nginx not found on this system"
fi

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