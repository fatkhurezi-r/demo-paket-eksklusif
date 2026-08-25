import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // Eksklusi native module dari bundler agar bisa dipakai di server-side
  serverExternalPackages: ['better-sqlite3'],
};

export default nextConfig;
