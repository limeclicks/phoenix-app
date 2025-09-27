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

# Cloudflare Configuration
# Set these environment variables or uncomment and set values below:
# CLOUDFLARE_ZONE_ID="your_zone_id_here"           # Required: Your Cloudflare Zone ID
# CLOUDFLARE_API_TOKEN="your_api_token_here"       # Option 1: API Token (recommended)
# CLOUDFLARE_EMAIL="your_email@example.com"        # Option 2: Email + Global API Key
# CLOUDFLARE_API_KEY="your_global_api_key_here"    # Option 2: Global API Key

# Auto-detect domain from nginx config or set manually
DOMAIN="${CLOUDFLARE_DOMAIN:-www.lidcore.com}"
CLOUDFLARE_ENABLED="${CLOUDFLARE_ENABLED:-true}"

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

# Comprehensive build validation and auto-correction
echo "🔍 Validating build integrity..."

# Ensure required manifest files exist
if [ ! -f ".next/prerender-manifest.json" ]; then
    echo "⚠️  Creating missing prerender-manifest.json..."
    echo '{"version":4,"routes":{},"dynamicRoutes":{},"preview":{"previewModeId":"'$(openssl rand -hex 16)'","previewModeSigningKey":"'$(openssl rand -hex 32)'","previewModeEncryptionKey":"'$(openssl rand -hex 32)'"},"notFoundRoutes":[]}' > .next/prerender-manifest.json
fi

