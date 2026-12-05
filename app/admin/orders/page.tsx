"use client"

import { useState, useEffect } from "react"

type OrderItem = { id: string; name: string; material: string; price: number; quantity: number }
type Order = {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  items: OrderItem[]
  subtotal: number
  status: string
  createdAt: string
}

// Status is one of: confirmed | shipped | cancelled
// Flow: confirmed → shipped (and cancel is always possible unless already delivered/cancelled)

function StatusFlow({ order, onUpdate }: { order: Order; updating: boolean; onUpdate: (id: string, status: string) => void }) {
  const isConfirmed = order.status !== "cancelled"
  const isShipped = order.status === "shipped"
  const isCancelled = order.status === "cancelled"

  return (
    <div className="flex items-center gap-4 flex-wrap">
      {/* Step 1 — Confirmed (always checked unless cancelled) */}
      <label className="flex items-center gap-2 cursor-default select-none">
        <span
          className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0"
          style={{
            background: isConfirmed ? "#388e3c" : "var(--surface)",
            border: isConfirmed ? "2px solid #388e3c" : "2px solid var(--border)",
          }}
        >
          {isConfirmed && (
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <polyline points="1.5 6 4.5 9 10.5 3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </span>
        <span className="text-[12px] font-medium" style={{ color: isConfirmed ? "#388e3c" : "var(--muted)" }}>
          Confirmed
        </span>
      </label>

      <svg width="16" height="2" viewBox="0 0 16 2" fill="none"><line x1="0" y1="1" x2="16" y2="1" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 2"/></svg>

      {/* Step 2 — Shipped (clickable checkbox) */}
      <label
        className={`flex items-center gap-2 select-none ${!isCancelled ? "cursor-pointer" : "cursor-default opacity-40"}`}
        onClick={() => { if (!isCancelled && !isShipped) onUpdate(order.id, "shipped") }}
      >
        <span
          className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-all"
          style={{
            background: isShipped ? "#1565c0" : "var(--surface)",
            border: isShipped ? "2px solid #1565c0" : "2px solid var(--border)",
          }}
        >
          {isShipped && (
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <polyline points="1.5 6 4.5 9 10.5 3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </span>
        <span className="text-[12px] font-medium" style={{ color: isShipped ? "#1565c0" : "var(--muted)" }}>
          Shipped
        </span>
      </label>

      {/* Cancel button — only when not already cancelled */}
      {!isCancelled ? (
        <button
          onClick={() => onUpdate(order.id, "cancelled")}
          className="ml-auto px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all hover:opacity-80"
          style={{ background: "#ffebee", color: "#b71c1c", border: "1px solid #ef9a9a" }}
        >
          Cancel Order
        </button>
      ) : (
        <span className="ml-auto px-3 py-1.5 rounded-full text-[11px] font-semibold" style={{ background: "#ffebee", color: "#b71c1c" }}>
          Cancelled
        </span>
      )}
    </div>
  )
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [updating, setUpdating] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState("all")

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => { setOrders(data.reverse()); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const updateStatus = async (orderId: string, status: string) => {
    setUpdating(orderId)
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })
      if (res.ok) {
        setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status } : o))
      }
    } finally {
      setUpdating(null)
    }
  }

  const FILTER_TABS = [
    { key: "all", label: "All" },
    { key: "confirmed", label: "Confirmed" },
    { key: "shipped", label: "Shipped" },
    { key: "cancelled", label: "Cancelled" },
  ]

  const filtered = filterStatus === "all" ? orders : orders.filter((o) => o.status === filterStatus)

  const statusBadge = (status: string) => {
    const map: Record<string, { bg: string; color: string }> = {
      confirmed: { bg: "#e8f5e9", color: "#2e7d32" },
      shipped:   { bg: "#e3f2fd", color: "#1565c0" },
      cancelled: { bg: "#ffebee", color: "#b71c1c" },
    }
    return map[status] || map.confirmed
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[36px] font-light text-[var(--ink)]">Orders</h1>
        <p className="text-[13px] text-[var(--muted)] mt-1">{orders.length} total orders</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Confirmed", count: orders.filter((o) => o.status === "confirmed").length, color: "#388e3c" },
          { label: "Shipped", count: orders.filter((o) => o.status === "shipped").length, color: "#1565c0" },
          { label: "Cancelled", count: orders.filter((o) => o.status === "cancelled").length, color: "#b71c1c" },
        ].map(({ label, count, color }) => (
          <div key={label} className="p-4 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
            <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">{label}</p>
            <p style={{ fontFamily: "var(--font-cormorant)", color }} className="text-[32px] font-light leading-none mt-1">{count}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {FILTER_TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilterStatus(key)}
            className="px-4 py-1.5 rounded-full text-[12px] uppercase tracking-[0.07em] font-medium transition-all"
            style={{
              background: filterStatus === key ? "var(--ink)" : "var(--bg)",
              color: filterStatus === key ? "var(--bg)" : "var(--muted)",
              border: "1px solid var(--border)",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 rounded-xl bg-[var(--bg)] animate-pulse border border-[var(--border)]" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24 text-[var(--muted)] text-[14px]">No orders found.</div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((order) => {
            const sc = statusBadge(order.status)
            const isExpanded = expanded === order.id
            return (
              <div
                key={order.id}
                className="rounded-xl border border-[var(--border)] overflow-hidden"
                style={{ background: "var(--bg)", opacity: updating === order.id ? 0.7 : 1, transition: "opacity 0.15s" }}
              >
                {/* Row header */}
                <div
                  className="flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-[var(--surface)] transition-colors"
                  onClick={() => setExpanded(isExpanded ? null : order.id)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-[var(--ink)]">{order.id}</p>
                    <p className="text-[11px] text-[var(--muted)] mt-0.5">
                      {new Date(order.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <div className="hidden md:block flex-1 min-w-0">
                    <p className="text-[13px] text-[var(--ink)] truncate">{order.name}</p>
                    <p className="text-[11px] text-[var(--muted)] truncate">{order.email}</p>
                  </div>
                  <div className="hidden md:block w-20 text-center text-[13px] text-[var(--muted)]">
                    {order.items?.length || 0} item{(order.items?.length || 0) !== 1 ? "s" : ""}
                  </div>
                  <div className="w-24 text-right">
                    <p className="text-[14px] font-semibold text-[var(--ink)]">₹{order.subtotal?.toLocaleString("en-IN")}</p>
                  </div>
                  <div className="w-24">
                    <span className="text-[11px] font-semibold capitalize px-2.5 py-1 rounded-full" style={sc}>
                      {order.status}
                    </span>
                  </div>
                  <svg
                    width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    className="text-[var(--muted)] flex-shrink-0 transition-transform"
                    style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)" }}
                  >
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </div>

                {/* Expanded panel */}
                {isExpanded && (
                  <div className="border-t border-[var(--border)] px-5 py-5 flex flex-col gap-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Customer */}
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)] mb-3">Customer</p>
                        <p className="text-[13px] font-medium text-[var(--ink)]">{order.name}</p>
                        <p className="text-[12px] text-[var(--muted)] mt-1">{order.email}</p>
                        <p className="text-[12px] text-[var(--muted)]">{order.phone}</p>
                        <p className="text-[12px] text-[var(--muted)] mt-2">
                          {order.address}, {order.city}{order.state ? ", " + order.state : ""} – {order.pincode}
                        </p>
                      </div>

                      {/* Items */}
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)] mb-3">Items Ordered</p>
                        <div className="flex flex-col gap-2">
                          {order.items?.map((item, i) => (
                            <div key={i} className="flex justify-between text-[12px]">
                              <span className="text-[var(--ink)]">{item.name} <span className="text-[var(--muted)]">× {item.quantity || 1}</span></span>
                              <span className="font-medium text-[var(--ink)]">₹{((item.price || 0) * (item.quantity || 1)).toLocaleString("en-IN")}</span>
                            </div>
                          ))}
                          <div className="flex justify-between text-[13px] font-semibold border-t border-[var(--border)] pt-2 mt-1">
                            <span>Total</span>
                            <span>₹{order.subtotal?.toLocaleString("en-IN")}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Status flow */}
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)] mb-3">Order Status</p>
                      <StatusFlow order={order} updating={updating === order.id} onUpdate={updateStatus} />
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </main>
  )
}
