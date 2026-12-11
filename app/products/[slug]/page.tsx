import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import SiteFooter from "@/components/SiteFooter";
import SiteNavbar from "@/components/SiteNavbar";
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
    <div className="flex min-h-screen flex-col bg-[#faf8f0] text-[#14230d]">
      <SiteNavbar />
      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 text-sm text-[#4c5d41] sm:px-8">
            Loading product details...
          </div>
        }
      >
        <ProductDetailClient product={product} />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
