import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  experimental: {
    // All pages are client components and the auth guard (in the dashboard/
    // staff/admin layouts) short-circuits SSR while the session resolves, so
    // implicit per-page instant-navigation validation can never render those
    // segments and only emits "dropped segment" errors. Validate explicitly
    // configured segments only (see node_modules/next/dist/docs/01-app/
    // 02-guides/instant-navigation.md).
    instantInsights: {
      validationLevel: "manual-warning",
    },
  },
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
