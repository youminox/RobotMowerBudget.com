import { NextRequest } from "next/server";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterBySlug, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function renderUrlSet(entries: { loc: string; lastmod: string; priority: string }[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const cleanId = id.replace(/\.xml$/i, "");

  if (cleanId === "core") {
    const coreEntries = [
      { loc: `${SITE_URL}/`, lastmod: LAUNCH_DATE_ISO, priority: "1.0" },
      { loc: `${SITE_URL}/calculator/`, lastmod: LAUNCH_DATE_ISO, priority: "0.95" },
      ...CLUSTERS.map((c) => ({
        loc: `${SITE_URL}/${c.slug}/`,
        lastmod: LAUNCH_DATE_ISO,
        priority: "0.85",
      })),
      { loc: `${SITE_URL}/about/`, lastmod: LAUNCH_DATE_ISO, priority: "0.5" },
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: LAUNCH_DATE_ISO, priority: "0.6" },
      { loc: `${SITE_URL}/affiliate-disclosure/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { loc: `${SITE_URL}/privacy-policy/`, lastmod: LAUNCH_DATE_ISO, priority: "0.3" },
      { loc: `${SITE_URL}/terms-of-service/`, lastmod: LAUNCH_DATE_ISO, priority: "0.3" },
      { loc: `${SITE_URL}/legal-notice/`, lastmod: LAUNCH_DATE_ISO, priority: "0.3" },
      { loc: `${SITE_URL}/contact/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
    ];

    return new Response(renderUrlSet(coreEntries), {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
      },
    });
  }

  const cluster = getClusterBySlug(cleanId);
  if (!cluster) {
    return new Response("Not Found", { status: 404 });
  }

  // Strictly expose ONLY articles where isArticlePublished(article) === true, using deterministic releaseAt
  const published = getPublishedArticlesByCluster(cluster.slug);
  const entries = published.map((a) => ({
    loc: `${SITE_URL}/${a.cluster}/${a.slug}/`,
    lastmod: a.releaseAt || LAUNCH_DATE_ISO,
    priority: a.type === "transactional" ? "0.8" : "0.7",
  }));

  return new Response(renderUrlSet(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
