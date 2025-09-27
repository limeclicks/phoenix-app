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
