import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { getContextualAmazonProducts } from "@/lib/amazon";
import { getPublishedArticlesByCluster, toArticleCardDTO } from "@/lib/articles";
import { CLUSTERS, getClusterBySlug, SITE_URL } from "@/lib/site";

export const revalidate = 86400;
const PAGE_SIZE = 24;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: slug } = await params;
  const cluster = getClusterBySlug(slug);
  if (!cluster) return {};

  return {
    title: `${cluster.name} — US Guides & Amazon Comparisons`,
    description: cluster.description,
    alternates: {
      canonical: `${SITE_URL}/${cluster.slug}/`,
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/${cluster.slug}/`,
      title: `${cluster.name} | RobotMowerBudget.com`,
      description: cluster.description,
    },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: slug } = await params;
  const cluster = getClusterBySlug(slug);
  if (!cluster) notFound();

  const published = getPublishedArticlesByCluster(cluster.slug).map(toArticleCardDTO);
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  const pageItems = published.slice(0, PAGE_SIZE);
  const amazonPicks = getContextualAmazonProducts(cluster.slug, cluster.slug, [], 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: cluster.name },
        ]}
      />

      <header className="rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-7 sm:p-10 blueprint-grid">
        <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E5B3A]">
          {cluster.eyebrow}
        </p>
        <h1 className="mt-2 font-serif-display text-4xl text-[#131E24] sm:text-5xl">
          {cluster.name}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#394B54]">
          {cluster.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3 font-mono-tech text-xs text-[#5D6F78]">
          <span className="rounded-full bg-[#E3EFE8] px-3 py-1 font-semibold text-[#1E5B3A]">
            {published.length} Published Guides
          </span>
          <Link
            href="/calculator/"
            className="rounded-full border border-[#131E24]/15 bg-white px-3 py-1 font-semibold text-[#131E24] hover:border-[#1E5B3A]"
          >
            Open 5-Year ROI Calculator →
          </Link>
        </div>
      </header>

      <section className="mt-10">
        {pageItems.length === 0 ? (
          <div className="rounded-2xl border border-[#131E24]/12 bg-[#FDFBF7] p-8 text-center text-sm text-[#5D6F78]">
            New guides in this hub are being prepared. Check back shortly or explore our interactive{" "}
            <Link href="/calculator/" className="font-semibold text-[#1E5B3A] underline">
              5-Year ROI Calculator
            </Link>
            .
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.cluster}/${item.slug}/`}
                data-reveal
                className="spot group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#131E24]/12 bg-[#FDFBF7] transition-all hover:-translate-y-0.5 hover:border-[#1E5B3A]/40 hover:shadow-md"
              >
                {item.requiresImage && item.imagePath ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE4D7]">
                    <img
                      src={item.imagePath}
                      alt={item.imageAlt || item.title}
                      width={960}
                      height={600}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="border-b border-[#131E24]/8 bg-[#F5F2EB]/75 px-5 py-3 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-[#5D6F78]">
                    <span className="font-semibold text-[#1E5B3A]">{item.specHighlight}</span>
                    <span>{item.type === "transactional" ? "Comparison" : "Engineering Guide"}</span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="font-serif-display text-2xl leading-snug text-[#131E24] group-hover:text-[#1E5B3A] transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#4A5961]">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#131E24]/8 pt-3 font-mono-tech text-[11px] text-[#5D6F78]">
                    <span>
                      {item.releaseAt} · {item.readTimeMinutes} min
                    </span>
                    <span className="font-bold text-[#C47A2C]">Read →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="mt-10 flex items-center justify-center gap-2 font-mono-tech text-xs"
          >
            <span className="rounded-lg bg-[#131E24] px-3.5 py-2 font-bold text-white">1</span>
            {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
              <Link
                key={p}
                href={`/${cluster.slug}/page/${p}/`}
                className="rounded-lg border border-[#131E24]/15 bg-[#FDFBF7] px-3.5 py-2 font-semibold text-[#131E24] hover:border-[#1E5B3A]"
              >
                {p}
              </Link>
            ))}
          </nav>
        )}
      </section>

      <AmazonAffiliateBox
        products={amazonPicks}
        heading={`Top Amazon Hardware for ${cluster.shortName}`}
        subheading="Real verified robot lawn mowers and accessories aligned with this research silo."
      />
    </div>
  );
}
