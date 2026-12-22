import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The old site is Thai-first, so the bare domain opens the Thai site.
    return [{ source: "/", destination: "/th", permanent: false }];
  },
};

export default nextConfig;
