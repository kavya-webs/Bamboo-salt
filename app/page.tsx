import type { Metadata } from "next";
import HomeExperience from "@/components/HomeExperience";
import { BAMBOO_SALT_PRODUCTS } from "@/lib/products";
import { SEEDED_REVIEWS } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Bamu — Royal 3X, 6X, 9X & 12X Roasted Bamboo Salt",
  description:
    "Discover Bamu small-batch roasted bamboo salt purified in wild 3-year bamboo and 1,500°C pinewood kilns. Shop 12X Sovereign Reserve, 9X Master Purple, 6X, and 3X in Powder and Granules.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Bamu Bamboo Salt",
    url: "https://bamubamboosalt.com",
    logo: "https://bamubamboosalt.com/images/bamu-icon.png",
    sameAs: [],
  };

  const featuredProducts = BAMBOO_SALT_PRODUCTS.filter((p) =>
    [6, 9, 12].includes(p.roastLevel)
  );

  const showcaseJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Bamu Roasted Bamboo Salt Royal Collection",
    itemListElement: featuredProducts.map((product, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.shortDescription,
        image: `https://bamubamboosalt.com${product.image}`,
        brand: { "@type": "Brand", name: "Bamu" },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: product.prices["150g"],
          highPrice: product.prices["300g"],
          availability: "https://schema.org/InStock",
        },
        ...(product.roastLevel === 12
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5.0",
                reviewCount: String(SEEDED_REVIEWS.length),
              },
            }
          : {}),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([organizationJsonLd, showcaseJsonLd]),
        }}
      />
      <HomeExperience />
    </>
  );
}
