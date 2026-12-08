import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { products } from "@/data/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/about/", "/products/", "/contact/"];
  const productPaths = products.map((p) => `/products/${p.slug}/`);

  return [...staticPaths, ...productPaths].map((path) => ({
    url: `${company.siteUrl}${path}`,
    priority: path === "/" ? 1.0 : path === "/products/" ? 0.9 : 0.8,
  }));
}
