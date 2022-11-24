/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  env: {
    baseUrl: process.env.BASE_URL,
    cloudFront: process.env.CLOUD_FRONT,
  },
  publicRuntimeConfig: {
    baseUrl: process.env.BASE_URL,
    cloudFront: process.env.CLOUD_FRONT,
  },
}

module.exports = nextConfig
