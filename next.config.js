/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  experimental: {
    esmExternals: false,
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
  webpack: (config, { isServer }) => {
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
      // Replace all rc-* packages ES with lib
      new webpack.NormalModuleReplacementPlugin(
        /^rc-[^/]+\/es\//,
        (resource) => {
          resource.request = resource.request.replace('/es/', '/lib/');
        }
      ),
      // Fix for missing .js extensions in Node.js 20 ESM
      new webpack.NormalModuleReplacementPlugin(
        /^rc-util\/(es|lib)\/[^.]*$/,
        (resource) => {
          // Add .js extension if not present and it's not already a directory import
          if (!resource.request.endsWith('.js') && !resource.request.endsWith('/index')) {
            resource.request = resource.request + '.js';
          }
        }
      ),
      new webpack.NormalModuleReplacementPlugin(
        /^rc-table\/(es|lib)\/[^.]*$/,
        (resource) => {
          if (!resource.request.endsWith('.js') && !resource.request.endsWith('/index')) {
            resource.request = resource.request + '.js';
          }
        }
      ),
      new webpack.NormalModuleReplacementPlugin(
        /^rc-field-form\/(es|lib)\/[^.]*$/,
        (resource) => {
          if (!resource.request.endsWith('.js') && !resource.request.endsWith('/index')) {
            resource.request = resource.request + '.js';
          }
        }
      ),
      // Specific fix for rc-table hooks with .js extension
      new webpack.NormalModuleReplacementPlugin(
        /^rc-table\/(lib|es)\/hooks\/.*\.js$/,
        (resource) => {
          // Remove .js extension and let webpack resolve correctly
          resource.request = resource.request.replace('.js', '');
        }
      ),
      // General rule for all rc-* packages .js extension
      new webpack.NormalModuleReplacementPlugin(
        /^rc-[^/]+\/(es|lib)\/[^.]*$/,
        (resource) => {
          if (!resource.request.endsWith('.js') && !resource.request.endsWith('/index') && !resource.request.includes('.')) {
            resource.request = resource.request + '.js';
          }
        }
      )
    );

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
    baseUrl: process.env.BASE_URL,
    cloudFront: process.env.CLOUD_FRONT,
    assetsUrl: process.env.ASSETS_URL,
    ownStoreUrl: process.env.OWN_STORE_URL,
    ablyKey: process.env.ABLY_KEY,
    googleRecaptcha: process.env.GOOGLE_RECAPTCHA,
  },
  publicRuntimeConfig: {
    baseUrl: process.env.BASE_URL,
    cloudFront: process.env.CLOUD_FRONT,
    assetsUrl: process.env.ASSETS_URL,
    ownStoreUrl: process.env.OWN_STORE_URL,
    ablyKey: process.env.ABLY_KEY,
    googleRecaptcha: process.env.GOOGLE_RECAPTCHA,
  },

  // setting below images for profile cdn image
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.example.com", // keep existing if needed
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "s3.amazonaws.com", // ✅ this is the new one needed
        pathname: "/audio-socket-public-assets/**", // adjust if needed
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
