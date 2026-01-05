/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,
  
  // Configure images if needed in the future
  images: {
    domains: [],
  },
  
  // TypeScript configuration
  typescript: {
    // We'll let TypeScript errors fail the build in production
    ignoreBuildErrors: false,
  },
  
  // ESLint configuration
  eslint: {
    // Run ESLint during production builds
    ignoreDuringBuilds: false,
  },
};

module.exports = nextConfig;

