/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/newportfolio',
  assetPrefix: '/newportfolio',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig