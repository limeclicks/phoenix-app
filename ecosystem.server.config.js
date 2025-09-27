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
      error_file: '/home/ubuntu/.pm2/logs/phoenix-app-error.log',
      out_file: '/home/ubuntu/.pm2/logs/phoenix-app-out.log',
      log_file: '/home/ubuntu/.pm2/logs/phoenix-app-combined.log',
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