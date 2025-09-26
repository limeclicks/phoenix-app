/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  experimental: {
    esmExternals: false,
  },
  webpack: (config, { isServer }) => {
    // Fix for rc-util ESM module resolution issue with Node.js 20
    config.resolve.alias = {
      ...config.resolve.alias,
      'rc-util/es': 'rc-util/lib',
      'rc-field-form/es': 'rc-field-form/lib',
      'rc-form/es': 'rc-form/lib',
    };

    // Add fallbacks for ESM modules
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      crypto: false,
    };

    // Force CommonJS for problematic ESM modules
    config.module.rules.push({
      test: /node_modules\/(rc-util|rc-field-form|rc-form)/,
      use: {
        loader: 'babel-loader',
        options: {
          presets: [['@babel/preset-env', { modules: 'commonjs' }]],
        },
      },
    });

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
