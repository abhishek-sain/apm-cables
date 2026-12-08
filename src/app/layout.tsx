import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { company } from "@/data/company";
import { withBasePath } from "@/lib/basePath";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: "APM Cables & Wires | Premium Electrical Wires & Cables Manufacturer in India",
    template: "%s | APM Cables & Wires",
  },
  description:
    "APM Cables and Wires Pvt. Ltd. manufactures premium 99.97% pure copper electrical wires and cables — PVC wires, FR/FRLS project wires, multicore, special application, and shielded cables, IS 694 certified.",
  icons: { icon: withBasePath("/images/apm-cables-logo-removebg-preview.png") },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: company.legalName,
              url: company.siteUrl,
              logo: `${company.siteUrl}/images/apm-cables-logo.jpeg`,
              email: company.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: company.address.line,
                addressLocality: company.address.city,
                postalCode: company.address.postalCode,
                addressCountry: "IN",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "APM Cables and Wires",
              url: company.siteUrl,
            }),
          }}
        />
        <SmoothScroll />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
