import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Terminal error fix: Apne local IP ko allow karne ke liye
  allowedDevOrigins: ['10.99.33.219', 'localhost:3000'],
  async headers() {
    return [
      {
        source: '/guides/Meridian-Drive-Build-Guide.pdf',
        headers: [
          {
            key: 'Content-Disposition',
            value: 'attachment; filename="Meridian-Drive-Build-Guide.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;