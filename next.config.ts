import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vývojová verze /v2 se stala hlavní stránkou.
  async redirects() {
    return [{ source: "/v2", destination: "/", statusCode: 301 }];
  },
};

export default nextConfig;
