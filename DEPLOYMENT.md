# Phoenix App Production Deployment

This document describes the production deployment setup for the Phoenix App using PM2 with multiple instances for high availability.

## Overview

The application runs with:
- **Node.js Version**: 20.19.5
- **Ports**: 6500, 6501, 6502, 6503
- **PM2 Instances**: 4 (fork mode)
- **Load Balancing**: Nginx upstream
- **Environment**: Production

## Files

### 1. `scripts/deploy-production.sh`
Production deployment script that:
- Uses Node.js 20.19.5 via NVM
- Installs dependencies and builds the app
- Starts 4 Next.js instances on ports 6500-6503
- Uses fork mode for stability
- Includes health checks and verification

### 2. `scripts/stop-production.sh`
Script to stop all production instances

### 3. `.github/workflows/deploy.yml`
GitHub Actions workflow for automated deployment

## GitHub Actions Setup

### Required Secrets

Configure these secrets in your GitHub repository settings:

```
HOST                # Server IP address (e.g., 185.217.126.238)
USERNAME           # SSH username (e.g., ubuntu)
SSH_KEY            # Private SSH key for server access
PORT               # SSH port (optional, defaults to 22)
DEPLOY_PATH        # Deployment path (optional, defaults to /home/ubuntu/phoenix-app)
```

### Workflow Triggers

The deployment workflow runs on:
- Push to `main` branch (production)
- Push to `staging` branch (staging)
- Manual trigger via GitHub Actions UI

## Quick Start

### Production Deployment

```bash
# Complete deployment: npm install + build + zero-downtime rollout
cd /home/ubuntu/phoenix-app/current
./scripts/deploy.sh
```

### Stop Production

```bash
# Stop all instances
./scripts/stop-production.sh
```

### Manual Commands

```bash
# Start individual instances
PORT=6500 pm2 start ./node_modules/next/dist/bin/next --name "phoenix-app-1" -- start
PORT=6501 pm2 start ./node_modules/next/dist/bin/next --name "phoenix-app-2" -- start
PORT=6502 pm2 start ./node_modules/next/dist/bin/next --name "phoenix-app-3" -- start
PORT=6503 pm2 start ./node_modules/next/dist/bin/next --name "phoenix-app-4" -- start
```

## PM2 Commands

Useful PM2 commands for managing the application:

```bash
# View application status
pm2 status

# View logs
pm2 logs phoenix-app

# Monitor application
pm2 monit

# Restart application
pm2 restart phoenix-app

# Stop application
pm2 stop phoenix-app

# Delete application
pm2 delete phoenix-app

# Save PM2 process list
pm2 save

# Resurrect saved processes
pm2 resurrect
```

## Troubleshooting

### Port Conflicts
If port 6500 is already in use:
```bash
# Check what's using the port
lsof -i :6500

# Kill processes using the port
lsof -ti:6500 | xargs kill -9
```

### Node.js Version Issues
Ensure Node.js 20.19.5 is installed and active:
```bash
# Install Node.js 20.19.5 via NVM
nvm install 20.19.5
nvm use 20.19.5

# Verify version
node --version
```

### PM2 Issues
If PM2 processes are not starting:
```bash
# Check PM2 logs
pm2 logs

# Reset PM2
pm2 kill
pm2 start ecosystem.config.js
```

## Architecture

The application runs in cluster mode with 2 instances for:
- **Load balancing**: Distributes requests across instances
- **High availability**: If one instance fails, the other continues
- **Performance**: Utilizes multiple CPU cores

## Monitoring

After deployment, monitor the application:
- Check PM2 status: `pm2 status`
- View real-time logs: `pm2 logs phoenix-app --lines 50`
- Monitor performance: `pm2 monit`
- Test endpoint: `curl http://localhost:6500`