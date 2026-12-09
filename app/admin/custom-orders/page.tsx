"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

type CustomOrder = {
  id: string
  name: string
  phone: string
  address: string
  imageUrl: string
  frameStyle: string
  frameW?: number
  frameH?: number
  imagePosition?: { x: number; y: number }
  quote: string
  status: string
  createdAt: string
}

type ModalData = {
  type: "original" | "framed"
  order: CustomOrder
}

const STATUS: Record<string, { label: string; color: string; bg: string }> = {
  pending:   { label: "Pending",   color: "#D97706", bg: "rgba(217,119,6,0.1)" },
  confirmed: { label: "Confirmed", color: "#2563EB", bg: "rgba(37,99,235,0.1)" },
  shipped:   { label: "Shipped",   color: "#16A34A", bg: "rgba(22,163,74,0.1)" },
  cancelled: { label: "Cancelled", color: "#DC2626", bg: "rgba(220,38,38,0.1)" },
}

function FramedModalPreview({ order }: { order: CustomOrder }) {
  const fw = order.frameW ?? 12
  const fh = order.frameH ?? 18
  const pos = order.imagePosition ?? { x: 50, y: 50 }
  const maxH = 420
  let mw = fw * 24, mh = fh * 24
  if (mh > maxH) { const sc = maxH / mh; mw = Math.round(mw * sc); mh = maxH }
  return (
    <div style={{ width: mw, height: mh, background: "#1C1C1C", padding: 16, flexShrink: 0,
      boxShadow: "0 24px 64px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.08)" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
        <Image
          src={order.imageUrl}
          alt="Framed preview"
          fill
          className="object-cover"
          style={{ objectPosition: `${pos.x}% ${pos.y}%` }}
          sizes="400px"
        />
      </div>
    </div>
  )
}

export default function CustomOrdersPage() {
  const [orders, setOrders] = useState<CustomOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<ModalData | null>(null)
  const [updating, setUpdating] = useState<Record<string, boolean>>({})

  useEffect(() => {
    fetch("/api/custom-orders")
      .then(r => r.json())
      .then((data: CustomOrder[]) => {
        setOrders([...data].reverse())
        setLoading(false)
      })
  }, [])

  const updateStatus = async (id: string, status: string) => {
    setUpdating(u => ({ ...u, [id]: true }))
    await fetch("/api/custom-orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    })
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    setUpdating(u => ({ ...u, [id]: false }))
  }

  const downloadOriginal = (imageUrl: string, orderId: string) => {
    const a = document.createElement("a")
    a.href = `/api/download?url=${encodeURIComponent(imageUrl)}&name=original-${orderId}.jpg`
    a.click()
  }

  const downloadFramed = async (order: CustomOrder) => {
    const fw = order.frameW ?? 12
    const fh = order.frameH ?? 18
    const pos = order.imagePosition ?? { x: 50, y: 50 }

    // Canvas is sized to the frame's aspect ratio at ~100px per inch, max 1800px
    const MAX = 1800
    let cw = fw * 100, ch = fh * 100
    if (Math.max(cw, ch) > MAX) {
      const scale = MAX / Math.max(cw, ch)
      cw = Math.round(cw * scale)
      ch = Math.round(ch * scale)
    }

    const canvas = document.createElement("canvas")
    canvas.width = cw
    canvas.height = ch
    const ctx = canvas.getContext("2d")!

    const img = new window.Image()
    img.crossOrigin = "anonymous"
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve()
      img.onerror = reject
      img.src = order.imageUrl + (order.imageUrl.includes("?") ? "&" : "?") + "t=" + Date.now()
    })

    // Crop photo to frame aspect ratio at customer's chosen position, no border
    const imgAspect = img.naturalWidth / img.naturalHeight
    const frameAspect = cw / ch
    let sx: number, sy: number, sw: number, sh: number

    if (imgAspect > frameAspect) {
      sh = img.naturalHeight; sw = sh * frameAspect
      sx = (img.naturalWidth - sw) * (pos.x / 100); sy = 0
    } else {
      sw = img.naturalWidth; sh = sw / frameAspect
      sx = 0; sy = (img.naturalHeight - sh) * (pos.y / 100)
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch)

    canvas.toBlob(blob => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `photo-${order.id}.jpg`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }, "image/jpeg", 0.95)
  }

  return (
    <>
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[32px] font-light text-[var(--ink)]">
            Custom Orders
          </h1>
          <p className="text-[13px] text-[var(--muted)] mt-1">Customer-submitted frame requests</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 rounded-full border-2 border-[var(--gold)] border-t-transparent animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] p-16 text-center" style={{ background: "var(--bg)" }}>
            <p className="text-[var(--muted)] text-[14px]">No custom orders yet.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map(o => {
              const fw = o.frameW ?? 12
              const fh = o.frameH ?? 18
              const pos = o.imagePosition ?? { x: 50, y: 50 }
              const maxThumb = 80
              const frameThumbW = fw >= fh ? maxThumb : Math.round(maxThumb * fw / fh)
              const frameThumbH = fh >= fw ? maxThumb : Math.round(maxThumb * fh / fw)
              const st = STATUS[o.status] ?? STATUS.pending
              const busy = updating[o.id]

              return (
                <div key={o.id} className="rounded-2xl border border-[var(--border)] p-5 flex gap-5 flex-wrap" style={{ background: "var(--bg)" }}>

                  {/* ── Two photos ── */}
                  <div className="flex gap-3 flex-shrink-0">
                    {/* Original */}
                    <div className="flex flex-col items-center gap-1.5">
                      <button
                        onClick={() => setModal({ type: "original", order: o })}
                        className="relative w-20 h-24 rounded-lg overflow-hidden border border-[var(--border)] hover:opacity-90 transition-opacity"
                      >
                        <Image src={o.imageUrl} alt="Original" fill className="object-cover" sizes="80px" />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/20 transition-colors">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="opacity-0 hover:opacity-100 transition-opacity drop-shadow-md">
                            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                          </svg>
                        </div>
                      </button>
                      <span className="text-[9px] uppercase tracking-[0.07em] text-[var(--muted)]">Original</span>
                      <button
                        onClick={() => downloadOriginal(o.imageUrl, o.id)}
                        className="text-[9px] font-medium px-2 py-0.5 rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
                      >
                        ↓ Download
                      </button>
                    </div>

                    {/* Framed preview */}
                    <div className="flex flex-col items-center gap-1.5">
                      <button
                        onClick={() => setModal({ type: "framed", order: o })}
                        className="hover:opacity-90 transition-opacity"
                        style={{
                          width: frameThumbW,
                          height: frameThumbH,
                          background: "#1C1C1C",
                          padding: 5,
                          boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                          flexShrink: 0,
                        }}
                      >
                        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
                          <Image
                            src={o.imageUrl}
                            alt="Framed preview"
                            fill
                            className="object-cover"
                            style={{ objectPosition: `${pos.x}% ${pos.y}%` }}
                            sizes="80px"
                          />
                        </div>
                      </button>
                      <span className="text-[9px] uppercase tracking-[0.07em] text-[var(--muted)]">In Frame</span>
                      <button
                        onClick={() => downloadFramed(o)}
                        className="text-[9px] font-medium px-2 py-0.5 rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
                      >
                        ↓ Download
                      </button>
                    </div>
                  </div>

                  {/* ── Order details + status ── */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <p className="font-medium text-[var(--ink)] text-[15px]">{o.name}</p>
                        <p className="text-[12px] text-[var(--muted)] mt-0.5">{o.phone}</p>
                      </div>
                      <span
                        className="text-[10px] uppercase tracking-[0.07em] px-3 py-1 rounded-full font-medium"
                        style={{ color: st.color, background: st.bg }}
                      >
                        {st.label}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-3 text-[12px] text-[var(--muted)]">
                      <span>Frame: <span className="text-[var(--ink)]">{o.frameStyle}</span></span>
                      {o.quote && (
                        <span>Message: <span className="text-[var(--ink)] italic">&ldquo;{o.quote}&rdquo;</span></span>
                      )}
                    </div>

                    {o.address && o.address !== "-" && (
                      <p className="mt-1.5 text-[12px] text-[var(--muted)] leading-relaxed">{o.address}</p>
                    )}

                    <p className="mt-1.5 text-[11px] text-[var(--muted)]">
                      {new Date(o.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric",
                        hour: "2-digit", minute: "2-digit",
                      })}
                    </p>

                    {/* ── Delivery action buttons ── */}
                    {o.status !== "cancelled" && o.status !== "shipped" && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {o.status === "pending" && (
                          <button
                            disabled={busy}
                            onClick={() => updateStatus(o.id, "confirmed")}
                            className="px-3 py-1.5 rounded-xl text-[11px] font-semibold tracking-[0.03em] transition-all"
                            style={{ background: "rgba(37,99,235,0.1)", color: "#2563EB", opacity: busy ? 0.5 : 1 }}
                          >
                            {busy ? "…" : "✓ Confirm Order"}
                          </button>
                        )}
                        {o.status === "confirmed" && (
                          <button
                            disabled={busy}
                            onClick={() => updateStatus(o.id, "shipped")}
                            className="px-3 py-1.5 rounded-xl text-[11px] font-semibold tracking-[0.03em] transition-all"
                            style={{ background: "rgba(22,163,74,0.1)", color: "#16A34A", opacity: busy ? 0.5 : 1 }}
                          >
                            {busy ? "…" : "↑ Mark as Shipped"}
                          </button>
                        )}
                        <button
                          disabled={busy}
                          onClick={() => updateStatus(o.id, "cancelled")}
                          className="px-3 py-1.5 rounded-xl text-[11px] font-semibold tracking-[0.03em] transition-all"
                          style={{ background: "rgba(220,38,38,0.08)", color: "#DC2626", opacity: busy ? 0.5 : 1 }}
                        >
                          {busy ? "…" : "✕ Cancel"}
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              )
            })}
          </div>
        )}
      </main>

      {/* ── Lightbox modal ── */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ background: "rgba(0,0,0,0.75)" }}
          onClick={() => setModal(null)}
        >
          <div
            className="relative max-w-lg w-full flex flex-col items-center gap-4"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              className="absolute -top-10 right-0 text-white/70 hover:text-white text-sm"
            >
              ✕ Close
            </button>

            {modal.type === "original" ? (
              <>
                <div className="relative w-full rounded-xl overflow-hidden" style={{ maxHeight: "70vh" }}>
                  <Image
                    src={modal.order.imageUrl}
                    alt="Original photo"
                    width={600}
                    height={800}
                    className="w-full h-auto object-contain rounded-xl"
                    style={{ maxHeight: "70vh" }}
                  />
                </div>
                <button
                  onClick={() => downloadOriginal(modal.order.imageUrl, modal.order.id)}
                  className="px-5 py-2 rounded-xl text-[13px] font-medium"
                  style={{ background: "var(--ink)", color: "var(--bg)" }}
                >
                  ↓ Download Original
                </button>
              </>
            ) : (
              <>
                <FramedModalPreview order={modal.order} />
                <button
                  onClick={() => downloadFramed(modal.order)}
                  className="px-5 py-2 rounded-xl text-[13px] font-medium"
                  style={{ background: "var(--ink)", color: "var(--bg)" }}
                >
                  ↓ Download Framed Preview
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
