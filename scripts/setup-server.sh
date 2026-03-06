#!/bin/bash
set -euo pipefail

# Server Setup Script for Phoenix App
# Run this once on each new server to prepare it for deployments
# Usage: ssh ubuntu@SERVER_IP 'bash -s' < scripts/setup-server.sh

APP_DIR="/home/ubuntu/phoenix-app"
GITHUB_REPO="${1:?Usage: setup-server.sh <github-repo-url>}"
NODE_VERSION="20"

echo "=== Phoenix App Server Setup ==="

# System updates
echo "Updating system packages..."
sudo apt-get update -y
sudo apt-get upgrade -y
sudo apt-get install -y curl git build-essential

# Install NVM and Node.js
echo "Installing NVM and Node.js ${NODE_VERSION}..."
if [ ! -d "$HOME/.nvm" ]; then
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
fi
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && source "$NVM_DIR/nvm.sh"
nvm install "$NODE_VERSION"
nvm use "$NODE_VERSION"
nvm alias default "$NODE_VERSION"

# Install PM2
echo "Installing PM2..."
npm install -g pm2

# Clone repo
if [ ! -d "$APP_DIR" ]; then
  echo "Cloning repository..."
  git clone "$GITHUB_REPO" "$APP_DIR"
else
  echo "App directory exists, pulling latest..."
  cd "$APP_DIR"
  git pull
fi

cd "$APP_DIR"

# Install dependencies and build
echo "Installing dependencies..."
npm ci --production=false

echo "Building..."
npm run build

# Start PM2
echo "Starting PM2..."
pm2 start ecosystem.config.js
pm2 save

# Setup PM2 startup script
echo "Setting up PM2 startup..."
sudo env PATH=$PATH:$(which node) $(which pm2) startup systemd -u ubuntu --hp /home/ubuntu
pm2 save

echo "=== Setup complete ==="
echo "App running on ports 6500-6503"
echo "Run 'pm2 status' to check"
