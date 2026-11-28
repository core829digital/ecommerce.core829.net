import type { NextConfig } from "next";

/**
 * PREVIEW_EXPORT=1 produces a fully static build (out/) with relative asset
 * paths, so the page can be previewed from any static host or sub-path.
 * Production on ecommerce.core829.net uses the standard build.
 */
const isPreviewExport = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: isPreviewExport },
  // L'export statico non può contenere route server: in preview si includono solo i file .tsx,
  // così app/api/contact/route.ts (.ts) resta fuori. In produzione è attivo.
  ...(isPreviewExport ? { output: "export", assetPrefix: ".", pageExtensions: ["tsx"] } : {}),
};

export default nextConfig;
