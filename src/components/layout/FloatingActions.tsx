"use client";

import { useEffect, useState } from "react";
import { MessageCircle, ArrowUp } from "lucide-react";
import { company } from "@/data/company";

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 500);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href={company.whatsappHref}
        aria-label="Chat on WhatsApp"
        className="fixed right-4 bottom-20 z-50 w-13 h-13 p-3 rounded-full bg-[#25d366] text-white shadow-xl hover:-translate-y-0.5 transition-transform"
      >
        <MessageCircle size={24} />
      </a>
      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-4 bottom-4 z-50 w-13 h-13 p-3 rounded-full bg-gray-900 text-white shadow-xl transition-opacity ${
          visible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
}
