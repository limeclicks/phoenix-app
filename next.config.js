/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  env: {
    baseUrl: process.env.BASE_URL,
  },
  publicRuntimeConfig: {
    baseUrl: process.env.BASE_URL,
  },
}

module.exports = nextConfig
