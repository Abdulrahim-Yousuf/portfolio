import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Pin the project root so a lockfile elsewhere (e.g. your home folder) is ignored.
  turbopack: { root: process.cwd() },
  // next/image needs no optimizer for a plain static export
  images: { unoptimized: !!process.env.STATIC_EXPORT },
  // STATIC_EXPORT=1 npm run build → plain static files in out/ (for any static host)
  ...(process.env.STATIC_EXPORT ? { output: "export" as const } : {}),
};

export default nextConfig;
