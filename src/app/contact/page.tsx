import type { Metadata } from "next";
import { Suspense } from "react";
import { Building2, Phone, MessageCircle, Mail } from "lucide-react";
import ContactForm from "@/components/sections/ContactForm";
import Eyebrow from "@/components/ui/Eyebrow";
import { buildMetadata } from "@/lib/metadata";
import { company } from "@/data/company";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us | Get a Quote",
  description:
    "Contact APM Cables and Wires Pvt. Ltd. for product enquiries and quotes. Phone, WhatsApp, email and office address for our Kolkata marketing office.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${company.siteUrl}/` },
              { "@type": "ListItem", position: 2, name: "Contact", item: `${company.siteUrl}/contact/` },
            ],
          }),
        }}
      />
      <section className="bg-gradient-to-r from-red-700 to-red-900 text-white py-16">
        <div className="container mx-auto px-4">
          <Eyebrow light>Get In Touch</Eyebrow>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg sm:text-xl opacity-90 max-w-2xl">Our team is ready to assist with your electrical wiring requirements.</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <Suspense fallback={<div className="bg-white rounded-xl shadow-lg p-8 h-96 animate-pulse" />}>
            <ContactForm />
          </Suspense>

          <div>
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Contact Information</h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-4">
                  <Building2 className="text-red-600 mt-1" size={20} />
                  <div>
                    <div className="font-bold">Marketing Office</div>
                    <div className="text-gray-600">{company.address.line}, {company.address.city} &ndash; {company.address.postalCode}</div>
                  </div>
                </div>
                <a href={company.phoneHref} className="flex items-center gap-4"><Phone className="text-red-600" size={20} /> {company.phoneDisplay}</a>
                <a href={company.whatsappHref} className="flex items-center gap-4"><MessageCircle className="text-red-600" size={20} /> {company.whatsappDisplay}</a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-4"><Mail className="text-red-600" size={20} /> {company.email}</a>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Business Hours</h2>
              <div className="space-y-2 text-sm">
                {company.businessHours.map((h) => (
                  <div key={h.label} className="flex justify-between">
                    <span>{h.label}</span>
                    <span>{h.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
