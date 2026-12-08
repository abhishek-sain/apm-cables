import type { Metadata } from "next";
import ProductTemplate from "@/components/products/ProductTemplate";
import { buildMetadata } from "@/lib/metadata";
import { getProduct } from "@/data/products";

const product = getProduct("shielded-cables")!;

export const metadata: Metadata = buildMetadata({
  title: "Shielded Cables | Mylar Tape Shield",
  description: "APM shielded cables: flexible stranded bare copper conductor with aluminium mylar tape shield, PVC insulated, 2 to 16 core.",
  path: "/products/shielded-cables/",
});

export default function ShieldedCablesPage() {
  return <ProductTemplate product={product} />;
}
