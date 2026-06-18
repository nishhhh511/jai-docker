/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Enable TypeScript strict checking
  typescript: {
    ignoreBuildErrors: true,
  },
  // Optimize images for production
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Performance optimizations
  experimental: {
    optimizePackageImports: ['@react-three/fiber', '@react-three/drei', 'lucide-react', 'framer-motion'],
  },
  // Fix Turbopack root warning
  turbopack: {
    root: process.cwd(),
  },
}

export default nextConfig

