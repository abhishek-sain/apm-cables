import type { Metadata } from "next";
import ProductTemplate from "@/components/products/ProductTemplate";
import { buildMetadata } from "@/lib/metadata";
import { getProduct } from "@/data/products";

const product = getProduct("multicore-cables")!;

export const metadata: Metadata = buildMetadata({
  title: "Multicore Cables | 2 to 24 Core",
  description: "APM PVC insulated and sheathed multicore round cables, 2 to 24 core configurations, IS 694:2010, 1100V.",
  path: "/products/multicore-cables/",
});

export default function MulticoreCablesPage() {
  return <ProductTemplate product={product} />;
}
