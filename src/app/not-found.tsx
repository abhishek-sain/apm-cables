import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | APM Cables & Wires",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex items-center justify-center py-24 sm:py-32">
      <div className="text-center px-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] mb-3 text-apm-red">Error 404</p>
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-800 mb-4">Page Not Found</h1>
        <p className="text-gray-600 max-w-md mx-auto mb-8">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="bg-gradient-to-br from-red-600 to-red-700 text-white px-6 py-3 rounded-lg font-semibold">
            Back to Home
          </Link>
          <Link href="/products/" className="border-2 border-red-600 text-red-600 px-6 py-3 rounded-lg font-semibold">
            View Products
          </Link>
        </div>
      </div>
    </div>
  );
}
