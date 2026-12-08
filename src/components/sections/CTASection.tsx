import Link from "next/link";
import { FileText } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function CTASection() {
  return (
    <section
      className="py-12 sm:py-16 text-white"
      style={{ background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)" }}
      aria-label="Request a quote"
    >
      <RevealOnScroll className="container mx-auto px-4 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">Ready to Experience the APM Difference?</h2>
        <p className="text-lg sm:text-xl mb-6 sm:mb-8 max-w-3xl mx-auto opacity-90">
          Get in touch with our team to discuss your requirements or request a quote
        </p>
        <Link
          href="/contact/"
          className="bg-white text-red-600 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-sm sm:text-base inline-flex items-center gap-2"
        >
          <FileText size={18} /> Request a Quote
        </Link>
      </RevealOnScroll>
    </section>
  );
}
