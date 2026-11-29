import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { routes } from "./routes.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const SITE_URL = "https://anupambaral.com.np";

const generateSitemapXml = () => {
  const sitemapRoutes = routes.filter((route) => route.includeInSitemap);
  const urls = sitemapRoutes
    .map((route) => {
      const fullUrl = route.url === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.url}`;
      return `  <url>
    <loc>${fullUrl}</loc>
    <lastmod>${route.lastmod}</lastmod>
  </url>`;
    })
    .join("\n");

  return {
    count: sitemapRoutes.length,
    xml: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urls}
</urlset>`,
  };
};

const { count, xml: sitemapContent } = generateSitemapXml();

// Write to public/sitemap.xml
const publicSitemapPath = path.join(projectRoot, "public", "sitemap.xml");
fs.writeFileSync(publicSitemapPath, sitemapContent, "utf8");
console.log(`[Sitemap Generator] Generated ${count} routes in public/sitemap.xml`);

// Write to dist/sitemap.xml if dist exists
const distDir = path.join(projectRoot, "dist");
if (fs.existsSync(distDir)) {
  const distSitemapPath = path.join(distDir, "sitemap.xml");
  fs.writeFileSync(distSitemapPath, sitemapContent, "utf8");
  console.log(`[Sitemap Generator] Copied sitemap to dist/sitemap.xml`);
}
