import Link from "next/link";
import { ArrowRight } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { products } from "@/data/products";
import { iconMap } from "@/components/products/icon-map";

export default function ProductGrid() {
  return (
    <section id="products" className="py-12 sm:py-16 bg-white" aria-label="Product range">
      <div className="container mx-auto px-4">
        <RevealOnScroll className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Product Range</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base">
            A comprehensive range of electrical wires and cables designed to meet diverse requirements
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
          {products.map((product, i) => {
            const Icon = iconMap[product.icon];
            return (
              <RevealOnScroll key={product.slug} delay={i * 0.05}>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
                  <div className={`${product.colorClass} text-white p-4 sm:p-6`}>
                    {Icon && <Icon size={36} className="mb-3 sm:mb-4" />}
                    <h3 className="text-lg sm:text-xl font-bold">{product.shortName}</h3>
                  </div>
                  <div className="p-4 sm:p-6">
                    <p className="text-gray-600 mb-4 text-sm">{product.tagline}</p>
                    <Link href={`/products/${product.slug}/`} className="text-red-600 font-medium hover:underline text-sm inline-flex items-center gap-1">
                      View Specs <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
