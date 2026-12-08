import { Zap, FlameKindling, BadgeCheck, Wrench } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const FEATURES = [
  { icon: Zap, title: "99.97% Pure Copper", body: "Highest conductivity for better performance and energy efficiency" },
  { icon: FlameKindling, title: "Flame Retardant", body: "FR & FRLS options for enhanced safety in all environments" },
  { icon: BadgeCheck, title: "IS 694 Certified", body: "Complies with Indian Standard specifications for quality assurance" },
  { icon: Wrench, title: "Superior Flexibility", body: "Easy installation and handling for all types of applications" },
];

export default function WhyChooseApm() {
  return (
    <section id="features" className="py-12 sm:py-16 bg-gray-100" aria-label="Why choose APM">
      <div className="container mx-auto px-4">
        <RevealOnScroll className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Choose APM Cables &amp; Wires?</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base">Our commitment to quality and compliance</p>
        </RevealOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {FEATURES.map((f, i) => (
            <RevealOnScroll key={f.title} delay={i * 0.05} className="bg-white rounded-xl shadow-lg p-4 sm:p-6 text-center">
              <f.icon className="text-red-600 mx-auto mb-3 sm:mb-4" size={36} />
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm sm:text-base">{f.body}</p>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