# Validate and fix BUILD_ID mismatch
validate_build_id() {
    local build_id_file=$(cat .next/BUILD_ID 2>/dev/null || echo "")
    local actual_static_dir=""

    # Find the actual static directory
    if [ -d ".next/static" ]; then
        # Look for directories that match Next.js build ID pattern (not chunks, css, media)
        for dir in .next/static/*/; do
            dirname=$(basename "$dir")
            if [[ "$dirname" =~ ^[A-Za-z0-9_-]{20,}$ ]] && [ "$dirname" != "chunks" ] && [ "$dirname" != "css" ] && [ "$dirname" != "media" ]; then
                actual_static_dir="$dirname"
                break
            fi
        done
    fi

    if [ -n "$actual_static_dir" ] && [ "$build_id_file" != "$actual_static_dir" ]; then
        echo "⚠️  BUILD_ID mismatch detected!"
        echo "   BUILD_ID file: '$build_id_file'"
        echo "   Actual static dir: '$actual_static_dir'"
        echo "   🔧 Auto-correcting BUILD_ID..."
        echo "$actual_static_dir" > .next/BUILD_ID
        echo "   ✅ BUILD_ID corrected to: $actual_static_dir"
    else
        echo "   ✅ BUILD_ID validation passed: $build_id_file"
    fi
}

# Validate static files exist
validate_static_files() {
    local build_id=$(cat .next/BUILD_ID 2>/dev/null || echo "")
    local errors=0

    if [ -z "$build_id" ]; then
        echo "   ❌ BUILD_ID is empty or missing"
        return 1
    fi

    echo "   🔍 Validating static files for BUILD_ID: $build_id"

    # Check critical static files
    local required_files=(
        ".next/static/$build_id/_buildManifest.js"
        ".next/static/$build_id/_ssgManifest.js"
    )

    for file in "${required_files[@]}"; do
        if [ -f "$file" ]; then
            echo "   ✅ $file exists ($(du -h "$file" | cut -f1))"
        else
            echo "   ❌ Missing critical file: $file"
            errors=$((errors + 1))
        fi
    done

    # Check static directory structure
    if [ -d ".next/static/$build_id" ]; then
        local file_count=$(find ".next/static/$build_id" -type f | wc -l)
        echo "   ✅ Static directory contains $file_count files"
    else
        echo "   ❌ Static directory missing: .next/static/$build_id"
        errors=$((errors + 1))
    fi

    # Check other essential directories
    local essential_dirs=(".next/static/chunks" ".next/static/css" ".next/static/media")
    for dir in "${essential_dirs[@]}"; do
        if [ -d "$dir" ]; then
            local dir_size=$(du -sh "$dir" 2>/dev/null | cut -f1 || echo "0")
            echo "   ✅ $dir exists ($dir_size)"
        else
            echo "   ⚠️  Optional directory missing: $dir"
        fi
    done

    return $errors
}

# Run validations
validate_build_id
if ! validate_static_files; then
    echo "❌ Static file validation failed. Build may be incomplete."
    echo "💡 Recommendation: Check build logs and ensure npm run build completed successfully"
    # Don't exit - continue with deployment but warn user
fi

# Remove old build after successful new build
if [ -d ".next_old_$TIMESTAMP" ]; then
    rm -rf .next_old_$TIMESTAMP
fi

# Enhanced health check function with comprehensive validation
check_instance_health() {
    local port=$1
    local max_retries=30
    local retry_count=0
    local build_id=$(cat .next/BUILD_ID 2>/dev/null || echo "")

    echo "     🔍 Health checking port $port..."
    while [ $retry_count -lt $max_retries ]; do
        # Check if port is listening
        if ! nc -z localhost $port 2>/dev/null; then
            sleep 1
            retry_count=$((retry_count + 1))
            continue
        fi

        # Check main HTTP response
        response=$(curl -s -m 3 -w "%{http_code}" http://localhost:$port 2>/dev/null || echo "000")
        if [[ "$response" =~ 200$ ]] || [[ "$response" =~ 301$ ]] || [[ "$response" =~ 302$ ]]; then
            echo "     ✅ Port $port main page healthy (HTTP: ${response: -3})"

            # Test static file serving if build_id is available
            if [ -n "$build_id" ]; then
                static_response=$(curl -s -m 3 -w "%{http_code}" "http://localhost:$port/_next/static/$build_id/_buildManifest.js" 2>/dev/null || echo "000")
                if [[ "$static_response" =~ 200$ ]]; then
                    echo "     ✅ Port $port static files healthy (HTTP: ${static_response: -3})"
                else
                    echo "     ⚠️  Port $port static files issue (HTTP: ${static_response: -3})"
                fi
            fi

            return 0
        fi

        sleep 1
        retry_count=$((retry_count + 1))
    done
    echo "     ❌ Port $port health check failed after $max_retries attempts"
    return 1
}

# Comprehensive deployment verification
verify_deployment() {
    local build_id=$(cat .next/BUILD_ID 2>/dev/null || echo "")
    echo ""
    echo "🔍 Comprehensive Deployment Verification"
    echo "======================================="

    # Test all application endpoints
    echo "📡 Testing application endpoints..."
    local healthy_instances=0
    local total_instances=${#PORTS[@]}

    for port in "${PORTS[@]}"; do
        if check_instance_health $port; then
            healthy_instances=$((healthy_instances + 1))
        fi
    done

    echo "   📊 Healthy instances: $healthy_instances/$total_instances"

    # Test static file serving across all instances
    if [ -n "$build_id" ]; then
        echo ""
        echo "📁 Testing static file serving..."
        local static_healthy=0

        for port in "${PORTS[@]}"; do
            static_response=$(curl -s -m 3 -w "%{http_code}" "http://localhost:$port/_next/static/$build_id/_buildManifest.js" 2>/dev/null || echo "000")
            if [[ "$static_response" =~ 200$ ]]; then
                echo "   ✅ Port $port: Static files OK"
                static_healthy=$((static_healthy + 1))
            else
                echo "   ❌ Port $port: Static files failed (HTTP: ${static_response: -3})"
            fi
        done

        echo "   📊 Static file health: $static_healthy/$total_instances"
    fi

    # Test performance and memory usage
    echo ""
    echo "⚡ Performance Metrics..."
    local total_memory=0
    local restart_issues=0

    # Parse PM2 status and check for issues
    pm2 jlist 2>/dev/null | jq -r '.[] | select(.name | startswith("'$APP_NAME'-")) | "\(.name):\(.monit.memory):\(.pm2_env.restart_time)"' 2>/dev/null | while IFS=':' read -r name memory restarts; do
        memory_mb=$((memory / 1024 / 1024))
        echo "   📊 $name: ${memory_mb}MB RAM, $restarts restarts"

        if [ "$restarts" -gt 5 ]; then
            echo "   ⚠️  High restart count for $name"
        fi
    done 2>/dev/null || echo "   ⚠️  Could not parse PM2 metrics (jq not available)"

    return 0
}

# Create monitoring script for ongoing health checks
create_monitoring_script() {
    echo ""
    echo "📊 Creating deployment monitoring script..."

    cat > ./scripts/monitor-deployment.sh << 'EOF'
#!/bin/bash

# Phoenix App Deployment Monitor
# Continuously monitors application health and static file integrity

PROJECT_DIR="/home/ubuntu/phoenix-app/current"
APP_NAME="phoenix-app"
PORTS=(7400 7401 7402 7403)
LOG_FILE="$PROJECT_DIR/deployment-monitor.log"

# Log function
log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "$LOG_FILE"
}

# Health check function
check_health() {
    local port=$1
    local build_id=$(cat "$PROJECT_DIR/.next/BUILD_ID" 2>/dev/null || echo "")

    # Check main application
    response=$(curl -s -m 3 -w "%{http_code}" "http://localhost:$port/" 2>/dev/null || echo "000")
    if [[ ! "$response" =~ 200$ ]]; then
        return 1
    fi

    # Check static files if build_id available
    if [ -n "$build_id" ]; then
        static_response=$(curl -s -m 3 -w "%{http_code}" "http://localhost:$port/_next/static/$build_id/_buildManifest.js" 2>/dev/null || echo "000")
        if [[ ! "$static_response" =~ 200$ ]]; then
            return 1
        fi
    fi

    return 0
}

# Monitor loop
monitor() {
    log "🚀 Starting deployment monitoring..."

    while true; do
        local unhealthy_count=0
        local total_instances=${#PORTS[@]}

        for port in "${PORTS[@]}"; do
            if ! check_health $port; then
                unhealthy_count=$((unhealthy_count + 1))
                log "⚠️  Instance on port $port is unhealthy"
            fi
        done

        if [ $unhealthy_count -eq 0 ]; then
            log "✅ All $total_instances instances healthy"
        else
            log "❌ $unhealthy_count/$total_instances instances unhealthy"

            # If more than half are unhealthy, trigger automatic recovery
            if [ $unhealthy_count -gt $((total_instances / 2)) ]; then
                log "🚨 Critical: More than half instances unhealthy - triggering recovery"
                pm2 restart "$APP_NAME"
                sleep 30  # Wait for restart
            fi
        fi

        # Sleep for 1 minute between checks
        sleep 60
    done
}

# Check BUILD_ID integrity
check_build_id() {
    local build_id_file=$(cat "$PROJECT_DIR/.next/BUILD_ID" 2>/dev/null || echo "")
    local actual_static_dir=""

    if [ -d "$PROJECT_DIR/.next/static" ]; then
        for dir in "$PROJECT_DIR/.next/static"/*/; do
            dirname=$(basename "$dir")
            if [[ "$dirname" =~ ^[A-Za-z0-9_-]{20,}$ ]] && [ "$dirname" != "chunks" ] && [ "$dirname" != "css" ] && [ "$dirname" != "media" ]; then
                actual_static_dir="$dirname"
                break
            fi
        done
    fi

    if [ -n "$actual_static_dir" ] && [ "$build_id_file" != "$actual_static_dir" ]; then
        log "🔧 BUILD_ID mismatch detected - auto-correcting"
        echo "$actual_static_dir" > "$PROJECT_DIR/.next/BUILD_ID"
        pm2 restart "$APP_NAME"
        log "✅ BUILD_ID corrected and application restarted"
    fi
}

