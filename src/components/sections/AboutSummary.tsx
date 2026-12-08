import Link from "next/link";
import { Award, ArrowRight, ShieldCheck, BadgeCheck } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import ContentPlaceholder from "@/components/ui/ContentPlaceholder";

export default function AboutSummary() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-gray-100" aria-label="About APM">
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <RevealOnScroll>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">
            About APM Cables &amp; Wires
          </h2>
          <p className="text-gray-600 mb-4 text-sm sm:text-base">
            APM Cables and Wires Pvt. Ltd. is a manufacturer of premium electrical wires and cables in India,
            producing high-quality electrical solutions for residential, commercial, and industrial applications.
          </p>
          <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
            Our products are manufactured using 99.97% pure copper, ensuring superior conductivity and
            performance. Our PVC wires are IS 694 certified and meet stringent quality standards.
          </p>
          <div className="flex flex-wrap gap-4 mb-6 text-sm sm:text-base">
            <span className="flex items-center gap-2"><BadgeCheck className="text-red-600" size={20} /> IS 694 Certified</span>
            <span className="flex items-center gap-2"><Award className="text-red-600" size={20} /> Quality Assured</span>
            <span className="flex items-center gap-2"><ShieldCheck className="text-red-600" size={20} /> Safe &amp; Reliable</span>
          </div>
          <Link href="/about/" className="text-red-600 font-medium hover:underline inline-flex items-center gap-1">
            Read our full story <ArrowRight size={16} />
          </Link>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <ContentPlaceholder>
            Real manufacturing-facility photography has not been supplied yet. Replace this block with genuine
            factory/production-line photos when available &mdash; do not substitute stock imagery presented as
            APM&apos;s own facility.
          </ContentPlaceholder>
        </RevealOnScroll>
      </div>
    </section>
  );
}
