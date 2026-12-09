import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the monorepo root from this config file so the build works
// on any host (Replit, VPS, local) instead of a hardcoded Replit path.
const workspaceRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

const replitDomains = (process.env.REPLIT_DOMAINS ?? "")
  .split(",")
  .map((d) => d.trim())
  .filter(Boolean);

const devOrigins = Array.from(
  new Set([
    ...replitDomains,
    ...replitDomains.map((d) => `*.${d}`),
    "*.replit.dev",
    "*.repl.co",
    "*.replit.app",
  ]),
);

const nextConfig: NextConfig = {
  turbopack: {
    root: workspaceRoot,
  },
  allowedDevOrigins: devOrigins,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "img1.wsimg.com",
      },
    ],
  },
};

export default nextConfig;
