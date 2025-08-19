import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  images: {
    remotePatterns: [
      new URL(
        "https://cdn.sanity.io/images/kng3jsea/production/d1a9f8fd5db9430f28423818b61e5297557c0f48-1182x727.jpg"
      ),
    ],
  },
};

export default nextConfig;
