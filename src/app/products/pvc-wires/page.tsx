import type { Metadata } from "next";
import ProductTemplate from "@/components/products/ProductTemplate";
import { buildMetadata } from "@/lib/metadata";
import { getProduct } from "@/data/products";

const product = getProduct("pvc-wires")!;

export const metadata: Metadata = buildMetadata({
  title: "PVC Insulated Wires | IS 694 Certified",
  description:
    "APM PVC insulated single core electrical wires, IS 694 certified, 1100V, 99.97% pure copper, available in 90m box and 180m coil packaging.",
  path: "/products/pvc-wires/",
});

export default function PvcWiresPage() {
  return <ProductTemplate product={product} />;
}
