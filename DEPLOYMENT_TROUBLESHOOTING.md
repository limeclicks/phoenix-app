# Phoenix App Deployment Troubleshooting Guide

## Common Issues and Solutions

### 1. Next.js Static File 404 Errors

**Symptoms:**
- Browser shows 404 errors for `_buildManifest.js` and `_ssgManifest.js`
- Console errors: `GET /_next/static/[BUILD_ID]/_buildManifest.js net::ERR_ABORTED 404`

**Root Cause:**
- Next.js processes not restarted after new build
- Build ID mismatch between cached HTML and current build

**Solution:**
```bash
# 1. Restart all PM2 processes
pm2 restart phoenix-app-1 phoenix-app-2 phoenix-app-3 phoenix-app-4

# 2. Reload nginx
sudo systemctl reload nginx

# 3. Clear Cloudflare cache if applicable
```

### 2. PM2 "Script already launched" Error

**Symptoms:**
- `[PM2][ERROR] Script already launched, add -f option to force re-execution`

**Root Cause:**
- Deployment script tries to start PM2 processes that already exist

**Solution:**
- Deploy script now includes `-f` flag automatically
- Clean up orphaned processes before deployment

### 3. Internal Server Error / 502 Bad Gateway

**Symptoms:**
- Website shows "Internal Server Error" or 502 Bad Gateway
- PM2 processes show high restart counts

**Root Cause:**
- PM2 working directory mismatch
- Next.js looking for files in wrong directory

**Solution:**
```bash
# Stop all processes
pm2 delete all

# Start with correct working directory
cd /home/ubuntu/phoenix-app/current
PORT=6500 pm2 start --cwd /home/ubuntu/phoenix-app/current ./node_modules/next/dist/bin/next --name 'phoenix-app-1' -- start
PORT=6501 pm2 start --cwd /home/ubuntu/phoenix-app/current ./node_modules/next/dist/bin/next --name 'phoenix-app-2' -- start
PORT=6502 pm2 start --cwd /home/ubuntu/phoenix-app/current ./node_modules/next/dist/bin/next --name 'phoenix-app-3' -- start
PORT=6503 pm2 start --cwd /home/ubuntu/phoenix-app/current ./node_modules/next/dist/bin/next --name 'phoenix-app-4' -- start
```

### 4. Missing Static Pages Error

**Symptoms:**
- `MissingStaticPage [Error]: Failed to load static file for page`
- `ENOENT: no such file or directory, open '.next/server/pages/[page].html'`

**Root Cause:**
- Incomplete build or build failure
- Missing prerender manifest

**Solution:**
```bash
# 1. Clean rebuild
rm -rf .next
npm run build

# 2. Verify build completed
ls -la .next/server/pages/

# 3. Check for build errors in logs
npm run build 2>&1 | tee build.log
```

## Deployment Best Practices

### 1. Zero-Downtime Deployment Steps

```bash
# Always use the deployment script
./scripts/deploy.sh
```

The deployment script now includes:
- ✅ Nginx cache clearing
- ✅ PM2 process cleanup
- ✅ Correct working directory (`--cwd`)
- ✅ Force restart flag (`-f`)
- ✅ Health checks
- ✅ Rolling deployment strategy

### 2. Manual Deployment (Emergency)

If deployment script fails:

```bash
# 1. Stop all instances
pm2 delete all

# 2. Build application
npm install --production
npm run build

# 3. Start instances manually
cd /home/ubuntu/phoenix-app/current
PORT=6500 pm2 start --cwd $(pwd) ./node_modules/next/dist/bin/next --name 'phoenix-app-1' -- start
PORT=6501 pm2 start --cwd $(pwd) ./node_modules/next/dist/bin/next --name 'phoenix-app-2' -- start
PORT=6502 pm2 start --cwd $(pwd) ./node_modules/next/dist/bin/next --name 'phoenix-app-3' -- start
PORT=6503 pm2 start --cwd $(pwd) ./node_modules/next/dist/bin/next --name 'phoenix-app-4' -- start

# 4. Reload nginx
sudo systemctl reload nginx

# 5. Save PM2 config
pm2 save
```

### 3. Health Check Commands

```bash
# Check PM2 status
pm2 status

# Test local endpoints
curl -I http://localhost:6500
curl -I http://localhost:6501
curl -I http://localhost:6502
curl -I http://localhost:6503

# Test external website
curl -I http://lidcore.com

# Check recent logs
pm2 logs --lines 20

# Monitor real-time
pm2 monit
```

## File Structure Verification

### Required Files After Build:
```
.next/
├── BUILD_ID                           # Current build identifier
├── build-manifest.json               # Build manifest
├── prerender-manifest.json           # Prerender manifest
├── static/
│   └── [BUILD_ID]/
│       ├── _buildManifest.js         # Build manifest JS
│       └── _ssgManifest.js           # SSG manifest JS
└── server/
    └── pages/                        # Server-side rendered pages
```

### Verification Commands:
```bash
# Check build ID
cat .next/BUILD_ID

# Verify static files exist
ls -la .next/static/$(cat .next/BUILD_ID)/

# Check server pages
ls -la .next/server/pages/
```

## Environment Requirements

- **Node.js**: 20.19.5 (via NVM)
- **PM2**: Latest version
- **Nginx**: Running and configured
- **Working Directory**: `/home/ubuntu/phoenix-app/current`

