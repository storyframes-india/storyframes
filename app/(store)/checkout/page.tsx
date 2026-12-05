"use client"

import { useState, FormEvent } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/context/CartContext"

const SHIPPING = 0 // free shipping

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    address: "", city: "", state: "", pincode: "",
    paymentMethod: "cod",
  })

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return
    setError("")
    setLoading(true)
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({
            id: i.id, name: i.name, material: i.material,
            price: i.price, quantity: i.quantity, imageUrl: i.imageUrl,
          })),
          subtotal: total,
        }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || "Failed to place order."); return }
      clearCart()
      router.push(`/order-confirmation?id=${data.orderId}`)
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-5 px-6" style={{ background: "var(--bg)" }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--muted)]">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <div className="text-center">
          <p style={{ fontFamily: "var(--font-cormorant)" }} className="text-[28px] font-light text-[var(--ink)] mb-2">Your cart is empty</p>
          <p className="text-[14px] text-[var(--muted)]">Add some frames before checking out.</p>
        </div>
        <Link href="/collection" className="bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase px-7 py-3.5 rounded-full hover:opacity-70 transition-opacity">
          Shop Frames
        </Link>
      </div>
    )
  }

  const grandTotal = total + SHIPPING

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      {/* Header */}
      <div className="border-b border-[var(--border)] px-6 md:px-12 py-5" style={{ background: "var(--bg)" }}>
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <Link href="/collection" className="text-[12px] text-[var(--muted)] hover:text-[var(--ink)] transition-colors uppercase tracking-[0.07em]">
            ← Back
          </Link>
          <span className="text-[var(--border)]">|</span>
          <p style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)]">Checkout</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 grid lg:grid-cols-[1fr_380px] gap-12 items-start">
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">

          {/* Contact */}
          <div className="p-7 rounded-2xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
            <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[22px] font-light text-[var(--ink)] mb-6">Contact Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Full Name *" value={form.name} onChange={(v) => set("name", v)} placeholder="Priya Sharma" required />
              <Field label="Email *" type="email" value={form.email} onChange={(v) => set("email", v)} placeholder="priya@example.com" required />
              <Field label="Phone *" type="tel" value={form.phone} onChange={(v) => set("phone", v)} placeholder="+91 98765 43210" required />
            </div>
          </div>

          {/* Shipping */}
          <div className="p-7 rounded-2xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
            <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[22px] font-light text-[var(--ink)] mb-6">Shipping Address</h2>
            <div className="flex flex-col gap-4">
              <Field label="Street Address *" value={form.address} onChange={(v) => set("address", v)} placeholder="12, MG Road, Apartment 4B" required />
              <div className="grid md:grid-cols-3 gap-4">
                <Field label="City *" value={form.city} onChange={(v) => set("city", v)} placeholder="Coimbatore" required />
                <Field label="State" value={form.state} onChange={(v) => set("state", v)} placeholder="Tamil Nadu" />
                <Field label="Pincode *" value={form.pincode} onChange={(v) => set("pincode", v)} placeholder="641001" required />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="p-7 rounded-2xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
            <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[22px] font-light text-[var(--ink)] mb-6">Payment Method</h2>
            <div className="flex flex-col gap-3">
              {[
                { value: "cod", label: "Cash on Delivery", desc: "Pay when your frames arrive." },
                { value: "upi", label: "UPI / QR", desc: "Pay via PhonePe, GPay, or any UPI app." },
                { value: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay accepted." },
              ].map(({ value, label, desc }) => (
                <label
                  key={value}
                  className="flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all"
                  style={{
                    borderColor: form.paymentMethod === value ? "var(--gold)" : "var(--border)",
                    background: form.paymentMethod === value ? "rgba(201,160,90,0.06)" : "transparent",
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={value}
                    checked={form.paymentMethod === value}
                    onChange={() => set("paymentMethod", value)}
                    className="mt-0.5 accent-[#C9A05A]"
                  />
                  <div>
                    <p className="text-[14px] font-medium text-[var(--ink)]">{label}</p>
                    <p className="text-[12px] text-[var(--muted)] mt-0.5">{desc}</p>
                  </div>
                </label>
              ))}
            </div>

            {form.paymentMethod === "upi" && (
              <div className="mt-5 p-4 rounded-xl border border-[var(--border)] text-center" style={{ background: "var(--surface)" }}>
                <p className="text-[13px] text-[var(--muted)] mb-3">Scan to pay after placing order</p>
                <div className="w-28 h-28 mx-auto rounded-lg bg-[var(--border)] flex items-center justify-center">
                  <span className="text-[11px] text-[var(--muted)]">QR Code</span>
                </div>
                <p className="text-[12px] text-[var(--muted)] mt-2">UPI ID: storyframes@upi</p>
              </div>
            )}

            {form.paymentMethod === "card" && (
              <div className="mt-5 p-5 rounded-xl border border-[var(--border)]" style={{ background: "var(--surface)" }}>
                <div className="flex flex-col gap-4">
                  <Field label="Card Number" value="" onChange={() => {}} placeholder="1234 5678 9012 3456" />
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Expiry" value="" onChange={() => {}} placeholder="MM / YY" />
                    <Field label="CVV" value="" onChange={() => {}} placeholder="123" />
                  </div>
                  <Field label="Name on Card" value="" onChange={() => {}} placeholder="Priya Sharma" />
                </div>
              </div>
            )}
          </div>

          {error && <p className="text-red-500 text-[13px]">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--ink)] text-[var(--bg)] text-[14px] font-medium tracking-[0.04em] uppercase py-5 rounded-full hover:opacity-70 transition-opacity disabled:opacity-50"
          >
            {loading ? "Placing Order…" : `Place Order · ₹${grandTotal.toLocaleString("en-IN")}`}
          </button>
        </form>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-24">
          <div className="p-6 rounded-2xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
            <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)] mb-5">
              Order Summary
            </h2>

            <div className="flex flex-col gap-4 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div
                    className="w-16 h-20 rounded-lg overflow-hidden relative flex-shrink-0"
                    style={{ background: item.bg, border: `4px solid ${item.borderColor}` }}
                  >
                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="64px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-medium text-[var(--ink)] leading-tight">{item.name}</p>
                    <p className="text-[11px] text-[var(--muted)] mt-0.5">{item.material}</p>
                    <p className="text-[12px] text-[var(--muted)] mt-1">Qty: {item.quantity}</p>
                    <p className="text-[13px] font-medium text-[var(--ink)] mt-1">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--border)] pt-5 flex flex-col gap-3">
              <div className="flex justify-between text-[13px]">
                <span className="text-[var(--muted)]">Subtotal</span>
                <span className="text-[var(--ink)]">₹{total.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-[var(--muted)]">Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-[15px] font-semibold border-t border-[var(--border)] pt-3 mt-1">
                <span className="text-[var(--ink)]">Total</span>
                <span className="text-[var(--ink)]">₹{grandTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="mt-5 p-3 rounded-lg flex items-center gap-2.5" style={{ background: "var(--surface)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--gold)] flex-shrink-0">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <p className="text-[11px] text-[var(--muted)]">Secure checkout · Free shipping · Delivered in 1–2 days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({
  label, value, onChange, placeholder, type = "text", required = false
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  required?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
      />
    </div>
  )
}
