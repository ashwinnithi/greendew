"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { products } from "@/lib/data";
import { useInquiryForm } from "@/hooks/useInquiryForm";

const initialForm = {
  name: "",
  company: "",
  country: "",
  email: "",
  phone: "",
  product: "Moringa Leaf Powder",
  quantity: "",
  message: ""
};

export function InquiryForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState(initialForm);
  const { loading, success, error, submitForm } = useInquiryForm();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const successResult = await submitForm(form);
    if (successResult) {
      setForm(initialForm);
    }
  }

  const inputClass = "w-full rounded-md border border-leaf/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-leaf focus:ring-4 focus:ring-leaf/10";

  return (
    <form id="inquiry" onSubmit={onSubmit} className="rounded-md bg-white p-5 shadow-soft sm:p-7">
      <div className={compact ? "grid gap-4" : "grid gap-4 md:grid-cols-2"}>
        <input className={inputClass} required placeholder="Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className={inputClass} placeholder="Company Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
        <input className={inputClass} required placeholder="Country *" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
        <input className={inputClass} required type="email" placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className={inputClass} required placeholder="Phone Number *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <select className={inputClass} required value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })}>
          {products.map((product) => <option key={product.slug}>{product.name}</option>)}
        </select>
        <input className={inputClass} placeholder="Quantity Required" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
        <textarea className={`${inputClass} min-h-32 md:col-span-2`} required placeholder="Message *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <button disabled={loading} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-leaf px-6 py-4 text-sm font-semibold text-white transition hover:bg-forest hover:text-gold disabled:cursor-wait disabled:opacity-70 sm:w-auto">
        <Send size={18} /> {loading ? "Sending..." : "Send Inquiry"}
      </button>
      {success ? <p className="mt-4 rounded-md bg-mist px-4 py-3 text-sm font-medium text-forest">Thank you for contacting us. Our team will get back to you shortly.</p> : null}
      {error ? <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p> : null}
    </form>
  );
}
