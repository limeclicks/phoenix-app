#!/bin/bash

# Local deployment script for testing
# This script simulates the GitHub Actions deployment locally

echo "🧪 Running local deployment test..."

# Check if we're in the correct directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Run the deployment script
if [ -f "scripts/deploy.sh" ]; then
    echo "🚀 Running deployment script..."
    ./scripts/deploy.sh
else
    echo "❌ Error: scripts/deploy.sh not found"
    exit 1
fi

echo "✅ Local deployment test completed!"