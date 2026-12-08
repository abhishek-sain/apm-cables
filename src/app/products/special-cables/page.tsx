import type { Metadata } from "next";
import ProductTemplate from "@/components/products/ProductTemplate";
import { buildMetadata } from "@/lib/metadata";
import { getProduct } from "@/data/products";

const product = getProduct("special-cables")!;

export const metadata: Metadata = buildMetadata({
  title: "Special Application Cables | Submersible, Solar & Speaker",
  description: "APM special application cables: submersible pump flat cables, EN 50618 solar cables, and professional speaker cables.",
  path: "/products/special-cables/",
});

export default function SpecialCablesPage() {
  return <ProductTemplate product={product} />;
}