## Emergency Contacts

If issues persist:
1. Check GitHub Actions deployment logs
2. Review PM2 logs: `pm2 logs`
3. Check nginx error logs: `sudo tail -f /var/log/nginx/error.log`
4. Monitor system resources: `htop`

## Automated Monitoring & Validation

### 1. BUILD_ID Auto-Correction

The deployment script now automatically detects and fixes BUILD_ID mismatches:

```bash
# Manual BUILD_ID check
./scripts/monitor-deployment.sh check
```

**What it does:**
- Compares `.next/BUILD_ID` file with actual static directory names
- Automatically corrects mismatches and restarts application
- Prevents 404 errors for static files

### 2. Deployment Monitoring Script

A comprehensive monitoring script is automatically created during deployment:

```bash
# Start continuous monitoring (runs every minute)
./scripts/monitor-deployment.sh monitor

# One-time health check
./scripts/monitor-deployment.sh check

# Show PM2 status
./scripts/monitor-deployment.sh status
```

**Features:**
- ✅ Continuous health monitoring of all instances
- ✅ Automatic BUILD_ID mismatch detection and correction
- ✅ Static file integrity verification
- ✅ Automatic recovery when >50% instances fail
- ✅ Detailed logging to `deployment-monitor.log`

### 3. Enhanced Health Checks

The deployment script now includes comprehensive validation:

```bash
# Validates during deployment:
# ✅ Application response (HTTP 200)
# ✅ Static file serving (_buildManifest.js, _ssgManifest.js)
# ✅ BUILD_ID consistency
# ✅ PM2 process stability
# ✅ All required static files exist
```

## New Deployment Features

### 1. Static File Validation

During deployment, all critical static files are verified:
- `_buildManifest.js` - Build manifest
- `_ssgManifest.js` - Static generation manifest
- `webpack.js` - Webpack runtime
- CSS and media assets

### 2. Zero-Downtime Deployment with Verification

The enhanced deployment process:

1. **Pre-deployment validation** - BUILD_ID correction, integrity checks
2. **Rolling deployment** - One instance at a time
3. **Health verification** - Each instance tested before proceeding
4. **Post-deployment verification** - Comprehensive system validation
5. **Monitoring setup** - Automatic monitoring script creation

### 3. Automatic Recovery

If monitoring detects issues:
- **Single instance failure**: Logged and monitored
- **Multiple instance failure**: Automatic PM2 restart
- **BUILD_ID mismatch**: Auto-correction and restart
- **Static file errors**: Detected and logged

## Cloudflare Cache Management

### 1. Automatic Cache Purge

During deployment, Cloudflare cache is automatically purged for:
- Main pages (`/`, `/api/*`)
- Build-specific static files (`/_next/static/[BUILD_ID]/*`)
- Common static assets (CSS, JS, media files)
- Manifest files (`_buildManifest.js`, `_ssgManifest.js`)

### 2. Manual Cache Management

Use the dedicated Cloudflare script for manual operations:

```bash
# Check configuration status
./scripts/cloudflare-cache.sh status

# Purge specific files (recommended)
./scripts/cloudflare-cache.sh purge

# Emergency: purge everything
./scripts/cloudflare-cache.sh purge-all

# Validate cache purge worked
./scripts/cloudflare-cache.sh validate
```

### 3. Setup Cloudflare Integration

**Step 1: Get your credentials**
- Zone ID: Cloudflare Dashboard → Your Domain → API section
- API Token: Dashboard → My Profile → API Tokens → Create Token

**Step 2: Configure environment variables**
```bash
# Copy the template
cp scripts/cloudflare-config.template .env

# Edit with your credentials
nano .env

# Source the configuration
source .env
```

**Step 3: Test the configuration**
```bash
./scripts/cloudflare-cache.sh status
```

### 4. Required Permissions for API Token

Create a Custom Token with these permissions:
- **Zone:Zone Settings:Read**
- **Zone:Zone:Read**
- **Zone:Cache Purge:Edit**

Include your specific zone in "Zone Resources".

### 5. Troubleshooting Cache Issues

**Problem**: Static files still showing old content after deployment
```bash
# Check cache status
./scripts/cloudflare-cache.sh validate

# Force purge everything
./scripts/cloudflare-cache.sh purge-all

# Check BUILD_ID consistency
cat .next/BUILD_ID
ls .next/static/
```

**Problem**: Cloudflare purge fails
```bash
# Check configuration
./scripts/cloudflare-cache.sh status

# Verify credentials are correct
# Check API token permissions in Cloudflare dashboard
```

## Recent Fixes Applied

- ✅ Added nginx reload to deployment script
- ✅ Fixed PM2 working directory issue with `--cwd` flag
- ✅ Added force restart flag `-f` to handle existing processes
- ✅ Improved error handling and cleanup
- ✅ Added health checks and verification steps
- ✅ **NEW**: Automatic BUILD_ID validation and correction
- ✅ **NEW**: Comprehensive static file validation
- ✅ **NEW**: Post-deployment verification system
- ✅ **NEW**: Continuous monitoring with auto-recovery
- ✅ **NEW**: Enhanced health checks for all instances
- ✅ **NEW**: Automatic Cloudflare cache purging
- ✅ **NEW**: Manual Cloudflare cache management tools
- ✅ **NEW**: Cache validation and status checking