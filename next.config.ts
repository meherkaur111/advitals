import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  // Short, shareable launch links that keep channel tracking for Clarity.
  async redirects() {
    const launch = (source: string) =>
      `/?utm_source=${source}&utm_medium=social&utm_campaign=launch`;
    return [
      { source: "/li", destination: launch("linkedin"), permanent: false },
      { source: "/wa", destination: launch("whatsapp"), permanent: false },
    ];
  },
};

export default nextConfig;
