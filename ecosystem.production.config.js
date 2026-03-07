require('dotenv').config();

module.exports = {
  apps: [
    {
      name: 'phoenix-app',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000',
      cwd: '/var/www/phoenix-app/current',
      instances: 'max',
      exec_mode: 'cluster',
      max_memory_restart: '512M',
      exp_backoff_restart_delay: 100,
      max_restarts: 15,
      min_uptime: '10s',
      kill_timeout: 5000,
      listen_timeout: 10000,
      autorestart: true,
      watch: false,
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
