const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'image.qwenlm.ai',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
