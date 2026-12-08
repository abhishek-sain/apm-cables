import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const basePath = "/apm-cables";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isProd ? basePath : "",
  assetPrefix: isProd ? `${basePath}/` : "",
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: isProd ? basePath : "",
  },
};

export default nextConfig;
