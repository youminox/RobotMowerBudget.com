import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getPublishedArticlesByCluster, toArticleCardDTO } from "@/lib/articles";
import { CLUSTERS, getClusterBySlug, SITE_URL } from "@/lib/site";

export const revalidate = 86400;
const PAGE_SIZE = 24;

export function generateStaticParams() {
  const params: { cluster: string; page: string }[] = [];
  for (const c of CLUSTERS) {
    params.push({ cluster: c.slug, page: "2" });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: slug, page } = await params;
  const cluster = getClusterBySlug(slug);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) return {};

  return {
    title: `${cluster.name} — Page ${pageNum}`,
    description: `${cluster.description} (Archive page ${pageNum}).`,
    alternates: {
      canonical: `${SITE_URL}/${cluster.slug}/page/${pageNum}/`,
    },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: slug, page } = await params;
  const cluster = getClusterBySlug(slug);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const published = getPublishedArticlesByCluster(cluster.slug).map(toArticleCardDTO);
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * PAGE_SIZE;
  const pageItems = published.slice(start, start + PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: cluster.name, href: `/${cluster.slug}/` },
          { label: `Page ${pageNum}` },
        ]}
      />

      <header className="mb-8">
        <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E5B3A]">
          {cluster.eyebrow} · Page {pageNum} of {totalPages}
        </p>
        <h1 className="mt-1 font-serif-display text-4xl text-[#131E24]">
          {cluster.name}
        </h1>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pageItems.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.cluster}/${item.slug}/`}
            className="spot group flex flex-col justify-between rounded-2xl border border-[#131E24]/12 bg-[#FDFBF7] p-5 hover:border-[#1E5B3A]/40 hover:shadow-md transition-all"
          >
            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#1E5B3A]">
                {item.specHighlight}
              </span>
              <h2 className="mt-2 font-serif-display text-2xl leading-snug text-[#131E24] group-hover:text-[#1E5B3A]">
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
          </Link>
        ))}
      </div>

      <nav
        aria-label="Pagination"
        className="mt-10 flex items-center justify-center gap-2 font-mono-tech text-xs"
      >
        <Link
          href={`/${cluster.slug}/`}
          className="rounded-lg border border-[#131E24]/15 bg-[#FDFBF7] px-3.5 py-2 font-semibold text-[#131E24] hover:border-[#1E5B3A]"
        >
          1
        </Link>
        {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) =>
          p === pageNum ? (
            <span key={p} className="rounded-lg bg-[#131E24] px-3.5 py-2 font-bold text-white">
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={`/${cluster.slug}/page/${p}/`}
              className="rounded-lg border border-[#131E24]/15 bg-[#FDFBF7] px-3.5 py-2 font-semibold text-[#131E24] hover:border-[#1E5B3A]"
            >
              {p}
            </Link>
          )
        )}
      </nav>
    </div>
  );
}
