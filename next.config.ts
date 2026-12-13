import type { NextConfig } from "next";

// Static export: the built site in /out can be hosted on any static host.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
