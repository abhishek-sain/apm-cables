import { Atom, BadgeCheck, Sun } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import ContentPlaceholder from "@/components/ui/ContentPlaceholder";

export default function ManufacturingQuality() {
  return (
    <section className="py-12 sm:py-16 bg-white" aria-label="Manufacturing and quality">
      <div className="container mx-auto px-4">
        <RevealOnScroll className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Manufacturing &amp; Quality</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base">Built on verified standards, not marketing claims</p>
        </RevealOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          <RevealOnScroll className="bg-white rounded-xl shadow-lg p-6 text-center">
            <Atom className="text-red-600 mx-auto mb-3" size={32} />
            <h3 className="font-bold text-lg mb-2">99.97% Pure Copper</h3>
            <p className="text-gray-600 text-sm">Highest conductivity conductors across the product range.</p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.05} className="bg-white rounded-xl shadow-lg p-6 text-center">
            <BadgeCheck className="text-red-600 mx-auto mb-3" size={32} />
            <h3 className="font-bold text-lg mb-2">IS 694 Compliance</h3>
            <p className="text-gray-600 text-sm">PVC insulated wires and multicore cables manufactured to IS 694:2010.</p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1} className="bg-white rounded-xl shadow-lg p-6 text-center">
            <Sun className="text-red-600 mx-auto mb-3" size={32} />
            <h3 className="font-bold text-lg mb-2">EN 50618 Solar Cables</h3>
            <p className="text-gray-600 text-sm">Solar cables manufactured to the EN 50618 international standard.</p>
          </RevealOnScroll>
        </div>
        <RevealOnScroll className="mt-6 sm:mt-8">
          <ContentPlaceholder>
            Factory tour photography, process documentation, and third-party certification scans (ISO, BIS license
            copies, test reports) have not been supplied. Add them here once available.
          </ContentPlaceholder>
        </RevealOnScroll>
      </div>
    </section>
  );
}
