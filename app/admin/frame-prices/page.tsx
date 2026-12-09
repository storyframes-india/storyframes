"use client"

import { useState, useEffect } from "react"

const SIZES = [
  { id: "12x18", label: "12×18 in", cm: "30×45 cm", tag: "Popular" },
  { id: "10x12", label: "10×12 in", cm: "25×30 cm", tag: "" },
  { id: "10x15", label: "10×15 in", cm: "25×38 cm", tag: "" },
  { id: "12x15", label: "12×15 in", cm: "30×38 cm", tag: "" },
  { id: "10x8",  label: "10×8 in",  cm: "25×20 cm", tag: "" },
  { id: "12x8",  label: "12×8 in",  cm: "30×20 cm", tag: "" },
  { id: "6x8",   label: "6×8 in",   cm: "15×20 cm", tag: "" },
  { id: "6x4",   label: "6×4 in",   cm: "15×10 cm", tag: "Small" },
]

export default function FramePricesPage() {
  const [prices, setPrices] = useState<Record<string, number>>({})
  const [editing, setEditing] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState<Record<string, boolean>>({})
  const [saved, setSaved] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/frame-prices")
      .then(r => r.json())
      .then(data => {
        setPrices(data)
        const e: Record<string, string> = {}
        SIZES.forEach(s => { e[s.id] = String(data[s.id] ?? "") })
        setEditing(e)
        setLoading(false)
      })
  }, [])

  const handleSave = async (id: string) => {
    const price = parseInt(editing[id], 10)
    if (isNaN(price) || price < 0) return
    setSaving(s => ({ ...s, [id]: true }))
    try {
      await fetch("/api/frame-prices", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, price }),
      })
      setPrices(p => ({ ...p, [id]: price }))
      setSaved(s => ({ ...s, [id]: true }))
      setTimeout(() => setSaved(s => ({ ...s, [id]: false })), 2000)
    } finally {
      setSaving(s => ({ ...s, [id]: false }))
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[32px] font-light text-[var(--ink)]">
          Frame Prices
        </h1>
        <p className="text-[13px] text-[var(--muted)] mt-1">
          Set the price for each custom frame size. Changes go live immediately.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 rounded-full border-2 border-[var(--gold)] border-t-transparent animate-spin" />
        </div>
      ) : (
        <div className="rounded-2xl border border-[var(--border)] overflow-hidden" style={{ background: "var(--bg)" }}>
          {SIZES.map((s, i) => (
            <div
              key={s.id}
              className={`flex items-center gap-4 px-6 py-4 ${i < SIZES.length - 1 ? "border-b border-[var(--border)]" : ""}`}
            >
              {/* Size info */}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[15px] font-semibold text-[var(--ink)]">{s.label}</span>
                  {s.tag && (
                    <span className="text-[9px] uppercase tracking-[0.07em] px-2 py-0.5 rounded-full font-medium"
                      style={{ background: s.tag === "Popular" ? "var(--gold)" : "var(--surface)", color: s.tag === "Popular" ? "var(--bg)" : "var(--muted)", border: s.tag === "Popular" ? "none" : "1px solid var(--border)" }}>
                      {s.tag}
                    </span>
                  )}
                </div>
                <p className="text-[12px] text-[var(--muted)] mt-0.5">{s.cm}</p>
              </div>

              {/* Price input */}
              <div className="flex items-center gap-2">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-[var(--muted)]">₹</span>
                  <input
                    type="number"
                    min="0"
                    value={editing[s.id] ?? ""}
                    onChange={e => setEditing(p => ({ ...p, [s.id]: e.target.value }))}
                    onKeyDown={e => e.key === "Enter" && handleSave(s.id)}
                    className="w-28 pl-7 pr-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] text-[14px] font-medium focus:outline-none focus:border-[var(--gold)] transition-colors text-right"
                  />
                </div>
                <button
                  onClick={() => handleSave(s.id)}
                  disabled={saving[s.id] || String(prices[s.id]) === editing[s.id]}
                  className="px-4 py-2 rounded-xl text-[12px] font-medium tracking-[0.03em] transition-all"
                  style={{
                    background: saved[s.id] ? "#22c55e" : "var(--ink)",
                    color: "var(--bg)",
                    opacity: (saving[s.id] || String(prices[s.id]) === editing[s.id]) ? 0.4 : 1,
                    minWidth: 64,
                  }}
                >
                  {saving[s.id] ? "…" : saved[s.id] ? "Saved ✓" : "Save"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-[11px] text-[var(--muted)] mt-4 text-center">
        Press Enter or click Save to update. The store reflects the new price instantly.
      </p>
    </main>
  )
}
