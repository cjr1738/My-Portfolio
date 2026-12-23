/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: false },
      { source: '/ai-examples/:path*', destination: '/#work', permanent: false },
      { source: '/auth/:path*', destination: '/#contact', permanent: false },
      { source: '/blog/:path*', destination: '/#work', permanent: false },
      { source: '/docs/:path*', destination: '/#about', permanent: false },
      { source: '/error', destination: '/', permanent: false },
    ];
  },
};

module.exports = nextConfig;
