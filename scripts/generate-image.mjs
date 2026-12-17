#!/usr/bin/env node
/**
 * Automated Photorealistic Image Pipeline (< 100 KB WebP) for RobotMowerBudget.com
 * STRICT RULES:
 * 1. HARD PROJECT-WIDE CAP = 20 images total (blocks any API call once 20 images exist).
 * 2. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 3. Uses OpenAI `model: "gpt-image-2.5-flare"`, `quality: "low"`, `output_format: "webp"` via charlielingan Supabase Edge Function.
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 960x600 (or scaled down).
 * 5. Tracks visual signatures in data/used-image-prompts.json to enforce zero visual similarity.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug best-wire-free-robot-lawn-mowers
 *   node scripts/generate-image.mjs --all-completed-required
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/robotmowerbudget-images";
const TOKEN = "rmb-img-2026";
const MAX_TOTAL_IMAGES = 20;
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm low ground-level architectural perspective looking across crisp freshly striped turf",
  "50mm eye-level editorial framing from a stone garden walkway with shallow depth of field",
  "three-quarter elevated terrace view highlighting lawn geometry and clean border lines",
  "diagonal documentary medium shot capturing wheel traction and grass blade texture",
  "wide 28mm residential architectural framing showing house facade, lawn, and tidy dock",
  "85mm close-up hardware macro focusing on precision cutting disc and weatherproof housing",
  "40mm side-profile tracking angle along a curved stone flowerbed edging strip",
  "clean three-quarter front angle from a sunlit residential patio overlooking the lawn",
];

const LIGHTINGS = [
  "crisp golden early-morning American suburban sunlight with delicate morning dew glint",
  "soft bright overcast daylight eliminating harsh shadows on lush green turf",
  "warm late-afternoon architectural golden hour casting long clean shadows across grass stripes",
  "clear mid-morning natural sky light with true-to-life greens and warm sandstone tones",
  "dappled sunlit shade filtering softly through mature oak leaves onto a neat backyard",
  "clean coastal-mist diffused morning light highlighting limestone and cedar architecture",
];

const SETTINGS = [
  "modern American suburban backyard with warm cedar privacy fence and limestone patio",
  "sloped hillside residential property in the Pacific Northwest with dark evergreen backdrop",
  "manicured quarter-acre Midwest home lawn with brick walkway and mature maple trees",
  "contemporary architectural stucco residence in Texas with manicured warm-season turf",
  "tidy New England estate yard with stone retaining wall and crisp mulched planting beds",
  "sunlit Carolina suburban side yard featuring a neat gravel path and timber deck",
  "organized homeowner garage workbench beside an open driveway facing a fresh green lawn",
];

const PALETTES = [
  "deep botanical emerald grass, warm limestone sand, charcoal slate hardware, soft sky cream",
  "rich tall fescue green, weathered western red cedar, matte obsidian black, brushed aluminum",
  "lush southern turf green, pale river gravel, warm terracotta brick, muted slate blue",
  "freshly striped olive and emerald turf, titanium gold metal glint, natural walnut wood, cream stucco",
  "vibrant morning-dew grass, cool architectural concrete gray, dark graphite chassis, warm amber accent",
];

const ACTIONS = [
  "gliding silently along crisp parallel mowing stripes with neatly trimmed edging",
  "parked snugly beneath a sleek polycarbonate charging garage beside a stone walkway",
  "climbing a grassy residential embankment with aggressive all-wheel-drive lug tires",
  "navigating cleanly around a manicured stone garden bed border without touching mulch",
  "laid out neatly beside stainless replacement screws and precision tools on a clean timber bench",
  "mounted firmly along a clean architectural roof fascia with an unobstructed sky horizon",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function pickUniqueCombo(item, usedList) {
  const usedSigs = new Set(usedList.map((u) => u.signature));
  for (let offset = 0; offset < 400; offset++) {
    const idx = item.id * 7 + offset * 13;
    const c = idx % CAMERA_ANGLES.length;
    const l = (idx + 2) % LIGHTINGS.length;
    const s = (idx + 3) % SETTINGS.length;
    const p = (idx + 4) % PALETTES.length;
    const a = (idx + 1) % ACTIONS.length;
    const signature = `${c}|${l}|${s}|${p}|${a}`;
    if (!usedSigs.has(signature)) {
      return {
        cameraAngle: CAMERA_ANGLES[c],
        lighting: LIGHTINGS[l],
        setting: SETTINGS[s],
        palette: PALETTES[p],
        action: ACTIONS[a],
        signature,
      };
    }
  }
  const idx = item.id;
  return {
    cameraAngle: CAMERA_ANGLES[idx % CAMERA_ANGLES.length],
    lighting: LIGHTINGS[(idx + 1) % LIGHTINGS.length],
    setting: SETTINGS[(idx + 2) % SETTINGS.length],
    palette: PALETTES[(idx + 3) % PALETTES.length],
    action: ACTIONS[(idx + 4) % ACTIONS.length],
    signature: `unique-${item.id}-${Date.now()}`,
  };
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 74;

  for (let attempt = 0; attempt < 12; attempt++) {
    const height = Math.round((width * 10) / 16);
    const out = await sharp(buffer)
      .resize({ width, height, fit: "cover", withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (out.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out);
      return out.length;
    }

    if (quality > 42) {
      quality -= 7;
    } else {
      width = Math.max(640, Math.round(width * 0.86));
      quality = Math.max(34, quality - 4);
    }
  }

  const finalBuf = await sharp(buffer)
    .resize({ width: 640, height: 400, fit: "cover", withoutEnlargement: true })
    .webp({ quality: 32, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, finalBuf);
  return finalBuf.length;
}

export async function generateImageForItem(item, { force = false } = {}) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Refusing image generation for non-image item: ${item?.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (
    !force &&
    fs.existsSync(outPath) &&
    fs.statSync(outPath).size < MAX_BYTES &&
    fs.statSync(outPath).size > 2000
  ) {
    return { slug: item.slug, skipped: true, bytes: fs.statSync(outPath).size };
  }

  const existingCount = countExistingImages();
  if (!fs.existsSync(outPath) && existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist on disk. Refusing extra API call for ${item.slug}.`
    );
  }

  const used = loadUsedPrompts();
  const combo = pickUniqueCombo(item, used);
  const subject = item.uniqueVisualBrief || item.title;
  const prompt = `${subject}, ${combo.action}, in a ${combo.setting}, ${combo.cameraAngle}, ${combo.lighting}, color palette of ${combo.palette}`;

  let resJson = null;
  let lastErr = null;

  for (let retry = 0; retry < 3; retry++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-rmb-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
        }),
      });
      resJson = await res.json().catch(() => ({}));
      if (res.ok && resJson?.ok && resJson?.b64_json) {
        break;
      }
      lastErr = new Error(resJson?.error || `HTTP ${res.status}`);
      if (res.status === 429 || String(resJson?.error || "").includes("cap_reached")) {
        break;
      }
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 1500 * (retry + 1)));
  }

  if (!resJson?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuffer = Buffer.from(resJson.b64_json, "base64");
  const finalBytes = await compressUnder100KB(rawBuffer, outPath);

  if (finalBytes >= MAX_BYTES) {
    throw new Error(`Image for ${item.slug} exceeded 100 KB (${finalBytes} bytes)`);
  }

  const latestUsed = loadUsedPrompts().filter((u) => u.slug !== item.slug);
  latestUsed.push({
    slug: item.slug,
    subject,
    action: combo.action,
    setting: combo.setting,
    cameraAngle: combo.cameraAngle,
    lighting: combo.lighting,
    palette: combo.palette,
    signature: combo.signature,
    bytes: finalBytes,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(latestUsed);

  return { slug: item.slug, skipped: false, bytes: finalBytes, usedTotal: countExistingImages() };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf("--slug");
  const force = args.includes("--force");
  const allReq = args.includes("--all-required");
  const allCompletedReq = args.includes("--all-completed-required");
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

  if (slugIdx !== -1 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const item = plan.find((x) => x.slug === slug);
    if (!item) {
      console.error(`Slug not found: ${slug}`);
      process.exit(1);
    }
    const r = await generateImageForItem(item, { force });
    console.log(JSON.stringify(r));
  } else if (allReq || allCompletedReq) {
    const articlesDir = path.join(ROOT, "src", "content", "articles");
    const targets = plan.filter((x) => {
      if (!x.requiresImage || x.type !== "transactional") return false;
      if (allCompletedReq) {
        return fs.existsSync(path.join(articlesDir, `${x.slug}.json`));
      }
      return true;
    });
    console.log(`Processing ${targets.length} required images (hard cap = ${MAX_TOTAL_IMAGES})...`);
    for (const item of targets) {
      const r = await generateImageForItem(item, { force });
      console.log(
        `  ${r.skipped ? "[SKIP]" : "[NEW ]"} ${item.slug}.webp (${(r.bytes / 1024).toFixed(1)} KB)`
      );
    }
    console.log(`Total .webp images on disk: ${countExistingImages()} / ${MAX_TOTAL_IMAGES}`);
  } else {
    console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-completed-required | --all-required");
  }
}
