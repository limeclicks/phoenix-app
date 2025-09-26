require('dotenv').config();

module.exports = {
  apps: [
    {
      name: 'audiosocket',
      script: 'npm',
      args: 'start',
      env: {
        NODE_ENV: 'production',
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
        'source ~/.nvm/nvm.sh && nvm use 20 && rm -rf node_modules package-lock.json && npm cache clean --force && npm install --legacy-peer-deps && node scripts/fix-rc-util.js && npm run build && pm2 reload ecosystem.config.js --env production',
      env: {
        NODE_ENV: 'production',
        PORT: 6500,
      },
    }
  }
};
