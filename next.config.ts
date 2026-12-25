import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is plain HTML at build time, so Netlify only has to serve files.
  output: "export",
  distDir: "dist",
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [768, 1280],
    imageSizes: [384],
  },
};

export default nextConfig;
