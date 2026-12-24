import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/about",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/insights",
        destination: "/insight",
        permanent: true,
      },
      {
        source: "/solutions",
        destination: "/platform",
        permanent: true,
      },
      {
        source: "/solution-hub",
        destination: "/platform",
        permanent: true,
      },
      {
        source: "/apply",
        destination: "/careers",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
