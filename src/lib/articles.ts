import "server-only";
import fs from "node:fs";
import path from "node:path";
import { LAUNCH_DATE_ISO } from "@/lib/site";

export type ArticleType = "transactional" | "informational";
export type SeoStatus = "indexed" | "vault";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface TransactionalProduct {
  name: string;
  brand: string;
  badge: string;
  yardCapacity: string;
  navigationTech: string;
  maxSlope: string;
  cuttingHeight: string;
  priceTier: string;
  bestFor: string;
  summary: string;
  rivalComparison: string;
  pros: string[];
  cons: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleData {
  id: number;
  type: ArticleType;
  cluster: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  metaDescription: string;
  seoStatus: SeoStatus;
  releaseAt: string;
  publishedAt: string;
  updatedAt: string;
  wordCount: number;
  readTimeMinutes: number;
  requiresImage: boolean;
  imagePath: string | null;
  imageAlt: string | null;
  specHighlight: string;
  directAnswer: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  comparisonTable: ArticleTable;
  products?: TransactionalProduct[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedClusterSlugs: string[];
  amazonBrandsModels: string[];
}

export interface ArticleCardDTO {
  id: number;
  type: ArticleType;
  cluster: string;
  slug: string;
  title: string;
  excerpt: string;
  releaseAt: string;
  readTimeMinutes: number;
  requiresImage: boolean;
  imagePath: string | null;
  imageAlt: string | null;
  specHighlight: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");
const PUBLIC_DIR = path.join(process.cwd(), "public");

let rawCache: ArticleData[] | null = null;
let slugMapCache: Map<string, ArticleData> | null = null;

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Evaluates dynamically per 24h Vercel ISR cycle (revalidate = 86400) whether an article
 * is published & indexable:
 * - Day-1 "indexed" articles are always published.
 * - Scheduled "vault" articles unlock automatically once todayIso >= releaseAt
 *   (unless paused via VAULT_DRIP_DISABLED="true" or VAULT_PAUSE_UNTIL="YYYY-MM-DD").
 */
export function isArticlePublished(
  article: Pick<ArticleData, "seoStatus" | "releaseAt">,
  todayIso: string = getTodayIso()
): boolean {
  const status = article.seoStatus ?? "indexed";
  if (status === "indexed") return true;
  if (status !== "vault" || !article.releaseAt) return false;
  if (process.env.VAULT_DRIP_DISABLED === "true") return false;
  const pauseUntil = (process.env.VAULT_PAUSE_UNTIL || "").trim();
  if (pauseUntil && todayIso < pauseUntil) return false;
  return todayIso >= article.releaseAt;
}

function loadRawArticles(): ArticleData[] {
  if (rawCache && process.env.NODE_ENV === "production") {
    return rawCache;
  }
  if (!fs.existsSync(ARTICLES_DIR)) {
    rawCache = [];
    slugMapCache = new Map();
    return rawCache;
  }

  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  const list: ArticleData[] = [];
  for (const file of files) {
    try {
      const parsed = JSON.parse(
        fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8")
      ) as ArticleData;
      if (parsed.releaseAt) {
        parsed.publishedAt = parsed.releaseAt;
        parsed.updatedAt = parsed.releaseAt;
      }
      list.push(parsed);
    } catch {
      // skip malformed files
    }
  }
  list.sort((a, b) => a.id - b.id);
  rawCache = list;
  slugMapCache = new Map(list.map((a) => [a.slug, a]));
  return list;
}

export function getAllRenderableArticles(): ArticleData[] {
  return loadRawArticles();
}

export function getPublishedArticles(todayIso: string = getTodayIso()): ArticleData[] {
  return loadRawArticles().filter((a) => isArticlePublished(a, todayIso));
}

export function getArticleBySlug(slug: string): ArticleData | undefined {
  loadRawArticles();
  return slugMapCache?.get(slug);
}

export function getArticleByClusterAndSlug(
  cluster: string,
  slug: string
): ArticleData | undefined {
  const a = getArticleBySlug(slug);
  if (!a || a.cluster !== cluster) return undefined;
  return a;
}

export function getPublishedArticlesByCluster(
  clusterSlug: string,
  todayIso: string = getTodayIso()
): ArticleData[] {
  return getPublishedArticles(todayIso).filter((a) => a.cluster === clusterSlug);
}

export function imageFileExists(imagePath: string | null): boolean {
  if (!imagePath) return false;
  const rel = imagePath.startsWith("/") ? imagePath.slice(1) : imagePath;
  const full = path.join(PUBLIC_DIR, rel);
  try {
    return fs.existsSync(full) && fs.statSync(full).size > 1500;
  } catch {
    return false;
  }
}

/**
 * Returns ONLY published transactional articles that have requiresImage=true
 * AND a verified WebP image file on disk for the Home visual gallery.
 */
export function getFeaturedHomeImageArticles(
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  return getPublishedArticles(todayIso)
    .filter(
      (a) =>
        a.type === "transactional" &&
        a.requiresImage === true &&
        imageFileExists(a.imagePath)
    )
    .map(toArticleCardDTO);
}

export function toArticleCardDTO(a: ArticleData): ArticleCardDTO {
  return {
    id: a.id,
    type: a.type,
    cluster: a.cluster,
    slug: a.slug,
    title: a.title,
    excerpt: a.metaDescription,
    releaseAt: a.releaseAt || LAUNCH_DATE_ISO,
    readTimeMinutes: a.readTimeMinutes || (a.type === "transactional" ? 7 : 5),
    requiresImage: Boolean(a.requiresImage && imageFileExists(a.imagePath)),
    imagePath: a.requiresImage && imageFileExists(a.imagePath) ? a.imagePath : null,
    imageAlt: a.requiresImage && imageFileExists(a.imagePath) ? a.imageAlt : null,
    specHighlight: a.specHighlight || (a.type === "transactional" ? "Buyer's Guide" : "Cost & Tech Guide"),
  };
}

/**
 * Dynamic progressive interlinking: returns ONLY currently published sibling/related articles.
 * Guarantees 0 links to unpublished vault articles and 0 orphan pages on every calendar day.
 */
export function getRelatedPublishedArticles(
  article: ArticleData,
  limit = 6,
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  const published = getPublishedArticles(todayIso);
  const bySlug = new Map(published.map((a) => [a.slug, a]));
  const picked: ArticleData[] = [];
  const seen = new Set<string>([article.slug]);

  for (const relSlug of article.relatedClusterSlugs || []) {
    const match = bySlug.get(relSlug);
    if (match && !seen.has(match.slug)) {
      picked.push(match);
      seen.add(match.slug);
      if (picked.length >= limit) break;
    }
  }

  if (picked.length < limit) {
    const sameCluster = published.filter(
      (a) => a.cluster === article.cluster && !seen.has(a.slug)
    );
    for (const a of sameCluster) {
      picked.push(a);
      seen.add(a.slug);
      if (picked.length >= limit) break;
    }
  }

  if (picked.length < limit) {
    for (const a of published) {
      if (!seen.has(a.slug)) {
        picked.push(a);
        seen.add(a.slug);
        if (picked.length >= limit) break;
      }
    }
  }

  return picked.map(toArticleCardDTO);
}

export function getLatestClusterReleaseDate(
  clusterSlug: string,
  todayIso: string = getTodayIso()
): string {
  const list = getPublishedArticlesByCluster(clusterSlug, todayIso);
  if (!list.length) return LAUNCH_DATE_ISO;
  let latest = LAUNCH_DATE_ISO;
  for (const a of list) {
    if (a.releaseAt && a.releaseAt > latest) latest = a.releaseAt;
  }
  return latest;
}
