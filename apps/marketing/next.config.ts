import { config } from 'dotenv';
import { resolve } from 'path';

config({ path: resolve(__dirname, '../../.env') });
const DATABASE_URL = process.env.DATABASE_URL;
const NEXT_PUBLIC_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

if (!DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

if (!NEXT_PUBLIC_SITE_URL) {
  throw new Error("SITE_URL is not set");
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@workspace/ui"],
  env: {
    DATABASE_URL,
    NEXT_PUBLIC_SITE_URL,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.cdn-sk.workers.dev',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      }
    ]
  }
}

export default nextConfig
