import Link from "next/link";
import { company } from "@/data/company";
import { products } from "@/data/products";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 sm:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <div className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
              <div className="text-red-500">APM</div>
              <div className="text-xs sm:text-sm text-gray-400 -mt-1">Cables &amp; Wires</div>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm">Premium electrical wires and cables manufacturer.</p>
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
              <li><Link href="/" className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link href="/about/" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link href="/products/" className="text-gray-400 hover:text-white">Products</Link></li>
              <li><Link href="/contact/" className="text-gray-400 hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Products</h3>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}/`} className="text-gray-400 hover:text-white">
                    {p.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Contact</h3>
            <ul className="space-y-1 sm:space-y-2 text-gray-400 text-xs sm:text-sm">
              <li>
                {company.address.line}, {company.address.city} &ndash; {company.address.postalCode}
              </li>
              <li><a href={company.phoneHref} className="hover:text-white">{company.phoneDisplay}</a></li>
              <li><a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-sm">
          <p>CIN: {company.cin}</p>
          <p className="mt-2 sm:mt-4">&copy; 2024 {company.legalName} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
