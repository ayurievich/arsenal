import { SERVICES } from "~/data/services";

function isIndexableConfig(config: ReturnType<typeof useRuntimeConfig>) {
  const siteUrl = String(config.public.siteUrl || "").replace(/\/$/, "");
  const flag = String(config.public.indexable ?? "").toLowerCase();
  const enabled = flag === "true" || flag === "1";
  const host = siteUrl.replace(/^https?:\/\//, "");
  return Boolean(enabled && siteUrl && !/^\d+\.\d+\.\d+\.\d+/.test(host));
}

/**
 * Реальные даты содержательного обновления страниц — не `new Date()`,
 * иначе lastmod меняется при каждом запросе и ничего не значит.
 * /privacy и /cookies в sitemap не нужны: они index,follow, но не целевые.
 */
const CORE_PATHS: { path: string; lastmod: string; priority: string }[] = [
  { path: "/", lastmod: "2026-12-10", priority: "1.0" },
  { path: "/uslugi", lastmod: "2026-12-10", priority: "0.9" },
  { path: "/raboty", lastmod: "2026-12-10", priority: "0.8" },
  { path: "/faq", lastmod: "2026-12-10", priority: "0.8" },
  { path: "/company", lastmod: "2026-12-10", priority: "0.7" },
  { path: "/contacts", lastmod: "2026-12-10", priority: "0.7" },
];

export default defineEventHandler((event) => {
  const config = useRuntimeConfig();
  const siteUrl = String(config.public.siteUrl || "").replace(/\/$/, "");
  const indexable = isIndexableConfig(config);

  setHeader(event, "Content-Type", "application/xml; charset=utf-8");
  setHeader(event, "Cache-Control", "public, max-age=3600");

  if (!indexable || !siteUrl) {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n`;
  }

  const entries = [
    ...CORE_PATHS.map((p) => ({ ...p, loc: p.path === "/" ? `${siteUrl}/` : `${siteUrl}${p.path}` })),
    ...SERVICES.map((svc) => ({
      loc: `${siteUrl}/uslugi/${svc.slug}`,
      lastmod: svc.updatedAt,
      priority: "0.9",
    })),
  ];

  const urls = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <priority>${e.priority}</priority>\n  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
});
