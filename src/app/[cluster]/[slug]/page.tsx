import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReadingProgress from "@/components/ReadingProgress";
import JsonLd from "@/components/JsonLd";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import TransactionalProductCards from "@/components/TransactionalProductCards";
import OpenChatButton from "@/components/OpenChatButton";
import { getContextualAmazonProducts } from "@/lib/amazon";
import {
  getAllRenderableArticles,
  getArticleByClusterAndSlug,
  getRelatedPublishedArticles,
  imageFileExists,
  isArticlePublished,
} from "@/lib/articles";
import { getClusterBySlug, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return getAllRenderableArticles().map((a) => ({
    cluster: a.cluster,
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}): Promise<Metadata> {
  const { cluster, slug } = await params;
  const article = getArticleByClusterAndSlug(cluster, slug);
  if (!article) return {};

  const published = isArticlePublished(article);
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  const hasRealImage = article.requiresImage && imageFileExists(article.imagePath);

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: published
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.releaseAt,
      modifiedTime: article.releaseAt,
      ...(hasRealImage && article.imagePath
        ? {
            images: [
              {
                url: `${SITE_URL}${article.imagePath}`,
                width: 960,
                height: 600,
                alt: article.imageAlt || article.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}) {
  const { cluster: clusterSlug, slug } = await params;
  const article = getArticleByClusterAndSlug(clusterSlug, slug);
  const cluster = getClusterBySlug(clusterSlug);
  if (!article || !cluster) notFound();

  const hasImage =
    article.type === "transactional" &&
    article.requiresImage === true &&
    imageFileExists(article.imagePath);

  const related = getRelatedPublishedArticles(article, 6);
  const contextualAmazon = getContextualAmazonProducts(
    article.cluster,
    article.slug,
    article.amazonBrandsModels || [],
    3
  );

  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;

  // Clean Google-safe JSON-LD: Article + ItemList (for transactional comparisons). NO fake AggregateRating.
  const articleSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.releaseAt,
    dateModified: article.releaseAt,
    inLanguage: "en-US",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Editorial Engineering Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(hasImage && article.imagePath ? { image: `${SITE_URL}${article.imagePath}` } : {}),
  };

  const itemListSchema =
    article.type === "transactional" && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: article.products.length,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            url: `${canonicalUrl}#model-${idx + 1}`,
          })),
        }
      : null;

  const tocItems: { id: string; label: string }[] = [
    { id: "quick-comparison", label: article.comparisonTable?.caption || "Quick Comparison Table" },
    ...(article.type === "transactional" && article.products?.length
      ? [{ id: "model-reviews", label: "Model-by-Model Evaluations" }]
      : []),
    ...(article.sections || []).map((s) => ({ id: s.id, label: s.heading })),
    ...(article.buyersGuide ? [{ id: "buyers-guide", label: article.buyersGuide.heading }] : []),
    { id: "faqs", label: "Frequently Asked Questions" },
  ];

  return (
    <>
      <ReadingProgress />
      <JsonLd data={articleSchema} />
      {itemListSchema && <JsonLd data={itemListSchema} />}

      <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: cluster.name, href: `/${cluster.slug}/` },
            { label: article.title },
          ]}
        />

        {/* Affiliate Transparency Banner */}
        <p className="mb-5 rounded-xl border border-[#131E24]/10 bg-[#EFECE3]/80 px-4 py-2 font-mono-tech text-[11px] text-[#4A5961]">
          <strong>Affiliate Disclosure:</strong> When you purchase through Amazon links on {SITE_DOMAIN}, we may earn an affiliate commission at no extra cost to you.{" "}
          <Link href="/affiliate-disclosure/" className="underline text-[#1E5B3A]">
            Learn more
          </Link>
          .
        </p>

        {/* TWO-VARIANT HEADER: Variant A (Real WebP Photo for 20 selected transactional) vs Variant B (Architectural Blueprint Typographic Header for the other 180) */}
        {hasImage && article.imagePath ? (
          <header className="overflow-hidden rounded-3xl border border-[#131E24]/15 bg-[#FDFBF7] shadow-sm">
            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-wider">
                <Link
                  href={`/${cluster.slug}/`}
                  className="rounded-full bg-[#E3EFE8] px-3 py-1 font-bold text-[#1E5B3A]"
                >
                  {cluster.shortName}
                </Link>
                <span className="rounded-full bg-[#131E24] px-3 py-1 font-semibold text-[#F5F2EB]">
                  {article.specHighlight}
                </span>
                <span className="text-[#5D6F78]">
                  Updated {article.releaseAt} · {article.readTimeMinutes} min read
                </span>
              </div>

              <h1 className="mt-4 font-serif-display text-3xl leading-[1.1] text-[#131E24] sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#394B54]">
                {article.metaDescription}
              </p>
            </div>

            <div className="border-t border-[#131E24]/10 bg-[#EAE4D7]">
              <img
                src={article.imagePath}
                alt={article.imageAlt || article.title}
                width={960}
                height={600}
                className="w-full max-h-[460px] object-cover"
              />
            </div>
          </header>
        ) : (
          <header className="rounded-3xl border border-[#131E24]/15 bg-[#FDFBF7] p-7 sm:p-10 blueprint-grid shadow-xs">
            <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-wider">
              <Link
                href={`/${cluster.slug}/`}
                className="rounded-full bg-[#E3EFE8] px-3 py-1 font-bold text-[#1E5B3A]"
              >
                {cluster.shortName}
              </Link>
              <span className="rounded-full border border-[#131E24]/15 bg-white px-3 py-1 font-semibold text-[#131E24]">
                {article.specHighlight}
              </span>
              <span className="text-[#5D6F78]">
                {article.releaseAt} · {article.readTimeMinutes} min read
              </span>
            </div>

            <h1 className="mt-5 font-serif-display text-3xl leading-[1.1] text-[#131E24] sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#394B54]">
              {article.metaDescription}
            </p>
          </header>
        )}

        {/* DIRECT ANSWER / QUICK VERDICT (Featured Snippet & Retention Box) */}
        <section className="mt-8 rounded-2xl border-l-4 border-[#1E5B3A] bg-[#E3EFE8]/45 p-6">
          <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#1E5B3A]">
            {article.type === "transactional" ? "Quick Verdict" : "Direct Answer"}
          </p>
          <p className="mt-2 text-base font-medium leading-relaxed text-[#131E24]">
            {article.directAnswer}
          </p>

          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <ul className="mt-4 grid gap-2 border-t border-[#1E5B3A]/15 pt-4 text-sm text-[#26353D] sm:grid-cols-2">
              {article.keyTakeaways.map((kt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-[#1E5B3A]">✓</span>
                  <span>{kt}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* JUMP-LINK TABLE OF CONTENTS */}
        <nav
          aria-label="Table of Contents"
          className="mt-7 rounded-2xl border border-[#131E24]/12 bg-[#FDFBF7] p-5"
        >
          <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#5D6F78]">
            On This Page (Jump Links)
          </p>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {tocItems.map((t, idx) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className="inline-flex items-center gap-2 text-[#131E24] hover:text-[#1E5B3A] transition-colors"
                >
                  <span className="font-mono-tech text-xs text-[#C47A2C]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="underline-offset-2 hover:underline">{t.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ABOVE-THE-FOLD COMPARISON TABLE */}
        {article.comparisonTable && article.comparisonTable.rows?.length > 0 && (
          <section
            id="quick-comparison"
            className="mt-10 rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-5 sm:p-7 shadow-xs"
          >
            <h2 className="font-serif-display text-2xl text-[#131E24] sm:text-3xl">
              {article.comparisonTable.caption}
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#131E24]/15 font-mono-tech text-[11px] uppercase tracking-wider text-[#5D6F78]">
                    {article.comparisonTable.headers.map((h, idx) => (
                      <th key={idx} className="py-3 pr-4 whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#131E24]/8 text-[#131E24]">
                  {article.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#F5F2EB]/60">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-3 pr-4 ${cIdx === 0 ? "font-bold text-[#131E24]" : "text-[#26353D]"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TRANSACTIONAL DEEP MODEL-BY-MODEL REVIEWS */}
        {article.type === "transactional" && article.products && article.products.length > 0 && (
          <TransactionalProductCards products={article.products} />
        )}

        {/* EDITORIAL SECTIONS */}
        <div className="mt-10 space-y-10">
          {(article.sections || []).map((sec) => (
            <section key={sec.id} id={sec.id} data-reveal className="scroll-mt-24">
              <h2 className="font-serif-display text-3xl text-[#131E24]">{sec.heading}</h2>
              <div className="mt-4 space-y-4 text-base leading-[1.78] text-[#26353D]">
                {(sec.paragraphs || []).map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 rounded-2xl border border-[#131E24]/10 bg-[#FDFBF7] p-5 text-sm text-[#131E24]">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E5B3A]" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.callout && (
                <aside className="mt-5 rounded-2xl border border-[#C47A2C]/30 bg-[#C47A2C]/8 p-5">
                  <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#A8641D]">
                    {sec.callout.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#131E24]">
                    {sec.callout.body}
                  </p>
                </aside>
              )}
            </section>
          ))}
        </div>

        {/* BUYER'S GUIDE SECTION (Transactional) */}
        {article.buyersGuide && article.buyersGuide.paragraphs?.length > 0 && (
          <section
            id="buyers-guide"
            data-reveal
            className="mt-12 rounded-3xl border border-[#131E24]/12 bg-[#EFECE3]/70 p-6 sm:p-8 scroll-mt-24"
          >
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
              Smart Purchase Checklist
            </p>
            <h2 className="mt-1 font-serif-display text-3xl text-[#131E24]">
              {article.buyersGuide.heading}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-[1.75] text-[#26353D]">
              {article.buyersGuide.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* CONTEXTUAL AMAZON PRODUCT BOX (Mandatory on EVERY page, especially Informational) */}
        <AmazonAffiliateBox
          products={contextualAmazon}
          heading={
            article.type === "transactional"
              ? "Compare Current Amazon Availability"
              : "Recommended Robot Mowers & Parts for This Topic"
          }
          subheading="Verified Amazon models and replacement kits selected directly for this guide."
        />

        {/* INTERACTIVE CALCULATOR CTA STRIP */}
        <div className="my-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#1E5B3A]/25 bg-[#131E24] p-6 text-[#F5F2EB] sm:flex-row sm:items-center">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#7AD3A2]">
              Run Your Own Property Numbers
            </p>
            <p className="mt-1 font-serif-display text-2xl text-white">
              See your exact break-even month vs. local lawn crews
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/calculator/"
              className="rounded-xl bg-[#C47A2C] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#A8641D] transition-colors"
            >
              Open ROI Calculator →
            </Link>
            <OpenChatButton
              label="Ask Advisor"
              prompt={`I'm reading "${article.title}" — help me choose the best model for my US yard.`}
              className="rounded-xl border border-[#F5F2EB]/25 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
            />
          </div>
        </div>

        {/* FREQUENTLY ASKED QUESTIONS */}
        {article.faqs && article.faqs.length > 0 && (
          <section id="faqs" className="mt-12 scroll-mt-24">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
              Buyer &amp; Owner Q&amp;A
            </p>
            <h2 className="mt-1 font-serif-display text-3xl text-[#131E24]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group rounded-2xl border border-[#131E24]/12 bg-[#FDFBF7] px-5 py-4"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-bold text-[#131E24] list-none">
                    <span>{faq.question}</span>
                    <span className="font-mono-tech text-lg text-[#1E5B3A] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#394B54]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* E-E-A-T AUTHOR & METHODOLOGY BOX */}
        <section className="mt-12 rounded-2xl border border-[#131E24]/12 bg-[#FDFBF7] p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#1E5B3A]">
                Editorial Engineering Team · {SITE_DOMAIN}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#394B54]">
                Researched and fact-checked against US utility rate tables, USDA turfgrass cutting standards, and real manufacturer hardware datasheets.{" "}
                <Link href="/about/" className="font-semibold text-[#1E5B3A] underline">
                  Read how we test and evaluate products
                </Link>
                .
              </p>
            </div>
            <span className="shrink-0 font-mono-tech text-xs text-[#5D6F78]">
              Verified: {article.releaseAt}
            </span>
          </div>
        </section>

        {/* DYNAMIC PROGRESSIVE INTERLINKING (Strictly published articles only) */}
        {related.length > 0 && (
          <section className="mt-14 border-t border-[#131E24]/12 pt-10">
            <h2 className="font-serif-display text-3xl text-[#131E24]">
              Related Guides &amp; Comparisons
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.cluster}/${item.slug}/`}
                  className="spot group flex flex-col justify-between rounded-2xl border border-[#131E24]/12 bg-[#FDFBF7] p-5 hover:border-[#1E5B3A]/40 transition-all"
                >
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#1E5B3A]">
                      {item.specHighlight}
                    </span>
                    <h3 className="mt-2 font-serif-display text-xl leading-snug text-[#131E24] group-hover:text-[#1E5B3A]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-4 font-mono-tech text-[11px] font-bold text-[#C47A2C]">
                    Read Guide →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
