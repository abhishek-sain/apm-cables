import RevealOnScroll from "@/components/ui/RevealOnScroll";

const APPLICATIONS = [
  { label: "Residential Lighting & Sockets", className: "bg-red-100 text-red-700" },
  { label: "Air Conditioning Units", className: "bg-blue-100 text-blue-700" },
  { label: "Heavy Industrial Supply", className: "bg-purple-100 text-purple-700" },
  { label: "Commercial Buildings", className: "bg-indigo-100 text-indigo-700" },
  { label: "Submersible Pump Motors", className: "bg-yellow-100 text-yellow-700" },
  { label: "Solar Installations", className: "bg-green-100 text-green-700" },
  { label: "Professional Audio", className: "bg-pink-100 text-pink-700" },
];

export default function Applications() {
  return (
    <section className="py-12 sm:py-16 bg-white" aria-label="Applications">
      <div className="container mx-auto px-4">
        <RevealOnScroll className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Application Areas</h2>
        </RevealOnScroll>
        <RevealOnScroll className="flex flex-wrap justify-center gap-3">
          {APPLICATIONS.map((app) => (
            <span key={app.label} className={`${app.className} px-4 py-2 rounded-full text-sm`}>
              {app.label}
            </span>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}
