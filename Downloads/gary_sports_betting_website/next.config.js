const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer({
  reactStrictMode: true,
  // Disable SSR for components with animation libraries that cause build issues
  images: {
    domains: ['localhost'],
  },
  // Simplified export configuration
  exportPathMap: async function () {
    return {
      '/': { page: '/' },
    }
  },
})
