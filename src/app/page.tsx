import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import AboutSummary from "@/components/sections/AboutSummary";
import ProductGrid from "@/components/sections/ProductGrid";
import CableConstruction from "@/components/sections/CableConstruction";
import ManufacturingQuality from "@/components/sections/ManufacturingQuality";
import WhyChooseApm from "@/components/sections/WhyChooseApm";
import Applications from "@/components/sections/Applications";
import CTASection from "@/components/sections/CTASection";
import ContactSummary from "@/components/sections/ContactSummary";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutSummary />
      <ProductGrid />
      <CableConstruction />
      <ManufacturingQuality />
      <WhyChooseApm />
      <Applications />
      <CTASection />
      <ContactSummary />
    </>
  );
}
