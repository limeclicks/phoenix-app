/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  env: {
    baseUrl: process.env.BASE_URL,
    cloudFront: process.env.CLOUD_FRONT,
    assetsUrl: process.env.ASSETS_URL,
  },
  publicRuntimeConfig: {
    baseUrl: process.env.BASE_URL,
    cloudFront: process.env.CLOUD_FRONT,
    assetsUrl: process.env.ASSETS_URL,
  },
}

module.exports = nextConfig
