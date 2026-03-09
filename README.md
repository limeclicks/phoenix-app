# Phoenix App — audiosocket.com

Next.js 15 application (Pages Router) powering [audiosocket.com](https://audiosocket.com).

## Tech Stack

- **Framework:** Next.js 15 (Pages Router)
- **UI:** Ant Design, SCSS Modules
- **State:** Redux Toolkit (RTK Query)
- **Payments:** Stripe
- **Realtime:** Ably
- **Audio:** WaveSurfer.js
- **Infrastructure:** Cloudflare (Pro + Load Balancer), Nginx, PM2

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Servers

| Server | IP | CPUs | Role |
|--------|-----|------|------|
| 1 | 87.99.132.59 | 4 | Primary pool |
| 2 | 185.218.125.180 | 8 | Primary pool |
| 3 | 207.244.250.194 | 8 | Fallback pool |

**Server paths:**
- App: `/var/www/phoenix-app/current/`
- Env: `/var/www/phoenix-app/shared/.env` (symlinked into app)
- PM2 config: `ecosystem.production.config.js` (port 3000, cluster mode)
- Nginx: `/etc/nginx/sites-available/phoenix-app`

**Staging server:** `185.217.126.238` (port 6500, PM2 config: `ecosystem.config.js`)

## Deployment

### Deploy to Production

```bash
# Deploy main branch (default)
./deploy-production.sh

# Deploy a specific branch
./deploy-production.sh branch-name
```

The script performs a **rolling deployment** across all 3 servers:
1. Pulls latest code from the specified branch
2. Installs dependencies (`npm ci`)
3. Builds Next.js (`npm run build`)
4. Reloads PM2 (zero-downtime rolling restart)
5. Runs health check on each server before proceeding to the next
6. Purges Cloudflare cache after all servers are deployed

If any server fails, deployment stops immediately — remaining servers stay on the previous version.

### Deploy to Staging

```bash
pm2 deploy ecosystem.config.js staging
```

## Environment Variables

Environment variables are stored at `/var/www/phoenix-app/shared/.env` on each server and symlinked into the app directory.

### Sync .env Across Servers

Use the `sync-env.sh` script to manage environment variables centrally:

```bash
# Pull current .env from server 1 (source of truth) for editing
./scripts/sync-env.sh --pull

# Edit the file locally
nano ./env-production

# Push to all servers (shows diff + asks for confirmation)
./scripts/sync-env.sh ./env-production

# Or sync server 1's .env to all other servers
./scripts/sync-env.sh
```

After syncing, redeploy or reload PM2 for changes to take effect:

```bash
# Full redeploy
./deploy-production.sh

# Or just reload PM2 on each server (if only runtime env vars changed)
ssh ubuntu@87.99.132.59 "cd /var/www/phoenix-app/current && pm2 reload ecosystem.production.config.js"
```

## Cloudflare

- **Zone:** audiosocket.com
- **Plan:** Pro + Load Balancer
- **SSL:** Full (strict) with origin certificates
- **Load Balancer:** Primary pool (servers 1+2), Fallback pool (server 3)
- **Health checks:** HTTPS on `/api/health` every 60s, 5 retries before marking down

### Cache Rules (Page Rules)

| Pattern | Browser Cache | Edge Cache |
|---------|--------------|------------|
| `*audiosocket.com/_next/static/*` | 1 year | 30 days |
| `*audiosocket.com/_next/image/*` | — | 1 day (+ Polish) |
| `*audiosocket.com/*.mp4` | 30 days | 30 days |
| `*audiosocket.com/*.png` | 30 days | 30 days |
| Everything else | 30 days (global TTL) | — |

### Enabled Features

Brotli, HTTP/3, H2 Prioritization, Early Hints, 0-RTT, Polish (lossless + WebP), Mirage, Always Online, Auto HTTPS Rewrites

**Rocket Loader:** OFF (breaks React hydration)
