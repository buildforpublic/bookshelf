import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the dev launcher (scripts/dev.mjs) to isolate a second same-project
  // dev server in its own build dir so it can run on another port.
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
};

export default nextConfig;
