import Scene3D from "@/components/three/Scene3D";

const LAYER_LABELS = [
  { step: "1. Conductor", detail: "99.97% pure copper" },
  { step: "2. Insulation", detail: "PVC, flame retardant" },
  { step: "3. Inner Sheath", detail: "Mechanical protection" },
  { step: "4. Outer Sheath", detail: "Environmental protection" },
];

export default function CableConstruction() {
  return (
    <section
      id="cable-construction"
      className="relative py-16 sm:py-24 bg-gray-900 text-white overflow-hidden"
      aria-label="Cable construction"
    >
      <Scene3D mode="exploded" scrollTriggerSelector="#cable-construction" className="absolute inset-0 w-full h-full opacity-70" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Engineered Layer by Layer</h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Scroll to see the conductor, insulation and sheath layers separate and come back together.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 text-center">
          {LAYER_LABELS.map((layer) => (
            <div key={layer.step}>
              <div className="font-bold text-red-400">{layer.step}</div>
              <p className="text-sm text-gray-300 mt-1">{layer.detail}</p>
            </div>
          ))}
        </div>
        <noscript>
          <p className="text-center text-gray-400 mt-6">Enable JavaScript to view the interactive 3D cable model.</p>
        </noscript>
      </div>
    </section>
  );
}
