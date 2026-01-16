require('dotenv').config();

module.exports = {
  apps: [
    {
      name: 'phoenix-app-1',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 6500',
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
      },
    },
    {
      name: 'phoenix-app-2',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 6501',
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
      },
    },
    {
      name: 'phoenix-app-3',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 6502',
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
      },
    },
    {
      name: 'phoenix-app-4',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 6503',
      exec_mode: 'fork',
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
        'source ~/.nvm/nvm.sh && nvm use 20 && npm install && npm run build && pm2 restart phoenix-app-1 phoenix-app-2 phoenix-app-3 phoenix-app-4 --update-env',
      env: {
        NODE_ENV: 'production',
      },
    },
    production: {
      user: 'ubuntu',
      host: 'your-production-host',
      ref: 'origin/main',
      repo: process.env.GITHUB_URL,
      path: '/home/ubuntu/phoenix-app-prod',
      'post-deploy':
        'source ~/.nvm/nvm.sh && nvm use 20 && npm install && npm run build && pm2 restart phoenix-app-1 phoenix-app-2 phoenix-app-3 phoenix-app-4 --update-env',
      env: {
        NODE_ENV: 'production',
      },
    }
  }
};
