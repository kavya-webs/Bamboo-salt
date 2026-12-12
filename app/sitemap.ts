import type { MetadataRoute } from "next";
import { BAMU_INSIGHTS } from "@/lib/insights";
import { BAMBOO_SALT_PRODUCTS } from "@/lib/products";

const BASE_URL = "https://bamubamboosalt.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/insights",
    "/faqs",
    "/inquiry",
    "/about",
    "/contact",
    "/craft",
    "/bulk-orders",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const productRoutes = BAMBOO_SALT_PRODUCTS.map((product) => ({
    url: `${BASE_URL}/products/${product.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const insightRoutes = BAMU_INSIGHTS.map((article) => ({
    url: `${BASE_URL}/insights/${article.slug}`,
    lastModified: article.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...productRoutes, ...insightRoutes];
}
