#!/bin/bash

# Port Fix Script - Find and fix port conflicts

echo "🔍 Checking port 6500 usage..."

# Check what's using port 6500
echo "Processes using port 6500:"
sudo lsof -i :6500 2>/dev/null || echo "No processes found using lsof"

# Alternative check with netstat
echo ""
echo "Netstat check for port 6500:"
sudo netstat -tlnp | grep :6500 2>/dev/null || echo "No processes found using netstat"

# Alternative check with ss
echo ""
echo "SS check for port 6500:"
ss -tlnp | grep :6500 2>/dev/null || echo "No processes found using ss"

echo ""
echo "🛑 Killing all processes on port 6500..."

# Kill processes using port 6500 (multiple methods)
if command -v lsof >/dev/null 2>&1; then
    sudo lsof -ti:6500 | xargs sudo kill -9 2>/dev/null || echo "No processes to kill with lsof"
fi

# Alternative method with fuser
if command -v fuser >/dev/null 2>&1; then
    sudo fuser -k 6500/tcp 2>/dev/null || echo "No processes to kill with fuser"
fi

# Wait a moment
sleep 3

echo ""
echo "✅ Port 6500 should now be available"
echo "Checking again:"
ss -tlnp | grep :6500 || echo "Port 6500 is now free!"

echo ""
echo "🚀 You can now start your application on port 6500"