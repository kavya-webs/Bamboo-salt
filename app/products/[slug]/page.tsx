import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import ProductDetailClient from "@/components/ProductDetailClient";
import { BAMBOO_SALT_PRODUCTS, getProductBySlug } from "@/lib/products";

export function generateStaticParams() {
  return BAMBOO_SALT_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found — Bamu" };
  }
  return {
    title: `${product.name} — Bamu`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <PageShell topTheme="light">
      <div className="pt-20">
        <Suspense
          fallback={
            <div className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 text-sm text-[#4c5d41] sm:px-8">
              Loading product details...
            </div>
          }
        >
          <ProductDetailClient product={product} />
        </Suspense>
      </div>
    </PageShell>
  );
}
