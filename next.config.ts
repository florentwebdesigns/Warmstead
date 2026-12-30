import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Shopify's CDN resizes and re-encodes images itself, so we hand it the
    // width instead of running them through Vercel's optimizer.
    loader: "custom",
    loaderFile: "./lib/shopify-image-loader.ts",
    qualities: [70, 80, 90],
  },
  poweredByHeader: false,
  async redirects() {
    return [
      // The holiday sale ended; send old links and ads to the full shop.
      { source: "/collections/holiday-sale", destination: "/collections/all", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
