
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  basePath:
    process.env.NODE_ENV === "production" ? "/kaprosys" : "",

  trailingSlash: true,

  poweredByHeader: false,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
