import Link from "next/link";
import { Phone, MessageCircle, Mail, ArrowRight } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { company } from "@/data/company";

export default function ContactSummary() {
  return (
    <section id="contact" className="py-12 sm:py-16 bg-gray-100" aria-label="Contact summary">
      <RevealOnScroll className="container mx-auto px-4 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6">Get in Touch</h2>
        <div className="flex flex-wrap justify-center gap-6 text-gray-700 mb-8">
          <a href={company.phoneHref} className="hover:text-red-600 inline-flex items-center gap-2">
            <Phone className="text-red-600" size={18} /> {company.phoneDisplay}
          </a>
          <a href={company.whatsappHref} className="hover:text-red-600 inline-flex items-center gap-2">
            <MessageCircle className="text-red-600" size={18} /> {company.whatsappDisplay}
          </a>
          <a href={`mailto:${company.email}`} className="hover:text-red-600 inline-flex items-center gap-2">
            <Mail className="text-red-600" size={18} /> {company.email}
          </a>
        </div>
        <Link
          href="/contact/"
          className="inline-flex items-center gap-2 bg-gradient-to-br from-red-600 to-red-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg shadow-red-600/30"
        >
          Go to Contact Page <ArrowRight size={18} />
        </Link>
      </RevealOnScroll>
    </section>
  );
}
