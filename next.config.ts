import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  outputFileTracingRoot: path.join(__dirname),
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/resume',
        destination: '/Shivam_Chaudhary_Resume.pdf',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
