# Phoenix App Deployment

This document describes the deployment setup for the Phoenix App using PM2 and GitHub Actions.

## Overview

The application is configured to run with:
- **Node.js Version**: 20.19.5
- **Port**: 6500
- **PM2 Instances**: 2 (cluster mode)
- **Environment**: Production

## Files

### 1. `ecosystem.config.js`
PM2 configuration file that defines:
- Application name: `phoenix-app`
- Port: 6500
- Instances: 2 (cluster mode)
- Node.js version: 20.19.5

### 2. `scripts/deploy.sh`
Main deployment script that:
- Sets up Node.js 20.19.5 using NVM
- Installs dependencies
- Builds the application
- Manages PM2 processes
- Starts the app on port 6500 with 2 instances

### 3. `.github/workflows/deploy.yml`
GitHub Actions workflow for automated deployment

### 4. `scripts/local-deploy.sh`
Local testing script for the deployment process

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

## Local Testing

To test the deployment script locally:

```bash
# From the project root directory
./scripts/local-deploy.sh
```

## Manual Deployment

To deploy manually on the server:

```bash
# Navigate to project directory
cd /path/to/phoenix-app

# Run deployment script
./scripts/deploy.sh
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