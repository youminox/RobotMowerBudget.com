#!/usr/bin/env node
/**
 * Syncs all written RobotMowerBudget.com article metadata to Supabase (`robotmowerbudget_articles`)
 * via the `robotmowerbudget-chat` Edge Function `sync_articles` action in chunks of 100.
 */
import fs from "node:fs";
import path from "node:path";

const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/robotmowerbudget-chat";
const SYNC_KEY = "rmb-sync-2026";
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

const CLUSTER_NAMES = {
  "cost-and-roi-planning": "Cost, TCO & Lawn Service ROI",
  "wire-free-rtk-and-lidar-mowers": "Wire-Free RTK, 3D LiDAR & AI Vision Mowers",
  "lawn-size-and-slope-guides": "Yard Acreage, Steep Slopes & US Turf Types",
  "brand-and-model-reviews": "In-Depth Brand & Model Reviews",
  "head-to-head-comparisons": "Model A vs. Model B Showdowns",
  "blades-garages-and-accessories": "Blades, Shelters, Charging & RTK Accessories",
  "installation-and-yard-setup": "Installation, Boundary Setup & Yard Prep",
  "maintenance-and-troubleshooting": "Maintenance, Winterization & Troubleshooting",
};

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
const rows = files.map((f) => {
  const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  return {
    slug: a.slug,
    title: a.title,
    category: a.cluster,
    category_name: CLUSTER_NAMES[a.cluster] || a.cluster,
    article_type: a.type,
    seo_status: a.seoStatus,
    release_at: a.releaseAt,
    excerpt: a.metaDescription,
    featured_image: a.imagePath || null,
    read_time: `${a.readTimeMinutes || 6} min read`,
    search_text: `${a.title} ${a.primaryKeyword} ${(a.secondaryKeywords || []).join(" ")} ${(a.amazonBrandsModels || []).join(" ")}`.toLowerCase(),
    active: true,
    updated_at: new Date().toISOString(),
  };
});

const CHUNK = 100;
let synced = 0;
for (let i = 0; i < rows.length; i += CHUNK) {
  const slice = rows.slice(i, i + CHUNK);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-sync-key": SYNC_KEY,
    },
    body: JSON.stringify({ action: "sync_articles", articles: slice }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.ok) {
    console.error("Sync failed on chunk", i, json);
    process.exit(1);
  }
  synced += json.synced || slice.length;
  console.log(`Synced ${synced} / ${rows.length} articles to Supabase...`);
}
console.log(`SUPABASE SYNC COMPLETE: ${synced} articles registered in robotmowerbudget_articles.`);
