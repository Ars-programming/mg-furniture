import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Photography is served from the Unsplash image CDN, which resizes and
    // re-encodes on the fly. The custom loader requests exactly the width
    // the browser needs, in AVIF/WebP where supported.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    qualities: [60, 75, 85],
  },
};

export default nextConfig;
