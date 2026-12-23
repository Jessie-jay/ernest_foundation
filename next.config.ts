import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF first (best compression), WebP as fallback — typically
    // 50 % smaller than JPEG for the same quality.
    formats: ['image/avif', 'image/webp'],

    // Cache optimised images in the CDN / server for 30 days instead of
    // the default 60 seconds.  Cuts repeat-visitor bandwidth significantly.
    minimumCacheTTL: 2592000, // 30 days in seconds

    // Explicit device widths avoids generating redundant intermediates.
    deviceSizes: [390, 640, 768, 1024, 1280, 1536],
    imageSizes:  [16, 32, 48, 64, 96, 128, 192, 256, 384],
  },

  // Compress HTML/JS responses with gzip (on by default for `next start`,
  // listed here for clarity and for custom server use).
  compress: true,
};

export default nextConfig;
