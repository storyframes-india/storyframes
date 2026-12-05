"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"

function ConfirmationContent() {
  const params = useSearchParams()
  const orderId = params.get("id") || "—"

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-20" style={{ background: "var(--bg)" }}>
      <div className="max-w-md w-full text-center">
        {/* Success icon */}
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
          style={{ background: "rgba(201,160,90,0.12)", border: "2px solid var(--gold)" }}
        >
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--gold)]">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>

        <p className="label mb-3">Order Confirmed</p>
        <h1
          style={{ fontFamily: "var(--font-cormorant)" }}
          className="text-[clamp(36px,5vw,56px)] font-light leading-[1.1] tracking-tight text-[var(--ink)] mb-4"
        >
          Thank you for your order!
        </h1>
        <p className="text-[15px] text-[var(--muted)] leading-[1.78] mb-8">
          Your frames are in expert hands. We&apos;ll carefully pack each piece and deliver within 1–2 days.
        </p>

        {/* Order ID */}
        <div
          className="p-5 rounded-xl border border-[var(--border)] mb-10 text-left"
          style={{ background: "var(--surface)" }}
        >
          <div className="flex justify-between items-center mb-3">
            <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">Order ID</span>
            <span className="text-[13px] font-medium text-[var(--ink)]">{orderId}</span>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">Status</span>
            <span className="text-[12px] font-medium text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full">Confirmed</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">Delivery</span>
            <span className="text-[13px] text-[var(--ink)]">1–2 days</span>
          </div>
        </div>

        {/* What happens next */}
        <div className="text-left mb-10">
          <p className="text-[12px] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">What happens next</p>
          <div className="flex flex-col gap-4">
            {[
              { step: "1", title: "Order Processing", desc: "We review and confirm your order within 24 hours." },
              { step: "2", title: "Crafting & Quality Check", desc: "Our artisans prepare your frame with care and inspect it." },
              { step: "3", title: "Shipped to You", desc: "Packed securely and dispatched with tracking details over email." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex gap-4 items-start">
                <div
                  className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[12px] font-medium"
                  style={{ background: "var(--gold)", color: "var(--bg)" }}
                >
                  {step}
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[var(--ink)]">{title}</p>
                  <p className="text-[12px] text-[var(--muted)] mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/collection"
            className="bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase px-7 py-4 rounded-full hover:opacity-70 transition-opacity"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="border border-[var(--border)] text-[var(--ink)] text-[13px] tracking-[0.04em] uppercase px-7 py-4 rounded-full hover:border-[var(--ink)] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" style={{ background: "var(--bg)" }} />}>
      <ConfirmationContent />
    </Suspense>
  )
}
