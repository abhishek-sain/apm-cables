import type { Metadata } from "next";
import { Target, Eye, BadgeCheck, Factory, Phone, MessageCircle, Mail, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import ContentPlaceholder from "@/components/ui/ContentPlaceholder";
import Eyebrow from "@/components/ui/Eyebrow";
import { buildMetadata } from "@/lib/metadata";
import { company } from "@/data/company";

export const metadata: Metadata = buildMetadata({
  title: "About Us | Electrical Cable Manufacturer",
  description:
    "APM Cables and Wires Pvt. Ltd. — manufacturer of 99.97% pure copper, IS 694 certified electrical wires and cables, based in Kolkata, India.",
  path: "/about/",
});

export default function AboutPage() {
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
              { "@type": "ListItem", position: 2, name: "About Us", item: company.siteUrl + "/about/" },
            ],
          }),
        }}
      />
      <section className="bg-gradient-to-r from-red-700 to-red-900 text-white py-16">
        <div className="container mx-auto px-4">
          <Eyebrow light>About Us</Eyebrow>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{company.legalName}</h1>
          <p className="text-lg sm:text-xl opacity-90 max-w-2xl">
            Manufacturing premium electrical wires and cables for residential, commercial, and industrial applications.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <RevealOnScroll>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Who We Are</h2>
            <p className="text-gray-600 mb-4">
              {company.legalName} manufactures electrical wires and cables, specializing in high-quality electrical
              solutions built around 99.97% pure copper conductors for superior conductivity and performance.
            </p>
            <p className="text-gray-600">
              Our marketing office is based in {company.address.city}, and our product range spans PVC insulated
              wires, FR/FRLS project wires, multicore cables, special-application cables (submersible, solar,
              speaker) and shielded cables.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <Target className="text-red-600 mb-3" size={28} />
              <h3 className="font-bold text-lg mb-2">Our Mission</h3>
              <p className="text-gray-600 text-sm">
                To provide safe, reliable, and high-performance electrical solutions that empower modern living.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <Eye className="text-red-600 mb-3" size={28} />
              <h3 className="font-bold text-lg mb-2">Our Vision</h3>
              <p className="text-gray-600 text-sm">To be a trusted name in electrical wires and cables across India.</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <BadgeCheck className="text-red-600 mb-3" size={28} />
              <h3 className="font-bold text-lg mb-2">Standards</h3>
              <p className="text-gray-600 text-sm">
                {company.standards.map((s) => (
                  <span key={s} className="block">{s}</span>
                ))}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <Factory className="text-red-600 mb-3" size={28} />
              <h3 className="font-bold text-lg mb-2">Registration</h3>
              <p className="text-gray-600 text-sm">CIN: {company.cin}</p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">Company History &amp; Milestones</h2>
            <div className="max-w-3xl mx-auto">
              <ContentPlaceholder>
                A verified founding date, history and milestone timeline have not been supplied. Replace this block
                with APM&apos;s real company history when available &mdash; do not invent dates or achievements.
              </ContentPlaceholder>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">Manufacturing Facility</h2>
            <div className="max-w-3xl mx-auto">
              <ContentPlaceholder>
                Real factory/production-line photography has not been supplied. Add genuine facility photos here
                &mdash; never a generic stock photo presented as APM&apos;s own factory.
              </ContentPlaceholder>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white">
        <RevealOnScroll className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-6">Reach Us</h2>
            <div className="space-y-4 text-sm">
              <div>
                <div className="font-semibold">Marketing Office</div>
                <div>{company.address.line}, {company.address.city} &ndash; {company.address.postalCode}</div>
              </div>
              <a href={company.phoneHref} className="flex items-center gap-3"><Phone className="text-red-400" size={18} /> {company.phoneDisplay}</a>
              <a href={company.whatsappHref} className="flex items-center gap-3"><MessageCircle className="text-red-400" size={18} /> {company.whatsappDisplay}</a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3"><Mail className="text-red-400" size={18} /> {company.email}</a>
            </div>
          </div>
          <div className="flex items-center lg:justify-end">
            <Link href="/contact/" className="bg-gradient-to-br from-red-600 to-red-700 px-8 py-3 rounded-lg font-semibold inline-flex items-center gap-2">
              <FileText size={18} /> Request a Quote <ArrowRight size={18} />
            </Link>
          </div>
        </RevealOnScroll>
      </section>
    </>
  );
}
