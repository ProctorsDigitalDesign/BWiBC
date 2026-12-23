import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow LAN IP access in dev (Next blocks cross-origin /_next assets by default)
  allowedDevOrigins: ["10.1.2.3"],
};

export default nextConfig;
