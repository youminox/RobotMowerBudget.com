import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";
import { getLatestClusterReleaseDate } from "@/lib/articles";

export const revalidate = 86400;

export async function GET() {
  const sitemaps = [
    { loc: `${SITE_URL}/sitemaps/core.xml`, lastmod: LAUNCH_DATE_ISO },
    ...CLUSTERS.map((c) => ({
      loc: `${SITE_URL}/sitemaps/${c.slug}.xml`,
      lastmod: getLatestClusterReleaseDate(c.slug),
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map(
    (s) => `  <sitemap>
    <loc>${s.loc}</loc>
    <lastmod>${s.lastmod}</lastmod>
  </sitemap>`
  )
  .join("\n")}
</sitemapindex>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
