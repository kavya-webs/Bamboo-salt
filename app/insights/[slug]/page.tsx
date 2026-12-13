import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Sparkles } from "lucide-react";
import { BambooNodeDivider } from "@/components/BambooSaltMotifs";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { BAMU_INSIGHTS, getInsightBySlug } from "@/lib/insights";
import { getProductBySlug } from "@/lib/products";

export function generateStaticParams() {
  return BAMU_INSIGHTS.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return { title: "Article Not Found — Bamu Insights" };
  }
  return {
    title: `${article.title} — Bamu Insights`,
    description: article.excerpt,
    keywords: article.keywords,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      images: [{ url: article.image }],
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    notFound();
  }

  const relatedProduct = getProductBySlug(article.relatedProductSlug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: { "@type": "Organization", name: article.author },
    keywords: article.keywords.join(", "),
  };

  return (
    <PageShell topTheme="dark">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow={`${article.category} • ${article.readTime}`}
        title={article.title}
        description={article.excerpt}
        backgroundImage={article.image}
      />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#304e42]/12 pb-5 text-xs text-[#355a42]">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 font-semibold text-[#304e42] hover:text-[#52805a]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Insights
          </Link>
          <div className="flex items-center gap-3">
            <span>{article.author}</span>
            <span>&bull;</span>
            <span>{article.publishedAt}</span>
            <span>&bull;</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>
        </div>

        <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-3xl border border-[#304e42]/12 bg-[#304e42] shadow-md">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="space-y-9">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight text-[#304e42]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#355a42]"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <BambooNodeDivider className="my-12" />

        {/* Keywords & Related Product Callout */}
        <div className="flex flex-wrap gap-2">
          {article.keywords.map((kw) => (
            <span
              key={kw}
              className="rounded-full border border-[#304e42]/15 bg-white px-3 py-1 text-xs font-medium text-[#355a42]"
            >
              #{kw}
            </span>
          ))}
        </div>

        {relatedProduct && (
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#a1b18c]/35 bg-[#304e42] p-7 text-[#f4f3ee] sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#a1b18c]">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Roast
              </span>
              <h3 className="text-xl font-semibold">{relatedProduct.name}</h3>
              <p className="max-w-lg text-xs text-[#dad7ce]">
                {relatedProduct.subtitle} &bull; {relatedProduct.peakTemp} Kiln
                &bull; Available in Powder &amp; Granules
              </p>
            </div>

            <Link
              href={`/products/${relatedProduct.slug}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#dad7ce] px-5 py-3 text-sm font-semibold text-[#304e42] transition-colors hover:bg-[#a1b18c]"
            >
              Explore {relatedProduct.roastLevel}X Roast
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </main>
    </PageShell>
  );
}
