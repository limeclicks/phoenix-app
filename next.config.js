/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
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
}

module.exports = nextConfig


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
