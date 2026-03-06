/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  transpilePackages: [
    '@ant-design/icons',
    '@ant-design/icons-svg',
    '@babel/runtime',
    'antd',
    'rc-align', 'rc-cascader', 'rc-checkbox', 'rc-collapse', 'rc-dialog', 'rc-drawer',
    'rc-dropdown', 'rc-field-form', 'rc-image', 'rc-input', 'rc-input-number', 'rc-mentions',
    'rc-menu', 'rc-motion', 'rc-notification', 'rc-overflow', 'rc-pagination', 'rc-picker',
    'rc-progress', 'rc-rate', 'rc-resize-observer', 'rc-segmented', 'rc-select', 'rc-slider',
    'rc-steps', 'rc-switch', 'rc-table', 'rc-tabs', 'rc-textarea', 'rc-tooltip', 'rc-tree',
    'rc-tree-select', 'rc-trigger', 'rc-upload', 'rc-util', 'rc-virtual-list'
  ],
  webpack: (config, { dev, isServer }) => {
    const webpack = require('webpack');

    // Force CommonJS for all problematic ESM packages
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(
        /@ant-design\/icons\/es\//,
        (resource) => {
          resource.request = resource.request.replace('/es/', '/lib/');
        }
      ),
      new webpack.NormalModuleReplacementPlugin(
        /@ant-design\/icons-svg\/es\//,
        (resource) => {
          resource.request = resource.request.replace('/es/', '/lib/');
        }
      ),
      new webpack.NormalModuleReplacementPlugin(
        /@babel\/runtime\/helpers\/esm\//,
        (resource) => {
          resource.request = resource.request.replace('/helpers/esm/', '/helpers/');
        }
      ),
      new webpack.NormalModuleReplacementPlugin(
        /rc-util\/es\//,
        (resource) => {
          resource.request = resource.request.replace('/es/', '/lib/');
        }
      ),
      new webpack.NormalModuleReplacementPlugin(
        /rc-field-form\/es\//,
        (resource) => {
          resource.request = resource.request.replace('/es/', '/lib/');
        }
      ),
      new webpack.NormalModuleReplacementPlugin(
        /rc-form\/es\//,
        (resource) => {
          resource.request = resource.request.replace('/es/', '/lib/');
        }
      ),
      // Convert all rc-* packages from ES to lib (this handles the main issue)
      new webpack.NormalModuleReplacementPlugin(
        /^rc-[^/]+\/es\//,
        (resource) => {
          resource.request = resource.request.replace('/es/', '/lib/');
        }
      )
    );


    // Comprehensive fix for import.meta issues in development
    if (dev) {
      // Add string replacement rule for all @babel/runtime helpers
      config.module.rules.unshift({
        test: /node_modules\/@babel\/runtime\/helpers\/.*\.js$/,
        use: {
          loader: 'string-replace-loader',
          options: {
            multiple: [
              {
                search: 'import\\.meta\\.webpackHot\\.accept\\(\\);',
                replace: '// import.meta.webpackHot.accept(); // disabled for compatibility',
                flags: 'g'
              },
              {
                search: 'import\\.meta\\.webpackHot',
                replace: '(typeof module !== "undefined" && module.hot)',
                flags: 'g'
              },
              {
                search: 'import\\.meta(?!\\.webpackHot)',
                replace: '({})',
                flags: 'g'
              }
            ]
          }
        }
      });

      // Exclude node_modules from React Fast Refresh processing to prevent injection of import.meta
      config.module.rules.forEach(rule => {
        if (rule.use && Array.isArray(rule.use)) {
          rule.use.forEach(use => {
            if (use.loader && use.loader.includes('react-refresh-utils')) {
              use.options = use.options || {};
              use.options.exclude = [
                ...(use.options.exclude || []),
                /node_modules/
              ];
            }
          });
        } else if (rule.use && rule.use.loader && rule.use.loader.includes('react-refresh-utils')) {
          rule.exclude = [
            ...(rule.exclude || []),
            /node_modules/
          ];
        }
      });
    }

    // Add fallbacks for Node.js modules
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      crypto: false,
    };

    return config;
  },
  env: {
    // Explicitly expose NEXT_PUBLIC_ env vars for client-side access
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
    NEXT_PUBLIC_CLOUD_FRONT: process.env.NEXT_PUBLIC_CLOUD_FRONT,
    NEXT_PUBLIC_ASSETS_URL: process.env.NEXT_PUBLIC_ASSETS_URL,
    NEXT_PUBLIC_OWN_STORE_URL: process.env.NEXT_PUBLIC_OWN_STORE_URL,
    NEXT_PUBLIC_ABLY_KEY: process.env.NEXT_PUBLIC_ABLY_KEY,
    NEXT_PUBLIC_GOOGLE_RECAPTCHA: process.env.NEXT_PUBLIC_GOOGLE_RECAPTCHA,
    NEXT_PUBLIC_STRIPE_PUBLICE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLICE_KEY,
    NEXT_PUBLIC_APPSUMO_CLIENT_ID: process.env.NEXT_PUBLIC_APPSUMO_CLIENT_ID,
    NEXT_PUBLIC_APPSUMO_REDIRECT_URI: process.env.NEXT_PUBLIC_APPSUMO_REDIRECT_URI,
  },

  // Allow cross-origin requests from lvh.me in development
  allowedDevOrigins: ['lvh.me'],

  // setting below images for profile cdn image
  images: {
    qualities: [100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.example.com", // keep existing if needed
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "s3.amazonaws.com",
        pathname: "/audio-socket-public-assets/**",
      },
      {
        protocol: "https",
        hostname: "audio-socket-public-assets.s3.us-east-1.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
};

module.exports = nextConfig;

// Injected content via Sentry wizard below

// const { withSentryConfig } = require("@sentry/nextjs");

// module.exports = withSentryConfig(
//   module.exports,
//   {
//     silent: true,

//     org: "audiosocket",
//     project: "app",
//   },
//   {
//     widenClientFileUpload: true,
//     transpileClientSDK: true,
//     tunnelRoute: "/monitoring",
//     hideSourceMaps: true,
//     disableLogger: true,
//   }
// );
