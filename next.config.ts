import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Saída autocontida para uma imagem Docker enxuta.
  output: "standalone",
};

export default nextConfig;
