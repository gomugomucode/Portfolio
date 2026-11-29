/**
 * Single source of truth for all prerendered and sitemap routes.
 * `lastmod` reflects the latest meaningful content commit date for each route
 * (YYYY-MM-DD), rather than stamping every URL with the build date.
 */
export const routes = [
  { url: "/", lastmod: "2026-11-29", includeInSitemap: true },
  { url: "/about", lastmod: "2026-11-29", includeInSitemap: true },
  { url: "/projects", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/projects/e-learning-platform", lastmod: "2026-09-25", includeInSitemap: true },
  { url: "/projects/yatra-solana-ride-sharing", lastmod: "2026-09-25", includeInSitemap: true },
  { url: "/projects/web3-loyalty-protocol", lastmod: "2026-09-25", includeInSitemap: true },
  { url: "/projects/greenstar-suppliers", lastmod: "2026-09-25", includeInSitemap: true },
  { url: "/projects/yarshabyte-it-company", lastmod: "2026-09-25", includeInSitemap: true },
  { url: "/blog", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/blog/yatra-solana-ride-sharing-protocol", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/blog/decoupled-lms-architectures", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/blog/type-safe-ai-pipelines", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/blog/nextjs-edge-rendering", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/now", lastmod: "2026-10-21", includeInSitemap: false },
  { url: "/for-recruiters", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/ai", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/open-source", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/contact", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/uses", lastmod: "2026-10-21", includeInSitemap: false },
  { url: "/architecture", lastmod: "2026-10-21", includeInSitemap: true },
  { url: "/playground", lastmod: "2026-10-21", includeInSitemap: false },
  { url: "/privacy", lastmod: "2026-09-25", includeInSitemap: false },
  { url: "/terms", lastmod: "2026-09-25", includeInSitemap: false },
];
