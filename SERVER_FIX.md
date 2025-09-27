# Server Fix Instructions

## Quick Fix for PM2 Communication Issues

### Step 1: SSH to Server
```bash
ssh ubuntu@185.217.126.238
```

### Step 2: Navigate to Project Directory
```bash
# Try the current directory first
cd /home/ubuntu/phoenix-app/current

# If that doesn't exist, try:
cd /home/ubuntu/phoenix-app
```

### Step 3: Copy and Run Fix Script
```bash
# Create the fix script
cat > server-fix.sh << 'EOF'
#!/bin/bash

# Phoenix App Server Fix Script
set -e

echo "🔧 Phoenix App Server Fix Script"
echo "================================="

# Navigate to the correct directory
SERVER_DIR="/home/ubuntu/phoenix-app/current"
if [ -d "$SERVER_DIR" ]; then
    echo "📂 Navigating to: $SERVER_DIR"
    cd "$SERVER_DIR"
elif [ -d "/home/ubuntu/phoenix-app" ]; then
    echo "📂 Navigating to: /home/ubuntu/phoenix-app"
    cd "/home/ubuntu/phoenix-app"
else
    echo "❌ Error: Project directory not found"
    exit 1
fi

echo "📍 Current directory: $(pwd)"

# Load NVM
echo "📦 Loading NVM..."
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
    source "$NVM_DIR/nvm.sh"
    nvm use 20.19.5
    echo "✅ Using Node.js: $(node --version)"
else
    echo "⚠️  NVM not found, using system Node.js: $(node --version)"
fi

# Kill PM2 daemon to reset it
echo "🛑 Killing PM2 daemon..."
pm2 kill 2>/dev/null || echo "PM2 daemon was not running"

# Wait a moment
sleep 2

# Start PM2 daemon
echo "🚀 Starting PM2 daemon..."
pm2 ping

# Kill any processes using port 6500
if command -v lsof >/dev/null 2>&1; then
    echo "🔍 Checking port 6500..."
    if lsof -ti:6500 >/dev/null 2>&1; then
        echo "⚠️  Killing processes on port 6500..."
        lsof -ti:6500 | xargs kill -9 2>/dev/null || true
        sleep 2
    fi
fi

# Create logs directory
mkdir -p logs

# Check if ecosystem.server.config.js exists
if [ ! -f "ecosystem.server.config.js" ]; then
    echo "📝 Creating ecosystem.server.config.js..."
    cat > ecosystem.server.config.js << 'EOFCONFIG'
require('dotenv').config();

module.exports = {
  apps: [
    {
      name: 'phoenix-app',
      script: 'npm',
      args: 'start',
      instances: 2,
      exec_mode: 'cluster',
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/phoenix-app-error.log',
      out_file: './logs/phoenix-app-out.log',
      log_file: './logs/phoenix-app-combined.log',
      time: true,
      env: {
        NODE_ENV: 'production',
        NODE_VERSION: '20.19.5',
        PORT: 6500,
      },
      env_staging: {
        NODE_ENV: 'staging',
        NODE_VERSION: '20.19.5',
        PORT: 6500,
      },
      env_production: {
        NODE_ENV: 'production',
        NODE_VERSION: '20.19.5',
        PORT: 6500,
      }
    }
  ]
};
EOFCONFIG
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm ci --only=production
fi

# Build if .next doesn't exist
if [ ! -d ".next" ]; then
    echo "🔨 Building application..."
    npm run build
fi

# Start the application
echo "🚀 Starting phoenix-app..."
pm2 start ecosystem.server.config.js --env production

# Wait for startup
sleep 10

# Check status
echo "📊 PM2 Status:"
pm2 status

# Save PM2 configuration
echo "💾 Saving PM2 configuration..."
pm2 save

# Test application
echo "🔍 Testing application on port 6500..."
MAX_RETRIES=6
RETRY_COUNT=0
while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
    if curl -f -s -m 10 http://localhost:6500 >/dev/null 2>&1; then
        echo "✅ Application is responding on port 6500"
        break
    else
        RETRY_COUNT=$((RETRY_COUNT + 1))
        echo "⏳ Attempt $RETRY_COUNT/$MAX_RETRIES - waiting for application..."
        sleep 10
    fi
done

# Final status
echo ""
echo "🎉 Server fix completed!"
echo "📋 Final Status:"
pm2 status
echo ""
echo "📝 If issues persist, check logs with: pm2 logs phoenix-app"
EOF

# Make it executable and run
chmod +x server-fix.sh
./server-fix.sh
```

### Alternative: Manual Steps

If the script doesn't work, run these commands manually:

```bash
# 1. Load NVM
export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"
nvm use 20.19.5

# 2. Kill PM2 daemon
pm2 kill

# 3. Check PM2 is working
pm2 ping

# 4. Kill any processes on port 6500
sudo lsof -ti:6500 | xargs sudo kill -9

# 5. Navigate to project directory
cd /home/ubuntu/phoenix-app/current  # or /home/ubuntu/phoenix-app

# 6. Install dependencies (if needed)
npm ci --only=production

# 7. Build (if needed)
npm run build

# 8. Create ecosystem config (if missing)
cat > ecosystem.server.config.js << 'EOF'
require('dotenv').config();

module.exports = {
  apps: [
    {
      name: 'phoenix-app',
      script: 'npm',
      args: 'start',
      instances: 2,
      exec_mode: 'cluster',
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/phoenix-app-error.log',
      out_file: './logs/phoenix-app-out.log',
      log_file: './logs/phoenix-app-combined.log',
      time: true,
      env: {
        NODE_ENV: 'production',
        NODE_VERSION: '20.19.5',
        PORT: 6500,
      }
    }
  ]
};
EOF

# 9. Start with PM2
mkdir -p logs
pm2 start ecosystem.server.config.js --env production

# 10. Check status
pm2 status
pm2 logs phoenix-app
```

### Verification

After running the fix:
```bash
# Check PM2 status
pm2 status

# Check if port 6500 is listening
ss -tlnp | grep :6500

# Test the application
curl -I http://localhost:6500

# View logs
pm2 logs phoenix-app
```

## Common Issues

1. **PM2 EPIPE errors**: Fixed by `pm2 kill` and restart
2. **Port conflicts**: Fixed by killing processes on port 6500
3. **Missing dependencies**: Fixed by `npm ci --only=production`
4. **Missing build**: Fixed by `npm run build`
5. **Wrong directory**: Script automatically finds the correct path