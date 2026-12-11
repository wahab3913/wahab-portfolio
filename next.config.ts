import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the whole site builds to plain HTML/CSS/JS.
  // Works out of the box on Vercel, and on any static host.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
