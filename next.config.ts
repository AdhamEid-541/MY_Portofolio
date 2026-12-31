import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Using standard dynamic rendering + revalidatePath so live /admin edits
  // appear immediately on Vercel without requiring cache-component boundaries.
  images: {
    // Allow local assets, Vercel Blob URLs, and arbitrary external URLs pasted
    // by the site owner in /admin without runtime hostname errors.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "**" },
    ],
  },
  // Allow larger image/PDF uploads through API route handlers if needed.
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
  },
  // Required by Next.js 16 + @tailwindcss/turbopack scaffold so Tailwind v4
  // compiles @import "tailwindcss" and @theme inline properly.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