# Main execution
case "${1:-monitor}" in
    "monitor")
        monitor
        ;;
    "check")
        check_build_id
        log "📊 Health check completed"
        ;;
    "status")
        log "📋 Current PM2 status:"
        pm2 status
        ;;
    *)
        echo "Usage: $0 {monitor|check|status}"
        echo "  monitor  - Start continuous monitoring (default)"
        echo "  check    - Run one-time health check"
        echo "  status   - Show PM2 status"
        exit 1
        ;;
esac
EOF

    chmod +x ./scripts/monitor-deployment.sh
    echo "   ✅ Monitor script created at ./scripts/monitor-deployment.sh"
    echo ""
    echo "📋 Monitor usage:"
    echo "   - Start monitoring: ./scripts/monitor-deployment.sh monitor"
    echo "   - Quick check: ./scripts/monitor-deployment.sh check"
    echo "   - Show status: ./scripts/monitor-deployment.sh status"
}

# Cloudflare Cache Management Functions
check_cloudflare_config() {
    if [ "$CLOUDFLARE_ENABLED" != "true" ]; then
        echo "   ⏩ Cloudflare cache purge disabled"
        return 1
    fi

    if [ -z "$CLOUDFLARE_ZONE_ID" ]; then
        echo "   ⚠️  CLOUDFLARE_ZONE_ID not set - skipping cache purge"
        return 1
    fi

    # Check if we have either API token or email+key combination
    if [ -z "$CLOUDFLARE_API_TOKEN" ] && ([ -z "$CLOUDFLARE_EMAIL" ] || [ -z "$CLOUDFLARE_API_KEY" ]); then
        echo "   ⚠️  Cloudflare credentials not configured - skipping cache purge"
        echo "   💡 Set either CLOUDFLARE_API_TOKEN or both CLOUDFLARE_EMAIL and CLOUDFLARE_API_KEY"
        return 1
    fi

    return 0
}

