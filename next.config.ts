import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/privacy-policy", destination: "/privacypolicy", permanent: true }];
  },
  async rewrites() {
    return [{ source: "/api/accountdeletion", destination: `${process.env.HOMEVOI_PORTAL_API_ORIGIN || "https://app.homevoi.in"}/api/accountdeletion` }];
  },
  async headers() {
    return [{ source: "/accountdeletion", headers: [
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
    ] }];
  },
};

export default nextConfig;
