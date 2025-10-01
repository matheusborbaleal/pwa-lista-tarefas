import withPWA from 'next-pwa';

const nextConfig = {
  reactStrictMode: true,
  optimizeFonts: false,
};

const withPWAConfig = withPWA({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
});

export default withPWAConfig(nextConfig);