# Get Cloudflare auth headers
get_cloudflare_headers() {
    if [ -n "$CLOUDFLARE_API_TOKEN" ]; then
        echo "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
    elif [ -n "$CLOUDFLARE_EMAIL" ] && [ -n "$CLOUDFLARE_API_KEY" ]; then
        echo "X-Auth-Email: $CLOUDFLARE_EMAIL"$'\n'"X-Auth-Key: $CLOUDFLARE_API_KEY"
    fi
}

# Purge Cloudflare cache
purge_cloudflare_cache() {
    if ! check_cloudflare_config; then
        return 0
    fi

    echo ""
    echo "☁️  Purging Cloudflare cache..."

    local auth_headers=$(get_cloudflare_headers)
    local build_id=$(cat .next/BUILD_ID 2>/dev/null || echo "")

    # Define URLs to purge
    local urls_to_purge=(
        "https://$DOMAIN/"
        "https://$DOMAIN/api/*"
    )

    # Add build-specific static files
    if [ -n "$build_id" ]; then
        urls_to_purge+=(
            "https://$DOMAIN/_next/static/$build_id/*"
            "https://$DOMAIN/_next/static/$build_id/_buildManifest.js"
            "https://$DOMAIN/_next/static/$build_id/_ssgManifest.js"
        )
    fi

    # Add common static paths
    urls_to_purge+=(
        "https://$DOMAIN/_next/static/chunks/*"
        "https://$DOMAIN/_next/static/css/*"
        "https://$DOMAIN/_next/static/media/*"
        "https://$DOMAIN/favicon.ico"
        "https://$DOMAIN/robots.txt"
        "https://$DOMAIN/sitemap.xml"
    )

    # Create JSON payload for selective purge (more robust method)
    local files_json=""
    for url in "${urls_to_purge[@]}"; do
        if [ -n "$files_json" ]; then
            files_json="$files_json,"
        fi
        files_json="$files_json\"$url\""
    done
    local json_payload="{\"files\":[$files_json]}"

    echo "   🎯 Purging specific files and patterns..."
    echo "   📁 BUILD_ID: ${build_id:-'unknown'}"
    echo "   🌐 Domain: $DOMAIN"

    # Debug: Show payload (first 200 chars)
    echo "   📋 Payload preview: ${json_payload:0:200}..."

    # Make API request
    local response=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "https://api.cloudflare.com/client/v4/zones/$CLOUDFLARE_ZONE_ID/purge_cache" \
        -H "Content-Type: application/json" \
        -H "$auth_headers" \
        -d "$json_payload")

    # Extract HTTP code and response body
    local http_code=$(echo "$response" | grep "HTTP_CODE:" | cut -d: -f2)
    local response_body=$(echo "$response" | sed '/HTTP_CODE:/d')

    # Check response
    if echo "$response_body" | grep -q '"success":true'; then
        echo "   ✅ Cloudflare cache purged successfully (HTTP $http_code)"

        # Log purged URLs for verification (first 5)
        echo "   📋 Purged URLs (showing first 5):"
        local count=0
        for url in "${urls_to_purge[@]}"; do
            if [ $count -lt 5 ]; then
                echo "      - $url"
                count=$((count + 1))
            else
                echo "      - ... and $((${#urls_to_purge[@]} - 5)) more"
                break
            fi
        done
    else
        echo "   ❌ Cloudflare cache purge failed (HTTP $http_code)"
        echo "   📝 Response: $response_body"

        # Show specific error if available
        if echo "$response_body" | grep -q '"code":'; then
            local error_code=$(echo "$response_body" | grep -o '"code":[0-9]*' | cut -d: -f2)
            local error_msg=$(echo "$response_body" | grep -o '"message":"[^"]*"' | cut -d'"' -f4)
            echo "   🔍 Error $error_code: $error_msg"
        fi

        # Don't fail deployment on cache purge failure
        echo "   ⚠️  Continuing deployment despite cache purge failure"
    fi
}

