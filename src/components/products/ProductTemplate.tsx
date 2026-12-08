import Link from "next/link";
import { ChevronRight, ArrowRight, Check } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import ContentPlaceholder from "@/components/ui/ContentPlaceholder";
import Eyebrow from "@/components/ui/Eyebrow";
import SpecTable from "./SpecTable";
import { products } from "@/data/products";
import type { Product } from "@/types/product";
import { company } from "@/data/company";

export default function ProductTemplate({ product }: { product: Product }) {
  const related = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            brand: { "@type": "Brand", name: "APM Cables and Wires" },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${company.siteUrl}/` },
              { "@type": "ListItem", position: 2, name: "Products", item: `${company.siteUrl}/products/` },
              { "@type": "ListItem", position: 3, name: product.shortName, item: `${company.siteUrl}/products/${product.slug}/` },
            ],
          }),
        }}
      />

      <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-4 text-sm text-gray-500 flex items-center gap-1">
        <Link href="/" className="hover:text-red-600">Home</Link>
        <ChevronRight size={14} />
        <Link href="/products/" className="hover:text-red-600">Products</Link>
        <ChevronRight size={14} />
        <span className="text-gray-700">{product.shortName}</span>
      </nav>

      <section className="py-8 sm:py-12">
        <div className="container mx-auto px-4">
          <Eyebrow>Product</Eyebrow>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>
          <p className="text-gray-600 max-w-3xl">{product.description}</p>
        </div>
      </section>

      {product.sections.map((section, i) => (
        <section key={section.heading} className={`py-8 sm:py-12 ${i % 2 === 0 ? "bg-white" : "bg-gray-100"}`}>
          <RevealOnScroll className="container mx-auto px-4">
            <h2 className="text-xl font-bold text-gray-800 mb-2">{section.heading}</h2>
            {section.body && <p className="text-gray-600 text-sm mb-6">{section.body}</p>}

            {section.specs && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {section.specs.map((s) => (
                  <div key={s.label} className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">{s.label}</div>
                    <div className="font-bold">{s.value}</div>
                  </div>
                ))}
              </div>
            )}

            {section.tables?.map((table) => (
              <div key={table.title} className="mb-6">
                <SpecTable table={table} />
              </div>
            ))}

            {section.features && (
              <ul className="space-y-2 text-sm text-gray-700 mt-4">
                {section.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="text-green-500 shrink-0 mt-0.5" size={16} /> {f}
                  </li>
                ))}
              </ul>
            )}
          </RevealOnScroll>
        </section>
      ))}

      <section className="py-8 sm:py-12 bg-gray-100">
        <RevealOnScroll className="container mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Applications</h2>
          <div className="flex flex-wrap gap-3 mb-8">
            {product.applications.map((app) => (
              <span key={app} className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm">{app}</span>
            ))}
          </div>
          {product.hasCertPlaceholder && (
            <ContentPlaceholder>
              Independent certification scans (BIS/IS 694 license copy) have not been supplied &mdash; available on
              request from APM; add the document/image here once provided.
            </ContentPlaceholder>
          )}
        </RevealOnScroll>
      </section>

      <section className="py-8 sm:py-12 bg-white text-center">
        <RevealOnScroll className="container mx-auto px-4">
          <Link
            href={`/contact/?product=${encodeURIComponent(product.shortName)}`}
            className="bg-gradient-to-br from-red-600 to-red-700 text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center gap-2"
          >
            Enquire About {product.shortName} <ArrowRight size={18} />
          </Link>
        </RevealOnScroll>
      </section>

      <section className="py-8 sm:py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Related Products</h2>
          <div className="flex flex-wrap gap-4 text-sm">
            {related.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}/`} className="text-red-600 hover:underline">
                {p.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
