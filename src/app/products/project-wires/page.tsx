import type { Metadata } from "next";
import ProductTemplate from "@/components/products/ProductTemplate";
import { buildMetadata } from "@/lib/metadata";
import { getProduct } from "@/data/products";

const product = getProduct("project-wires")!;

export const metadata: Metadata = buildMetadata({
  title: "Project Wires | FR & FRLS Cables",
  description: "APM single core FR and FRLS-H PVC flexible project wires, 200-300m lengths, for industrial and commercial projects.",
  path: "/products/project-wires/",
});

export default function ProjectWiresPage() {
  return <ProductTemplate product={product} />;
}
