import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the monorepo root from this config file so the build works
// on any host (Replit, VPS, local) instead of a hardcoded Replit path.
const workspaceRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

const basePath = process.env.PORTAL_BASE_PATH ?? "/portal";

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
  basePath,
  assetPrefix: basePath || undefined,
  allowedDevOrigins: devOrigins,
  serverExternalPackages: ["postgres"],
  turbopack: {
    root: workspaceRoot,
  },
  env: {
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.CLERK_PUBLISHABLE_KEY,
    NEXT_PUBLIC_CLERK_SIGN_IN_URL: `${basePath}/sign-in`,
    NEXT_PUBLIC_CLERK_SIGN_UP_URL: `${basePath}/sign-up`,
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
