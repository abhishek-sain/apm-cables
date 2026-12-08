import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import Eyebrow from "@/components/ui/Eyebrow";
import { buildMetadata } from "@/lib/metadata";
import { products } from "@/data/products";
import { iconMap } from "@/components/products/icon-map";
import { company } from "@/data/company";

export const metadata: Metadata = buildMetadata({
  title: "Products — PVC, Project, Multicore, Special & Shielded Cables",
  description:
    "Browse APM's full range of electrical wires and cables: PVC insulated wires, FR/FRLS project wires, multicore cables, special-application cables, and shielded cables.",
  path: "/products/",
});

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: company.siteUrl + "/" },
              { "@type": "ListItem", position: 2, name: "Products", item: company.siteUrl + "/products/" },
            ],
          }),
        }}
      />
      <section className="bg-gradient-to-r from-red-700 to-red-900 text-white py-16">
        <div className="container mx-auto px-4">
          <Eyebrow light>Product Catalogue</Eyebrow>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Electrical Wires &amp; Cables</h1>
          <p className="text-lg sm:text-xl opacity-90 max-w-2xl">99.97% pure copper &bull; Flame Retardant (FR) &bull; IS 694 Certified</p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, i) => {
            const Icon = iconMap[product.icon];
            return (
              <RevealOnScroll key={product.slug} delay={i * 0.05}>
                <Link href={`/products/${product.slug}/`} className="block bg-white rounded-xl shadow-lg overflow-hidden h-full transition-transform hover:-translate-y-1.5 hover:shadow-2xl">
                  <div className={`${product.colorClass} text-white p-6`}>
                    {Icon && <Icon size={40} className="mb-4" />}
                    <h2 className="text-xl font-bold">{product.shortName}</h2>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                    <span className="text-red-600 font-medium text-sm inline-flex items-center gap-1">
                      View Specs &amp; Pricing <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>
    </>
  );
}
