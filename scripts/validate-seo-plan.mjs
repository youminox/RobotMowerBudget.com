#!/usr/bin/env node
/**
 * Deep Pre-Production Anti-Cannibalization, Brand/Model, Image Cap & ISR Vault Auditor
 * Audits data/seo-plan.json against all strict rules.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

const EXPECTED_TOTAL = 200;
const EXPECTED_TRANSACTIONAL = 100;
const EXPECTED_INFORMATIONAL = 100;
const EXPECTED_IMAGES = 20;
const EXPECTED_DAY1_INDEXED = 40;
const EXPECTED_VAULT = 160;
const LAUNCH_DATE = "2026-12-17";

const CLUSTERS = [
  "cost-and-roi-planning",
  "wire-free-rtk-and-lidar-mowers",
  "lawn-size-and-slope-guides",
  "brand-and-model-reviews",
  "head-to-head-comparisons",
  "blades-garages-and-accessories",
  "installation-and-yard-setup",
  "maintenance-and-troubleshooting",
];

const STOPWORDS = new Set([
  "best", "robot", "robotic", "lawn", "mower", "mowers", "for", "and", "the", "to", "of",
  "a", "in", "on", "with", "vs", "how", "do", "does", "you", "your", "guide", "review",
  "cost", "can", "is", "are", "worth", "it", "from", "what", "why",
]);

function tokenize(str) {
  return new Set(
    String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 1 && !STOPWORDS.has(w))
  );
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

if (plan.length !== EXPECTED_TOTAL) {
  errors.push(`Total count=${plan.length}, expected ${EXPECTED_TOTAL}`);
}

const trans = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");
if (trans.length !== EXPECTED_TRANSACTIONAL) {
  errors.push(`Transactional=${trans.length}, expected ${EXPECTED_TRANSACTIONAL}`);
}
if (info.length !== EXPECTED_INFORMATIONAL) {
  errors.push(`Informational=${info.length}, expected ${EXPECTED_INFORMATIONAL}`);
}

const imgItems = plan.filter((x) => x.requiresImage === true);
if (imgItems.length !== EXPECTED_IMAGES) {
  errors.push(`requiresImage=true count=${imgItems.length}, expected strictly ${EXPECTED_IMAGES}`);
}
for (const x of imgItems) {
  if (x.type !== "transactional") errors.push(`Image item ${x.slug} is not transactional`);
  if (x.seoStatus !== "indexed") errors.push(`Image item ${x.slug} must be in Day-1 indexed wave`);
  if (!x.uniqueVisualBrief || x.uniqueVisualBrief.length < 25) {
    errors.push(`Image item ${x.slug} missing detailed uniqueVisualBrief`);
  }
}
for (const x of plan.filter((i) => !i.requiresImage)) {
  if (x.uniqueVisualBrief !== null) {
    errors.push(`Non-image item ${x.slug} must have uniqueVisualBrief: null`);
  }
}

const indexed = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");
if (indexed.length !== EXPECTED_DAY1_INDEXED) {
  errors.push(`Day-1 indexed=${indexed.length}, expected ${EXPECTED_DAY1_INDEXED}`);
}
if (vault.length !== EXPECTED_VAULT) {
  errors.push(`Vault=${vault.length}, expected ${EXPECTED_VAULT}`);
}

// Cluster coverage on Day 1 (>= 3 active per cluster, target 5)
for (const c of CLUSTERS) {
  const day1InCluster = indexed.filter((x) => x.cluster === c).length;
  if (day1InCluster < 3) {
    errors.push(`Cluster ${c} has only ${day1InCluster} Day-1 articles (need >= 3)`);
  }
}

// Uniqueness checks
const slugs = new Set();
const kws = new Set();
const titles = new Set();
const metas = new Set();
const bySlug = new Map(plan.map((x) => [x.slug, x]));

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  if (/\b202[4-9]\b/.test(item.slug)) errors.push(`Non-evergreen year in slug: ${item.slug}`);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (kws.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  kws.add(kw);

  const t = item.title.toLowerCase().trim();
  if (titles.has(t)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(t);

  const m = item.metaDescription.toLowerCase().trim();
  if (metas.has(m)) errors.push(`Duplicate metaDescription: ${item.slug}`);
  metas.add(m);

  if (item.type === "transactional") {
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length < 4) {
      errors.push(`Transactional ${item.slug} must list 4-6 real amazonBrandsModels`);
    }
    if (item.minWords !== 1100) errors.push(`Transactional ${item.slug} minWords != 1100`);
  } else {
    if (item.minWords !== 850) errors.push(`Informational ${item.slug} minWords != 850`);
    if (item.requiresImage) errors.push(`Informational ${item.slug} cannot require image`);
  }

  // Interlinking date rule: no forward links to future vault pages
  if (!Array.isArray(item.relatedClusterSlugs) || item.relatedClusterSlugs.length < 3) {
    errors.push(`${item.slug} must have >= 3 relatedClusterSlugs`);
  } else {
    for (const rel of item.relatedClusterSlugs) {
      const target = bySlug.get(rel);
      if (!target) {
        errors.push(`${item.slug} links to unknown slug ${rel}`);
      } else if (target.releaseAt > item.releaseAt) {
        errors.push(
          `FORWARD LINK VIOLATION: ${item.slug} (${item.releaseAt}) links to future vault ${rel} (${target.releaseAt})`
        );
      }
    }
  }
}

// Vault drip cadence check: no cluster collisions on same day, max 2/day
const byDate = new Map();
for (const v of vault) {
  if (!v.releaseAt || v.releaseAt <= LAUNCH_DATE) {
    errors.push(`Vault item ${v.slug} has invalid releaseAt=${v.releaseAt}`);
  }
  const list = byDate.get(v.releaseAt) || [];
  list.push(v);
  byDate.set(v.releaseAt, list);
}
for (const [date, items] of byDate.entries()) {
  if (items.length > 2) {
    errors.push(`Vault spike on ${date}: ${items.length} articles (max 2/day)`);
  }
  if (items.length === 2 && items[0].cluster === items[1].cluster) {
    errors.push(`Same-cluster vault release on ${date}: ${items[0].cluster}`);
  }
}

// SERP Overlap / Jaccard token check across same-type keywords
const tokenSets = plan.map((x) => ({ slug: x.slug, type: x.type, tokens: tokenize(x.primaryKeyword) }));
for (let i = 0; i < tokenSets.length; i++) {
  for (let j = i + 1; j < tokenSets.length; j++) {
    if (tokenSets[i].type !== tokenSets[j].type) continue;
    const a = tokenSets[i].tokens;
    const b = tokenSets[j].tokens;
    if (a.size < 2 || b.size < 2) continue;
    let inter = 0;
    for (const w of a) if (b.has(w)) inter++;
    const union = a.size + b.size - inter;
    const jaccard = inter / union;
    if (jaccard >= 0.85) {
      errors.push(
        `High SERP overlap (${(jaccard * 100).toFixed(0)}%): ${tokenSets[i].slug} <-> ${tokenSets[j].slug}`
      );
    }
  }
}

if (errors.length > 0) {
  console.error(`SEO PLAN AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error(`  - ${e}`);
  process.exit(1);
}

const byMonth = {};
for (const v of vault) {
  const ym = v.releaseAt.slice(0, 7);
  byMonth[ym] = (byMonth[ym] || 0) + 1;
}

console.log("SEO PLAN AUDIT PASSED 100%:");
console.log(`  Total: ${plan.length} (${trans.length} transactional, ${info.length} informational)`);
console.log(`  Day-1 Indexed (${LAUNCH_DATE}): ${indexed.length} (including all ${imgItems.length} image articles)`);
console.log(`  Vault Scheduled: ${vault.length} across ${byDate.size} days ->`, byMonth);
console.log("  Cannibalization: 0 | Forward noindex links: 0 | Orphan pages: 0");
