#!/bin/bash

# Phoenix App Cloudflare Cache Management Script
# Allows manual cache purging and validation

# Load configuration from environment or set defaults
DOMAIN="${CLOUDFLARE_DOMAIN:-www.lidcore.com}"
PROJECT_DIR="/home/ubuntu/phoenix-app/current"

# Source deployment script functions if available
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ -f "$SCRIPT_DIR/deploy.sh" ]; then
    # Extract just the Cloudflare functions
    source <(grep -A 200 "# Cloudflare Cache Management Functions" "$SCRIPT_DIR/deploy.sh" | head -n 200)
fi

# Help function
show_help() {
    echo "Phoenix App Cloudflare Cache Management"
    echo "======================================="
    echo ""
    echo "Usage: $0 [command]"
    echo ""
    echo "Commands:"
    echo "  purge       - Purge specific files (build artifacts, static files)"
    echo "  purge-all   - Purge entire cache (emergency use)"
    echo "  validate    - Check cache status after purge"
    echo "  status      - Show current cache configuration"
    echo "  debug       - Test API connectivity and permissions"
    echo "  help        - Show this help message"
    echo ""
    echo "Environment Variables Required:"
    echo "  CLOUDFLARE_ZONE_ID     - Your Cloudflare Zone ID"
    echo "  CLOUDFLARE_API_TOKEN   - API Token (recommended)"
    echo "  OR"
    echo "  CLOUDFLARE_EMAIL       - Your Cloudflare email"
    echo "  CLOUDFLARE_API_KEY     - Your Global API Key"
    echo ""
    echo "Optional:"
    echo "  CLOUDFLARE_DOMAIN      - Domain to purge (default: www.lidcore.com)"
    echo "  CLOUDFLARE_ENABLED     - Enable/disable purging (default: true)"
    echo ""
    echo "Examples:"
    echo "  # Set environment variables first"
    echo "  export CLOUDFLARE_ZONE_ID=\"your_zone_id\""
    echo "  export CLOUDFLARE_API_TOKEN=\"your_api_token\""
    echo ""
    echo "  # Then run commands"
    echo "  $0 purge"
    echo "  $0 validate"
    echo "  $0 status"
}

# Show configuration status
show_status() {
    echo "Cloudflare Cache Configuration Status"
    echo "===================================="
    echo ""
    echo "Domain: $DOMAIN"
    echo "Enabled: ${CLOUDFLARE_ENABLED:-true}"
    echo ""

    if [ -n "$CLOUDFLARE_ZONE_ID" ]; then
        echo "Zone ID: ${CLOUDFLARE_ZONE_ID:0:8}...${CLOUDFLARE_ZONE_ID: -4}"
    else
        echo "Zone ID: ❌ Not set"
    fi

    if [ -n "$CLOUDFLARE_API_TOKEN" ]; then
        echo "API Token: ✅ Set (${CLOUDFLARE_API_TOKEN:0:8}...)"
    elif [ -n "$CLOUDFLARE_EMAIL" ] && [ -n "$CLOUDFLARE_API_KEY" ]; then
        echo "Email: $CLOUDFLARE_EMAIL"
        echo "API Key: ✅ Set (${CLOUDFLARE_API_KEY:0:8}...)"
    else
        echo "Authentication: ❌ Not configured"
    fi

    echo ""

    # Check if BUILD_ID exists
    if [ -f "$PROJECT_DIR/.next/BUILD_ID" ]; then
        local build_id=$(cat "$PROJECT_DIR/.next/BUILD_ID")
        echo "Current BUILD_ID: $build_id"
    else
        echo "BUILD_ID: ❌ Not found"
    fi

    echo ""

    # Test connection
    if check_cloudflare_config; then
        echo "Status: ✅ Ready for cache operations"
    else
        echo "Status: ❌ Not configured properly"
    fi
}

