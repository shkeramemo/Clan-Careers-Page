import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.1.81:3500",
    "http://192.168.1.81:3500",
    "localhost:3500",
    "http://localhost:3500",
  ],
};

export default nextConfig;
