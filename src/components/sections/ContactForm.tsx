"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { company } from "@/data/company";
import { products } from "@/data/products";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") ?? "";
  const [status, setStatus] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const subject = encodeURIComponent(`Enquiry: ${data.get("product") || "General"}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nProduct: ${data.get("product")}\n\n${data.get("message")}`
    );
    setStatus("No email service is connected yet. Opening your email client to send this directly to sales@apmcables.com.");
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
      <h2 className="text-xl sm:text-2xl font-bold mb-2">Request a Quote</h2>
      <p className="text-sm bg-yellow-50 text-yellow-800 border border-yellow-200 rounded-lg p-3 mb-6">
        This form is not yet connected to an email service &mdash; submissions are not sent automatically. Please
        call <a href={company.phoneHref} className="underline">{company.phoneDisplay}</a>, WhatsApp{" "}
        <a href={company.whatsappHref} className="underline">{company.whatsappDisplay}</a>, or email{" "}
        <a href={`mailto:${company.email}`} className="underline">{company.email}</a> directly.
      </p>
      <form className="space-y-4" noValidate onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name" className="block text-gray-700 mb-2 text-sm">Name</label>
          <input id="name" name="name" type="text" required className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm" />
        </div>
        <div>
          <label htmlFor="email" className="block text-gray-700 mb-2 text-sm">Email</label>
          <input id="email" name="email" type="email" required className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-gray-700 mb-2 text-sm">Phone</label>
          <input id="phone" name="phone" type="tel" required className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm" />
        </div>
        <div>
          <label htmlFor="product" className="block text-gray-700 mb-2 text-sm">Product of Interest</label>
          <select
            id="product"
            name="product"
            defaultValue={initialProduct}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
          >
            <option value="">Select a product</option>
            {products.map((p) => (
              <option key={p.slug} value={p.shortName}>{p.shortName}</option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="message" className="block text-gray-700 mb-2 text-sm">Message</label>
          <textarea id="message" name="message" rows={4} required className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm" />
        </div>
        <button type="submit" className="w-full bg-gradient-to-br from-red-600 to-red-700 text-white py-3 rounded-lg font-semibold text-sm">
          Prepare Message
        </button>
        <p className="text-sm mt-2" role="status">{status}</p>
      </form>
    </div>
  );
}
