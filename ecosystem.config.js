require('dotenv').config();

module.exports = {
  apps: [
    {
      name: 'phoenix-app',
      script: 'npm',
      args: 'start',
      env: {
        NODE_ENV: 'production',
        NODE_VERSION: '20.19.5',
      },
    },
  ],

  deploy: {
    staging: {
      user: 'ubuntu',
      host: '185.217.126.238',
      ref: 'origin/staging',
      repo: process.env.GITHUB_URL,
      path: '/home/ubuntu/phoenix-app',
      'post-deploy':
        'source ~/.nvm/nvm.sh && nvm use 20 && rm -rf node_modules package-lock.json && npm cache clean --force && npm install && npm run build && pm2 reload ecosystem.config.js --env production',
      env: {
        NODE_ENV: 'production',
        PORT: 6500,
        NODE_VERSION: '20.19.5',
      },
    },
    production: {
      user: 'ubuntu',
      host: 'your-production-host',
      ref: 'origin/main',
      repo: process.env.GITHUB_URL,
      path: '/home/ubuntu/phoenix-app-prod',
      'post-deploy':
        'source ~/.nvm/nvm.sh && nvm use 20 && rm -rf node_modules package-lock.json && npm cache clean --force && npm install && npm run build && pm2 reload ecosystem.config.js --env production',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        NODE_VERSION: '20.19.5',
      },
    }
  }
};
