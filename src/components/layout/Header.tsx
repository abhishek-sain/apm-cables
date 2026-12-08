"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, FileText } from "lucide-react";
import { company } from "@/data/company";
import { products } from "@/data/products";
import { withBasePath } from "@/lib/basePath";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About Us" },
  { href: "/products/", label: "Products" },
  { href: "/contact/", label: "Contact Us" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    function onClick(e: MouseEvent) {
      if (
        open &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !toggleRef.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="bg-red-600 text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-1 sm:gap-0">
          <a href={company.phoneHref} className="hover:underline">
            Customer Care: {company.phoneDisplay}
          </a>
          <a href={`mailto:${company.email}`} className="hover:underline">
            {company.email}
          </a>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link href="/" aria-label="APM Cables home" className="flex items-center gap-4">
            <Image
              src={withBasePath("/images/apm-cables-logo-removebg-preview.png")}
              alt="APM Cables and Wires Pvt. Ltd. logo"
              width={80}
              height={80}
              className="w-16 sm:w-20 h-auto"
              priority
            />
            <span className="hidden md:block border-l border-gray-300 pl-4">
              <span className="block text-lg font-semibold tagline-gradient">{company.tagline}</span>
              <span className="block text-sm text-gray-600">{company.subTagline}</span>
            </span>
          </Link>

          <button
            ref={toggleRef}
            className="lg:hidden text-gray-700"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            {NAV.map((item) => {
              const isProducts = item.label === "Products";
              const current = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return isProducts ? (
                <div className="relative group" key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 text-gray-700 hover:text-red-600 font-medium transition-colors"
                    aria-current={current ? "page" : undefined}
                  >
                    {item.label} <ChevronDown size={14} />
                  </Link>
                  <div className="absolute left-0 mt-2 w-56 bg-white shadow-lg rounded-lg py-2 hidden group-hover:block z-50">
                    {products.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}/`}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-red-600 text-sm"
                      >
                        {p.shortName}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-700 hover:text-red-600 font-medium transition-colors"
                  aria-current={current ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact/"
            className="hidden lg:inline-flex items-center gap-2 bg-gradient-to-br from-red-600 to-red-700 text-white px-6 py-2 rounded-lg font-medium shadow-lg shadow-red-600/30 hover:-translate-y-0.5 transition-transform"
          >
            <FileText size={16} /> Get Quote
          </Link>
        </div>
      </div>

      <nav
        id="mobile-menu"
        ref={menuRef}
        aria-label="Mobile"
        className={`lg:hidden bg-white shadow-lg px-6 overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-3 py-4">
          {NAV.filter((n) => n.label !== "Products").map((item) => (
            <Link key={item.href} href={item.href} className="block text-gray-700 hover:text-red-600 font-medium" onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}/`}
              className="block text-gray-700 hover:text-red-600 font-medium pl-4"
              onClick={() => setOpen(false)}
            >
              {p.shortName}
            </Link>
          ))}
          <Link
            href="/contact/"
            className="block bg-red-600 text-white px-4 py-2 rounded-lg text-center font-medium"
            onClick={() => setOpen(false)}
          >
            Get Quote
          </Link>
        </div>
      </nav>
    </header>
  );
}
