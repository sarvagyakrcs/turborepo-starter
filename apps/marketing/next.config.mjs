/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@workspace/ui"],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.cdn-sk.workers.dev',
      }
    ]
  }
}

export default nextConfig
