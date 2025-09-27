#!/bin/bash

# Phoenix App Deployment Script for PM2
# This script is designed to run with GitHub Actions using NVM 20.19.5

set -e  # Exit on any error

echo "🚀 Starting Phoenix App deployment..."

# Check if NVM is available and use Node.js 20.19.5
if [ -s "$HOME/.nvm/nvm.sh" ]; then
    echo "📦 Loading NVM..."
    source "$HOME/.nvm/nvm.sh"
    nvm use 20.19.5
else
    echo "⚠️  NVM not found, assuming Node.js 20.19.5 is already active"
fi

# Verify Node.js version
NODE_VERSION=$(node --version)
echo "📋 Using Node.js version: $NODE_VERSION"

if [[ ! "$NODE_VERSION" =~ ^v20\. ]]; then
    echo "❌ Error: Node.js version must be 20.x.x, current version is $NODE_VERSION"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --only=production

# Build the application
echo "🔨 Building the application..."
npm run build

# Install PM2 globally if not present
if ! command -v pm2 &> /dev/null; then
    echo "📦 Installing PM2 globally..."
    npm install -g pm2
fi

# Stop and delete existing PM2 processes
echo "🛑 Stopping existing PM2 processes..."
pm2 delete phoenix-app 2>/dev/null || echo "No existing phoenix-app process found"

# Kill any process using port 6500
echo "🔍 Checking for processes on port 6500..."
if lsof -ti:6500 &>/dev/null; then
    echo "⚠️  Killing existing processes on port 6500..."
    lsof -ti:6500 | xargs kill -9 2>/dev/null || true
fi

# Start the application with PM2
echo "🚀 Starting Phoenix App with PM2..."
pm2 start ecosystem.config.js --env production

# Save PM2 process list
echo "💾 Saving PM2 process list..."
pm2 save

# Setup PM2 startup script (for server reboots)
echo "⚙️  Setting up PM2 startup script..."
pm2 startup || echo "PM2 startup setup skipped (may require sudo)"

# Display PM2 status
echo "📊 PM2 Status:"
pm2 status

# Display application info
echo "✅ Deployment completed successfully!"
echo "🌐 Application is running on port 6500 with 2 processes"
echo "📝 Use 'pm2 logs phoenix-app' to view logs"
echo "📊 Use 'pm2 monit' to monitor the application"

# Wait a few seconds and test if the application is responding
echo "🔍 Testing application startup..."
sleep 10

if curl -f -s http://localhost:6500 > /dev/null; then
    echo "✅ Application is responding on port 6500"
else
    echo "⚠️  Application may still be starting up. Check logs with: pm2 logs phoenix-app"
fi