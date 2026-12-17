#!/usr/bin/env node
/**
 * Inspect or manage the SEO article ISR drip-feed vault for RobotMowerBudget.com.
 *
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs status --as-of 2027-02-15
 *   node scripts/manage_vault.mjs release --count 5
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function getTodayIso() {
  return new Date().toISOString().slice(0, 10);
}

function isPublished(item, asOf) {
  const st = item.seoStatus || "indexed";
  if (st === "indexed") return true;
  if (st === "vault" && item.releaseAt) return asOf >= item.releaseAt;
  return false;
}

function saveCompactPlan(plan) {
  const lines = plan.map((item) => JSON.stringify(item));
  fs.writeFileSync(PLAN_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");
}

const args = process.argv.slice(2);
const cmd = args[0] || "status";

if (!fs.existsSync(PLAN_PATH)) {
  console.error("Missing data/seo-plan.json");
  process.exit(1);
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

if (cmd === "status") {
  const asOfIdx = args.indexOf("--as-of");
  const asOf = asOfIdx !== -1 && args[asOfIdx + 1] ? args[asOfIdx + 1] : getTodayIso();

  const active = plan.filter((a) => isPublished(a, asOf));
  const day1 = plan.filter((a) => a.seoStatus === "indexed");
  const unlocked = plan.filter((a) => a.seoStatus === "vault" && a.releaseAt && asOf >= a.releaseAt);
  const pending = plan
    .filter((a) => a.seoStatus === "vault" && a.releaseAt && asOf < a.releaseAt)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id);

  console.log(`=== ROBOTMOWERBUDGET.COM ISR VAULT STATUS (as of ${asOf}) ===`);
  console.log(`Total planned articles:       ${plan.length}`);
  console.log(`  Written / completed:        ${plan.filter((a) => a.status === "completed").length}`);
  console.log(`  Active & indexable now:     ${active.length} (${day1.length} Day-1 + ${unlocked.length} unlocked)`);
  console.log(`  Scheduled in drip vault:    ${pending.length}`);
  console.log(`  Requires image (cap 20):    ${plan.filter((a) => a.requiresImage).length}`);

  const byMonth = {};
  for (const a of pending) {
    const ym = a.releaseAt.slice(0, 7);
    byMonth[ym] = (byMonth[ym] || 0) + 1;
  }
  console.log("\nMonthly vault schedule:");
  for (const ym of Object.keys(byMonth).sort()) {
    console.log(`  ${ym}: +${byMonth[ym]} articles`);
  }

  console.log("\nNext 10 scheduled releases:");
  for (const a of pending.slice(0, 10)) {
    console.log(`  ${a.releaseAt} | [${a.type.padEnd(13)}] [${a.cluster}] /${a.cluster}/${a.slug}/`);
  }
} else if (cmd === "release") {
  const countIdx = args.indexOf("--count");
  const count = countIdx !== -1 ? Math.max(1, Number(args[countIdx + 1]) || 5) : 5;
  const today = getTodayIso();

  const pending = plan
    .filter((a) => a.seoStatus === "vault" && a.releaseAt && today < a.releaseAt)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id);

  const promoted = pending.slice(0, count);
  for (const item of promoted) {
    item.seoStatus = "indexed";
    item.releaseAt = today;
    const artFile = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(artFile)) {
      const art = JSON.parse(fs.readFileSync(artFile, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = today;
      art.publishedAt = today;
      art.updatedAt = today;
      fs.writeFileSync(artFile, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }
  saveCompactPlan(plan);
  console.log(`Promoted ${promoted.length} vault articles to indexed (date=${today}):`);
  for (const p of promoted) {
    console.log(`  + /${p.cluster}/${p.slug}/`);
  }
} else {
  console.error("Usage: node scripts/manage_vault.mjs [status [--as-of YYYY-MM-DD] | release --count N]");
  process.exit(1);
}
