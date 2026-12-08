import type { Product } from "@/types/product";

/**
 * All figures below are migrated verbatim from the original static site
 * (about.html / products.html, list prices effective 24 June 2025).
 * Nothing here is invented; do not add specs without a verified source.
 */
export const products: Product[] = [
  {
    slug: "pvc-wires",
    name: "PVC Insulated Wires & Cables",
    shortName: "PVC Wires",
    tagline: "Single Core PVC Insulated Wires (IS 694 | 1100 Volts)",
    description:
      "Single Core PVC Insulated Wires (IS 694 | 1100 Volts) available in 90m box and 180m coil packaging. Manufactured with 99.97% pure copper conductors and flame-retardant PVC insulation.",
    icon: "Zap",
    colorClass: "bg-red-600",
    applications: ["Residential Wiring", "Lighting Circuits", "General Purpose Household Use"],
    hasCertPlaceholder: true,
    sections: [
      {
        heading: "90 Meter Box Packaging",
        body: "List price effective 24 June 2025",
        tables: [
          {
            title: "90 Meter Box Packaging",
            headers: ["Conductor Area (sq.mm.)", "List Price (₹)", "Coils per Carton"],
            rows: [
              [0.75, "1,440", 28],
              [1.0, "1,880", 24],
              [1.5, "2,765", 16],
              [2.5, "4,410", 12],
              [4.0, "6,595", 8],
              [6.0, "10,130", 6],
              [10, "18,130", 1],
              [16, "28,615", 1],
            ],
          },
        ],
      },
      {
        heading: "180 Meter Coil",
        body: "List price effective 24 June 2025",
        tables: [
          {
            title: "180 Meter Coil",
            headers: ["Conductor Area (sq.mm.)", "List Price (₹)", "Coils per Carton"],
            rows: [
              [0.75, "2,515", 8],
              [1.0, "3,270", 8],
              [1.5, "4,775", 6],
              [2.5, "7,755", 4],
              [4.0, "12,035", 4],
              [6.0, "18,085", 4],
            ],
          },
        ],
        specs: [
          { label: "99.97%", value: "Pure Copper" },
          { label: "1100V", value: "Voltage Rating" },
          { label: "FR", value: "Flame Retardant" },
          { label: "IS 694", value: "Certified" },
        ],
      },
    ],
  },
  {
    slug: "project-wires",
    name: "Project Wires (200-300m)",
    shortName: "Project Wires",
    tagline: "FR & FRLS-H single core cables for industrial and commercial projects",
    description:
      "APM Single Core FR & FRLS-H PVC Flexible Cables for industrial and commercial projects, in 200–300m lengths.",
    icon: "Building2",
    colorClass: "bg-red-700",
    applications: ["Lighting", "General Purpose", "Power Sockets", "AC Units", "Heavy Duty", "Industrial", "Main Supply", "Commercial"],
    sections: [
      {
        heading: "Pricing by Size",
        tables: [
          {
            title: "Project Wires Pricing",
            headers: ["Size (sq.mm.)", "Available Length", "FRLF Price (₹)", "FRLS-H Price (₹)", "Application"],
            rows: [
              [0.75, "300 meters", "6,130", "6,320", "Lighting"],
              [1.0, "300 meters", "8,040", "8,275", "General Purpose"],
              [1.5, "300 meters", "11,840", "12,195", "Power Sockets"],
              [2.5, "300 meters", "19,210", "19,800", "AC Units"],
              [4.0, "200 meters", "19,785", "20,385", "Heavy Duty"],
              [6.0, "200 meters", "29,600", "30,495", "Industrial"],
              [10, "200 meters", "51,885", "53,405", "Main Supply"],
              [16, "200 meters", "82,260", "84,680", "Commercial"],
            ],
          },
        ],
        features: [
          "FRLF Cables: Flame Retardant Low Smoke cables for enhanced safety in residential buildings",
          "FRLS-H Cables: Flame Retardant Low Smoke Halogen Free cables for critical applications",
          "300m & 200m Packs: Optimized packaging for project requirements with minimal wastage",
        ],
      },
    ],
  },
  {
    slug: "multicore-cables",
    name: "Multicore Round Cables",
    shortName: "Multicore Cables",
    tagline: "PVC Insulated & PVC Sheathed Industrial Flexible Cables (1100V | IS 694:2010)",
    description:
      "PVC Insulated & PVC Sheathed Industrial Flexible Cables (1100 Volts | IS 694:2010), available in 2 to 24 core configurations.",
    icon: "Network",
    colorClass: "bg-red-800",
    applications: ["Industrial Control Panels", "Machine Wiring", "Panel Interconnection"],
    sections: [
      {
        heading: "Available Configurations",
        body: "2, 3, 4, 5, 7, 8, 10, 12, 14, 16, 19, 24 core",
      },
      {
        heading: "Price per 100 meters (2–5 Core)",
        tables: [
          {
            title: "2–5 Core",
            headers: ["Size", "2 Core", "3 Core", "4 Core", "5 Core"],
            rows: [
              ["0.75mm²", "₹7,020", "₹8,786", "₹10,989", "₹12,628"],
              ["1.0mm²", "₹8,515", "₹11,015", "₹13,946", "₹16,377"],
              ["1.5mm²", "₹9,918", "₹13,089", "₹16,748", "₹19,891"],
              ["2.5mm²", "₹12,684", "₹16,893", "₹22,106", "₹26,646"],
            ],
          },
        ],
      },
      {
        heading: "Price per 100 meters (6–10 Core)",
        tables: [
          {
            title: "6–10 Core",
            headers: ["Size", "6 Core", "7 Core", "8 Core", "10 Core"],
            rows: [
              ["0.75mm²", "₹14,756", "₹16,371", "₹18,555", "₹22,749"],
              ["1.0mm²", "₹19,232", "₹21,597", "₹24,589", "₹30,247"],
              ["1.5mm²", "₹23,672", "₹26,444", "₹29,938", "₹37,261"],
              ["2.5mm²", "₹31,055", "₹35,350", "₹40,501", "₹51,118"],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "special-cables",
    name: "Special Application Cables",
    shortName: "Special Cables",
    tagline: "Submersible, solar (EN 50618) and speaker cables for specialized applications",
    description:
      "Designed for specific industrial and commercial applications: submersible pumps, solar installations, and professional audio.",
    icon: "Plug",
    colorClass: "bg-red-900",
    applications: ["Submersible Pump Motors", "Solar Installations", "Professional Audio"],
    sections: [
      {
        heading: "Submersible Flat Cables",
        body: "Three Core PVC Insulated & Sheathed Cable for Submersible Pump Motors (1100 Volts)",
        tables: [
          {
            title: "Submersible Flat Cables",
            headers: ["Conductor Size (sq.mm.)", "Price (₹/meter)", "Application"],
            rows: [
              [1.5, "₹103.10", "Small Pumps"],
              [2.5, "₹159.95", "Medium Pumps"],
              [4.0, "₹239.35", "Industrial Pumps"],
              [6.0, "₹354.30", "Large Pumps"],
              [10.0, "₹615.95", "Heavy Duty Pumps"],
            ],
          },
        ],
      },
      {
        heading: "APM Solar Cables",
        body: "As per EN 50618 | UV Resistant | Zero Halogen",
        tables: [
          {
            title: "Solar Cables",
            headers: ["Size (sq.mm.)", "Type", "Price (₹/100m)"],
            rows: [
              [2.5, "Cross-Linkable E-Beam", "₹8,190"],
              [4, "Cross-Linkable E-Beam", "₹11,750"],
              [6, "Cross-Linkable E-Beam", "₹17,200"],
              [10, "Cross-Linkable E-Beam", "₹29,700"],
              [2.5, "Flexible Tinned Copper", "₹7,675"],
              [4, "Flexible Tinned Copper", "₹11,100"],
              [6, "Flexible Tinned Copper", "₹16,400"],
            ],
          },
        ],
      },
      {
        heading: "Speaker Cables",
        body: "High quality audio cables for professional applications",
        tables: [
          {
            title: "Speaker Cables",
            headers: ["Item Type", "Price (₹/100m)"],
            rows: [
              ["2 × 0.5 sq.mm", "₹2,560"],
              ["2 × 0.75 sq.mm", "₹3,816"],
              ["2 × 1.0 sq.mm", "₹4,805"],
              ["2 × 1.5 sq.mm", "₹6,920"],
            ],
          },
        ],
        features: [
          "Oxygen-free copper conductors",
          "Transparent sound reproduction",
          "Flexible PVC insulation",
        ],
      },
    ],
  },
  {
    slug: "shielded-cables",
    name: "Shielded Cables",
    shortName: "Shielded Cables",
    tagline: "Flexible Stranded Bare Copper Conductor with Aluminium Mylar Tape Shield",
    description: "Flexible Stranded Bare Copper Conductor with Aluminium Mylar Tape Shield, PVC insulated, 2 to 16 core.",
    icon: "ShieldCheck",
    colorClass: "bg-gray-800",
    applications: ["Instrumentation Wiring", "Noise-Sensitive Signal Runs"],
    sections: [
      {
        heading: "Construction",
        specs: [
          { label: "Conductor", value: "Flexible Stranded Bare Copper" },
          { label: "Shielding", value: "Aluminium Mylar Tape + ATC Drain Wire" },
          { label: "Insulation", value: "PVC Insulated" },
        ],
      },
      {
        heading: "Pricing per 100 meters",
        tables: [
          {
            title: "Shielded Cables Pricing",
            note: "Prices are per 100 meters, exclusive of GST.",
            headers: ["Cores", "0.50 mm²", "0.75 mm²", "1.0 mm²", "1.5 mm²", "2.5 mm²"],
            rows: [
              ["2 Core", "₹7,020", "₹8,515", "₹9,918", "₹12,684", "₹18,654"],
              ["3 Core", "₹8,786", "₹11,015", "₹13,089", "₹16,893", "₹25,929"],
              ["4 Core", "₹10,989", "₹13,946", "₹16,748", "₹22,106", "₹33,441"],
              ["5 Core", "₹12,628", "₹16,377", "₹19,891", "₹26,646", "₹41,531"],
              ["6 Core", "₹14,756", "₹19,232", "₹23,672", "₹31,055", "—"],
              ["7 Core", "₹16,371", "₹21,597", "₹26,444", "₹35,350", "₹54,415"],
              ["8 Core", "₹18,555", "₹24,589", "₹29,938", "₹40,501", "₹64,592"],
              ["10 Core", "₹22,749", "₹30,247", "₹37,261", "₹51,118", "₹80,104"],
              ["12 Core", "₹26,354", "₹35,368", "₹44,182", "₹59,715", "₹94,969"],
              ["14 Core", "₹30,008", "₹40,128", "₹50,850", "₹69,023", "₹111,305"],
              ["16 Core", "₹34,033", "₹46,611", "₹57,469", "₹78,249", "₹127,034"],
            ],
          },
        ],
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
