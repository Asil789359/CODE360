/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'],
  images: {
    domains: ['avatars.githubusercontent.com'],
  },
}

module.exports = nextConfig
