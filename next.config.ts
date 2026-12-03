import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/startups",
        destination: "/services/startups",
        permanent: true,
      },
      {
        source: "/counsel",
        destination: "/services/law-firm-consulting",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
