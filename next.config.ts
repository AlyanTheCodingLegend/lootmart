import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.lootmart.com.pk',
      },
      {
        protocol: 'https',
        hostname: 'dpgultbqxxdttrjcatco.supabase.co',
      },
    ],
  },
};

export default nextConfig;