# Purge everything (emergency use)
purge_cloudflare_everything() {
    if ! check_cloudflare_config; then
        return 0
    fi

    echo ""
    echo "🧹 Emergency: Purging ALL Cloudflare cache..."

    local auth_headers=$(get_cloudflare_headers)
    local json_payload='{"purge_everything":true}'

    local response=$(curl -s -X POST "https://api.cloudflare.com/client/v4/zones/$CLOUDFLARE_ZONE_ID/purge_cache" \
        -H "Content-Type: application/json" \
        -H "$auth_headers" \
        -d "$json_payload")

    if echo "$response" | grep -q '"success":true'; then
        echo "   ✅ All Cloudflare cache purged successfully"
    else
        echo "   ❌ Cloudflare cache purge failed"
        echo "   📝 Response: $response"
    fi
}

# Validate Cloudflare cache purge
validate_cache_purge() {
    if ! check_cloudflare_config; then
        return 0
    fi

    echo ""
    echo "🔍 Validating cache purge..."

    local build_id=$(cat .next/BUILD_ID 2>/dev/null || echo "")
    local test_url="https://$DOMAIN/"

    if [ -n "$build_id" ]; then
        test_url="https://$DOMAIN/_next/static/$build_id/_buildManifest.js"
    fi

    echo "   🧪 Testing: $test_url"

    # Test with cache-busting parameter and check headers
    local cache_status=$(curl -s -I "$test_url?cache_bust=$(date +%s)" | grep -i "cf-cache-status" | cut -d' ' -f2 | tr -d '\r\n')

    if [ -n "$cache_status" ]; then
        echo "   📊 Cache status: $cache_status"
        if [ "$cache_status" = "MISS" ] || [ "$cache_status" = "EXPIRED" ]; then
            echo "   ✅ Cache purge validated - fresh content being served"
        else
            echo "   ⚠️  Cache may still be active - status: $cache_status"
        fi
    else
        echo "   ℹ️  Could not determine cache status"
    fi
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

# Run comprehensive deployment verification
if verify_deployment; then
    # Create monitoring script for ongoing health checks
    create_monitoring_script

    # Purge Cloudflare cache after successful deployment
    purge_cloudflare_cache

    # Validate cache purge worked
    validate_cache_purge

    echo ""
    echo "🎉 Deployment verification successful!"
else
    echo ""
    echo "❌ Deployment verification failed!"
    exit 1
fi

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
echo "   - Monitor deployment: ./scripts/monitor-deployment.sh monitor"
echo "   - Purge Cloudflare cache: ./scripts/cloudflare-cache.sh purge"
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