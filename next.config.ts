import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // AVIF primeiro (menor), com WebP como alternativa.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
