/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [new URL('https://lh3.googleusercontent.com/a/**')],
  },
};

export default nextConfig;
