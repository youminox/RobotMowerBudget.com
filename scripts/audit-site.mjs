#!/usr/bin/env node
/**
 * Batch & Final Site SEO / Word-Count / Anti-Cliché / Image Cap Auditor
 *
 * Usage:
 *   node scripts/audit-site.mjs
 *   node scripts/audit-site.mjs --sync-plan
 *   node scripts/audit-site.mjs --strict-all
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_IMAGE_BYTES = 100 * 1024;
const MAX_IMAGE_COUNT = 20;

const BANNED_CLICHES = [
  "in today's fast-paced world",
  "delve into",
  "whether you're a seasoned pro or a beginner",
  "in conclusion",
  "game-changer",
  "look no further",
];

function countWordsInArticle(a) {
  const parts = [
    a.title || "",
    a.directAnswer || "",
    ...(a.keyTakeaways || []),
    ...(a.sections || []).flatMap((s) => [
      s.heading || "",
      ...(s.paragraphs || []),
      ...(s.bullets || []),
      s.callout?.title || "",
      s.callout?.body || "",
    ]),
    ...(a.products || []).flatMap((p) => [
      p.name || "",
      p.bestFor || "",
      p.summary || "",
      p.rivalComparison || "",
      ...(p.pros || []),
      ...(p.cons || []),
    ]),
    a.buyersGuide?.heading || "",
    ...(a.buyersGuide?.paragraphs || []),
    ...(a.faqs || []).flatMap((f) => [f.question || "", f.answer || ""]),
    a.comparisonTable?.caption || "",
    ...(a.comparisonTable?.rows || []).flat(),
  ];
  const fullText = parts.join(" ");
  const words = fullText.trim().split(/\s+/).filter(Boolean).length;
  return { words, fullTextLower: fullText.toLowerCase() };
}

const args = process.argv.slice(2);
const strictAll = args.includes("--strict-all");
const syncPlan = args.includes("--sync-plan");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const bySlug = new Map(plan.map((p) => [p.slug, p]));

const failures = [];
let passedCount = 0;
let writtenCount = 0;

for (const item of plan) {
  const filePath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(filePath)) {
    if (strictAll) failures.push(`MISSING FILE: ${item.slug}.json`);
    continue;
  }
  writtenCount++;

  let art;
  try {
    art = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (e) {
    failures.push(`INVALID JSON (${item.slug}): ${e.message}`);
    continue;
  }

  const itemErrors = [];
  const { words, fullTextLower } = countWordsInArticle(art);
  const minW = item.type === "transactional" ? 1100 : 850;
  if (words < minW) {
    itemErrors.push(`wordCount=${words} < strict min ${minW}`);
  }
  for (const cliche of BANNED_CLICHES) {
    if (fullTextLower.includes(cliche)) {
      itemErrors.push(`contains banned AI cliché "${cliche}"`);
    }
  }
  if (!art.title || !art.metaDescription || !art.directAnswer) {
    itemErrors.push("missing title/metaDescription/directAnswer");
  }
  if (!art.comparisonTable?.rows || art.comparisonTable.rows.length < 3) {
    itemErrors.push("comparisonTable missing or < 3 rows");
  }
  if (!art.faqs || art.faqs.length < 3) {
    itemErrors.push("fewer than 3 FAQs");
  }
  if (item.type === "transactional") {
    if (!Array.isArray(art.products) || art.products.length < 4) {
      itemErrors.push(`transactional has ${art.products?.length || 0} products (need 4-6 real Amazon models)`);
    }
    if (!art.buyersGuide?.paragraphs?.length) {
      itemErrors.push("missing buyersGuide");
    }
  } else {
    if (art.imagePath || art.requiresImage) {
      itemErrors.push("informational article must NOT have an image");
    }
  }

  if (item.requiresImage) {
    const imgDisk = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (!fs.existsSync(imgDisk)) {
      itemErrors.push(`missing required image public/images/articles/${item.slug}.webp`);
    } else {
      const sz = fs.statSync(imgDisk).size;
      if (sz >= MAX_IMAGE_BYTES || sz < 1500) {
        itemErrors.push(`image ${item.slug}.webp invalid size (${sz} bytes)`);
      }
    }
  } else if (art.imagePath) {
    itemErrors.push("non-image article must have imagePath: null");
  }

  if (art.seoStatus !== item.seoStatus || art.releaseAt !== item.releaseAt) {
    itemErrors.push(
      `vault metadata mismatch (${art.seoStatus}/${art.releaseAt} vs plan ${item.seoStatus}/${item.releaseAt})`
    );
  }

  for (const rel of art.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target || target.releaseAt > item.releaseAt) {
      itemErrors.push(`invalid or forward related slug: ${rel}`);
    }
  }

  if (itemErrors.length > 0) {
    failures.push(`${item.slug}: ${itemErrors.join("; ")}`);
  } else {
    passedCount++;
    if (syncPlan) {
      item.status = "completed";
    }
  }
}

// Strict global image count audit
const diskImages = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];

if (diskImages.length > MAX_IMAGE_COUNT) {
  failures.push(`IMAGE CAP EXCEEDED: ${diskImages.length} > ${MAX_IMAGE_COUNT}`);
}
if (strictAll && diskImages.length !== MAX_IMAGE_COUNT) {
  failures.push(`Expected strictly ${MAX_IMAGE_COUNT} images, found ${diskImages.length}`);
}

if (syncPlan) {
  const lines = plan.map((item) => JSON.stringify(item));
  fs.writeFileSync(PLAN_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");
}

console.log(
  `AUDIT SUMMARY: Written=${writtenCount}/${plan.length} | Passed=${passedCount} | Images=${diskImages.length}/${MAX_IMAGE_COUNT} | Failures=${failures.length}`
);

if (failures.length > 0) {
  for (const f of failures.slice(0, 40)) console.error(`  - ${f}`);
  process.exit(1);
}
