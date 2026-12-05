import type { NextConfig } from "next";
const config: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "rztech15.github.io", pathname: "/RZ-Portfolio-Website/**" }],
  },
};
export default config;
