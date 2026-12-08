import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Scene3D from "@/components/three/Scene3D";

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden text-white bg-[radial-gradient(120%_120%_at_20%_0%,_#1f2937_0%,_#0b0f14_60%,_#000_100%)]"
    >
      <Scene3D mode="hero" className="absolute inset-0 w-full h-full" />
      <div className="container mx-auto px-4 py-24 sm:py-32 md:py-40 relative z-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] mb-4 text-red-400">
            Indian Electrical Cable Manufacturer
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            Engineering Power. Connecting Possibilities.
          </h1>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 opacity-90">
            Manufactured with 99.97% Pure Copper &bull; Flame Retardant (FR) &bull; IS 694 Certified
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              href="/products/"
              className="bg-white text-red-600 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center inline-flex items-center justify-center gap-2"
            >
              Explore Products <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact/"
              className="border-2 border-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors text-center"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
