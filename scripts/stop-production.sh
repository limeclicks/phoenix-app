#!/bin/bash

# Phoenix App Production Stop Script

echo "🛑 Stopping Phoenix App Production Instances..."

# Stop all phoenix-app instances
pm2 stop phoenix-app-1 phoenix-app-2 phoenix-app-3 phoenix-app-4 2>/dev/null || echo "Some instances were not running"

# Delete all phoenix-app instances
pm2 delete phoenix-app-1 phoenix-app-2 phoenix-app-3 phoenix-app-4 2>/dev/null || echo "Some instances were not found"

echo "✅ All Phoenix App instances stopped and removed"

# Show remaining processes
pm2 status