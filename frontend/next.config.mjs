/** @type {import('next').NextConfig} */
const nextConfig = {
  // Personal portfolios are static sites built into public/<slug>/ (npm run build:portfolios).
  // Serve them at ravan.studio/<slug> (and, for the Next export, /<slug>/<page>).
  async rewrites() {
    return {
      afterFiles: [
        { source: '/setara-bakhtiari', destination: '/setara-bakhtiari/index.html' },
        { source: '/tamana-samim', destination: '/tamana-samim/index.html' },
        { source: '/freshta-nazari', destination: '/freshta-nazari/index.html' },
        { source: '/freshta-nazari/:path+', destination: '/freshta-nazari/:path+.html' },
        { source: '/zabih-bakhtiari', destination: '/zabih-bakhtiari/index.html' },
        { source: '/zabih-bakhtiari/:path+', destination: '/zabih-bakhtiari/:path+.html' },
      ],
    };
  },
  async redirects() {
    return [
      {
        source: '/about-:variant(\\d+)',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/archive-:variant(\\d+)',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/contact-1',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/contact-2',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/index-:variant(\\d+)',
        destination: '/',
        permanent: true,
      },
      {
        source: '/portfolio-:variant(\\d+)',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/portfolio-details-:variant(\\d+)/:slug',
        destination: '/portfolio-details/:slug',
        permanent: true,
      },
      {
        source: '/portfolio-details-:variant(\\d+)',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/services-:variant(\\d+)',
        destination: '/services',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3001',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3002',
      },
    ],
    unoptimized: true,
  },
};
export default nextConfig;
