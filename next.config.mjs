/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { typedRoutes: true, optimizePackageImports: ['recharts'] },
};
export default nextConfig;
