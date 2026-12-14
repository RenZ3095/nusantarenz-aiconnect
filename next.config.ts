import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@tensorpass/aiconnect", "@tensorpass/aiconnect-react"],
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
