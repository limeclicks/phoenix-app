/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  env: {
    baseUrl: process.env.BASE_URL,
    cloudFront: process.env.CLOUD_FRONT,
    assetsUrl: process.env.ASSETS_URL,
    ownStoreUrl: process.env.OWN_STORE_URL,
  },
  publicRuntimeConfig: {
    baseUrl: process.env.BASE_URL,
    cloudFront: process.env.CLOUD_FRONT,
    assetsUrl: process.env.ASSETS_URL,
    ownStoreUrl: process.env.OWN_STORE_URL,
  },
}

module.exports = nextConfig