# Debug function to test API connectivity
debug_cloudflare_api() {
    echo "Cloudflare API Debug Information"
    echo "==============================="
    echo ""

    if ! check_cloudflare_config; then
        echo "❌ Configuration check failed - see above errors"
        return 1
    fi

    echo "✅ Configuration appears valid"
    echo ""

    local auth_headers=$(get_cloudflare_headers)
    echo "🔐 Authentication method:"
    if [[ "$auth_headers" == *"Authorization: Bearer"* ]]; then
        echo "   Using API Token: ${CLOUDFLARE_API_TOKEN:0:10}..."
    else
        echo "   Using Email + API Key: $CLOUDFLARE_EMAIL"
    fi
    echo ""

    # Test Zone access first
    echo "🌐 Testing Zone access..."
    local zone_response=$(curl -s -X GET "https://api.cloudflare.com/client/v4/zones/$CLOUDFLARE_ZONE_ID" \
        -H "Content-Type: application/json" \
        -H "$auth_headers")

    echo "Zone API Response:"
    echo "$zone_response" | head -c 500
    echo ""

    if echo "$zone_response" | grep -q '"success":true'; then
        local zone_name=$(echo "$zone_response" | grep -o '"name":"[^"]*"' | cut -d'"' -f4)
        echo "✅ Zone access successful: $zone_name"
    else
        echo "❌ Zone access failed"
        echo "Common issues:"
        echo "   - Zone ID is incorrect"
        echo "   - API token doesn't have Zone:Zone:Read permission"
        echo "   - API token is not scoped to this zone"
        return 1
    fi
    echo ""

    # Test simple purge with minimal payload
    echo "🧹 Testing cache purge with simple payload..."
    local simple_payload='{"files":["https://'"$DOMAIN"'/test"]}'
    echo "Payload: $simple_payload"
    echo ""

    local purge_response=$(curl -s -X POST "https://api.cloudflare.com/client/v4/zones/$CLOUDFLARE_ZONE_ID/purge_cache" \
        -H "Content-Type: application/json" \
        -H "$auth_headers" \
        -d "$simple_payload")

    echo "Purge API Response:"
    echo "$purge_response"
    echo ""

    if echo "$purge_response" | grep -q '"success":true'; then
        echo "✅ Cache purge test successful"
    else
        echo "❌ Cache purge test failed"
        echo ""
        echo "🔍 Error analysis:"
        if echo "$purge_response" | grep -q '"code":6003'; then
            echo "   - Invalid request: Check your payload format"
        elif echo "$purge_response" | grep -q '"code":9103'; then
            echo "   - Access denied: API token lacks Zone:Cache Purge:Edit permission"
        elif echo "$purge_response" | grep -q '"code":1001'; then
            echo "   - Invalid Zone ID"
        else
            echo "   - Unknown error - see response above"
        fi
    fi
}

# Main script execution
case "${1:-help}" in
    "purge")
        if cd "$PROJECT_DIR" 2>/dev/null; then
            purge_cloudflare_cache
        else
            echo "❌ Could not access project directory: $PROJECT_DIR"
            exit 1
        fi
        ;;
    "purge-all"|"purge-everything")
        if cd "$PROJECT_DIR" 2>/dev/null; then
            echo "⚠️  WARNING: This will purge ALL cache for the entire zone!"
            read -p "Are you sure? (y/N): " -n 1 -r
            echo
            if [[ $REPLY =~ ^[Yy]$ ]]; then
                purge_cloudflare_everything
            else
                echo "❌ Operation cancelled"
            fi
        else
            echo "❌ Could not access project directory: $PROJECT_DIR"
            exit 1
        fi
        ;;
    "validate"|"check")
        if cd "$PROJECT_DIR" 2>/dev/null; then
            validate_cache_purge
        else
            echo "❌ Could not access project directory: $PROJECT_DIR"
            exit 1
        fi
        ;;
    "status"|"config")
        show_status
        ;;
    "debug"|"test")
        echo "🔍 Debugging Cloudflare API connection..."
        debug_cloudflare_api
        ;;
    "help"|"--help"|"-h")
        show_help
        ;;
    *)
        echo "❌ Unknown command: $1"
        echo ""
        show_help
        exit 1
        ;;
esac