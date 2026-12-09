"use client"

import { useState, useMemo } from "react"
import type { Product } from "@/types"

type Event = { eventType: "view" | "click" | "add_to_cart" | "visitor" | "checkout"; productId: string; timestamp: string }
type Order = { id: string; items: { id: string; name: string; price: number; quantity: number }[]; subtotal: number; status: string; createdAt: string }

type RangeType = "today" | "yesterday" | "days"
const RANGES: { label: string; type: RangeType; days?: number }[] = [
  { label: "Today",        type: "today" },
  { label: "Yesterday",    type: "yesterday" },
  { label: "Last 7 days",  type: "days", days: 7 },
  { label: "Last 30 days", type: "days", days: 30 },
  { label: "Last 365 days",type: "days", days: 365 },
  { label: "All time",     type: "days", days: 0 },
]

function getDateRange(range: typeof RANGES[0]): { from: Date; to: Date } {
  const now = new Date()
  if (range.type === "today") {
    const from = new Date(now); from.setHours(0, 0, 0, 0)
    return { from, to: now }
  }
  if (range.type === "yesterday") {
    const from = new Date(now); from.setDate(from.getDate() - 1); from.setHours(0, 0, 0, 0)
    const to = new Date(now); to.setHours(0, 0, 0, 0); to.setTime(to.getTime() - 1)
    return { from, to }
  }
  const days = range.days!
  const from = days === 0 ? new Date(0) : new Date(now.getTime() - days * 86400000)
  return { from, to: now }
}

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  confirmed:  { bg: "#e8f5e9", color: "#2e7d32" },
  processing: { bg: "#fff3e0", color: "#e65100" },
  shipped:    { bg: "#e3f2fd", color: "#1565c0" },
  delivered:  { bg: "#f3e5f5", color: "#6a1b9a" },
  cancelled:  { bg: "#ffebee", color: "#b71c1c" },
}

export default function AnalyticsClient({
  products,
  orders,
  events,
}: {
  products: Product[]
  orders: Order[]
  events: Event[]
}) {
  const [rangeIdx, setRangeIdx] = useState(0)
  const range = RANGES[rangeIdx]
  const { from, to } = useMemo(() => getDateRange(range), [rangeIdx])

  const filteredEvents = useMemo(
    () => events.filter((e) => { const d = new Date(e.timestamp); return d >= from && d <= to }),
    [events, rangeIdx]
  )
  const filteredOrders = useMemo(
    () => orders.filter((o) => { const d = new Date(o.createdAt); return d >= from && d <= to }),
    [orders, rangeIdx]
  )

  // KPIs
  const totalOrders = filteredOrders.length
  const totalRevenue = filteredOrders.reduce((s, o) => s + (o.subtotal || 0), 0)
  const totalViews = filteredEvents.filter((e) => e.eventType === "view" || e.eventType === "click").length
  const totalCartAdds = filteredEvents.filter((e) => e.eventType === "add_to_cart").length
  const totalCheckouts = filteredEvents.filter((e) => e.eventType === "checkout").length
  const avgOrderValue = totalOrders ? Math.round(totalRevenue / totalOrders) : 0
  const uniqueVisitors = new Set(
    filteredEvents.filter((e) => e.eventType === "visitor").map((e) => e.productId)
  ).size

  // Per-product stats
  const productStats = useMemo(() => {
    const map: Record<string, { clicks: number; cartAdds: number; orders: number; revenue: number }> = {}
    products.forEach((p) => { map[p.id] = { clicks: 0, cartAdds: 0, orders: 0, revenue: 0 } })

    filteredEvents.forEach((e) => {
      if (!map[e.productId]) map[e.productId] = { clicks: 0, cartAdds: 0, orders: 0, revenue: 0 }
      if (e.eventType === "view" || e.eventType === "click") map[e.productId].clicks++
      if (e.eventType === "add_to_cart") map[e.productId].cartAdds++
    })

    filteredOrders.forEach((o) => {
      o.items?.forEach((item) => {
        if (!map[item.id]) map[item.id] = { clicks: 0, cartAdds: 0, orders: 0, revenue: 0 }
        map[item.id].orders += item.quantity || 1
        map[item.id].revenue += (item.price || 0) * (item.quantity || 1)
      })
    })

    return products.map((p) => ({
      ...p,
      ...map[p.id],
      convRate: map[p.id]?.clicks > 0
        ? ((map[p.id].orders / map[p.id].clicks) * 100).toFixed(1)
        : "—",
    })).sort((a, b) => b.revenue - a.revenue)
  }, [products, filteredEvents, filteredOrders])

  // Revenue chart — hourly for today/yesterday, daily/weekly for longer ranges
  const chartData = useMemo(() => {
    const slots: { label: string; dateStr: string; revenue: number; orders: number }[] = []

    if (range.type === "today" || range.type === "yesterday") {
      const baseDate = range.type === "yesterday"
        ? new Date(new Date().setDate(new Date().getDate() - 1))
        : new Date()
      const nowHour = range.type === "today" ? new Date().getHours() : 23
      for (let h = 0; h <= nowHour; h++) {
        const slotStart = new Date(baseDate); slotStart.setHours(h, 0, 0, 0)
        const slotEnd   = new Date(baseDate); slotEnd.setHours(h, 59, 59, 999)
        const hourOrders = filteredOrders.filter((o) => {
          const d = new Date(o.createdAt); return d >= slotStart && d <= slotEnd
        })
        slots.push({
          label: `${h}:00`,
          dateStr: `${baseDate.toISOString().slice(0, 10)}-h${h}`,
          revenue: hourOrders.reduce((s, o) => s + (o.subtotal || 0), 0),
          orders: hourOrders.length,
        })
      }
      return slots
    }

    const days = range.days === 0 ? 30 : range.days!
    const groupByWeek = days > 60

    if (groupByWeek) {
      const weeks = Math.ceil(days / 7)
      for (let i = weeks - 1; i >= 0; i--) {
        const end = new Date(); end.setDate(end.getDate() - i * 7)
        const start = new Date(end); start.setDate(start.getDate() - 6)
        const label = end.toLocaleDateString("en-IN", { day: "numeric", month: "short" })
        const weekOrders = filteredOrders.filter((o) => { const d = new Date(o.createdAt); return d >= start && d <= end })
        slots.push({ label, dateStr: end.toISOString().slice(0, 10), revenue: weekOrders.reduce((s, o) => s + (o.subtotal || 0), 0), orders: weekOrders.length })
      }
    } else {
      for (let i = days - 1; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i)
        const dateStr = d.toISOString().slice(0, 10)
        const dayOrders = filteredOrders.filter((o) => o.createdAt?.slice(0, 10) === dateStr)
        slots.push({
          label: i === 0 ? "Today" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
          dateStr,
          revenue: dayOrders.reduce((s, o) => s + (o.subtotal || 0), 0),
          orders: dayOrders.length,
        })
      }
    }
    return slots
  }, [filteredOrders, rangeIdx])

  const maxRevenue = Math.max(...chartData.map((d) => d.revenue), 1)
  const todayStr = new Date().toISOString().slice(0, 10)

  return (
    <div className="flex flex-col gap-8">
      {/* Date Range Filter */}
      <div className="flex gap-2 flex-wrap">
        {RANGES.map((r, i) => (
          <button
            key={r.label}
            onClick={() => setRangeIdx(i)}
            className="px-4 py-2 rounded-full text-[12px] font-medium uppercase tracking-[0.07em] transition-all"
            style={{
              background: rangeIdx === i ? "var(--ink)" : "var(--bg)",
              color: rangeIdx === i ? "var(--bg)" : "var(--muted)",
              border: "1px solid var(--border)",
            }}
          >
            {r.label}
          </button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {[
          { label: "Unique Visitors", value: uniqueVisitors },
          { label: "Product Views", value: totalViews },
          { label: "Cart Adds", value: totalCartAdds },
          { label: "Reached Checkout", value: totalCheckouts },
          { label: "Total Orders", value: totalOrders },
          { label: "Revenue", value: `₹${totalRevenue.toLocaleString("en-IN")}` },
          { label: "Avg Order", value: `₹${avgOrderValue.toLocaleString("en-IN")}` },
        ].map(({ label, value }) => (
          <div key={label} className="p-5 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
            <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)] mb-2">{label}</p>
            <p style={{ fontFamily: "var(--font-cormorant)" }} className="text-[28px] font-light text-[var(--ink)] leading-none">{value}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="p-6 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
        <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)] mb-6">
          Revenue — {range.label}
        </h2>
        <div className="flex items-end gap-1 h-36 overflow-hidden">
          {chartData.map((d) => {
            const pct = (d.revenue / maxRevenue) * 100
            const isToday = d.dateStr === todayStr
            return (
              <div key={d.dateStr} className="flex-1 flex flex-col items-center gap-1 group relative min-w-0">
                {/* Tooltip */}
                <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 whitespace-nowrap">
                  <div className="text-[10px] px-2 py-1 rounded" style={{ background: "var(--ink)", color: "var(--bg)" }}>
                    {d.label}: ₹{d.revenue.toLocaleString("en-IN")} ({d.orders} orders)
                  </div>
                </div>
                <div
                  className="w-full rounded-t-sm transition-all"
                  style={{
                    height: `${Math.max(pct, d.revenue > 0 ? 6 : 1)}%`,
                    background: isToday ? "var(--gold)" : "var(--ink)",
                    opacity: isToday ? 1 : 0.4,
                    minHeight: 2,
                  }}
                />
                {chartData.length <= 30 && (
                  <span className="text-[8px] text-[var(--muted)] truncate w-full text-center leading-tight">
                    {d.label.split(" ")[0]}
                  </span>
                )}
              </div>
            )
          })}
        </div>
        {chartData.length > 30 && (
          <p className="text-[11px] text-[var(--muted)] mt-2 text-center">Hover bars for details · Weekly buckets</p>
        )}
      </div>

      {/* Product Table — ALL products */}
      <div className="rounded-xl border border-[var(--border)] overflow-x-auto" style={{ background: "var(--bg)" }}>
        <div className="px-6 py-5 border-b border-[var(--border)]">
          <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)]">
            Product Performance
          </h2>
          <p className="text-[12px] text-[var(--muted)] mt-0.5">Every product · {range.label.toLowerCase()}</p>
        </div>
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {["Product", "Category", "Price", "Clicks", "Cart Adds", "Orders", "Revenue", "Conv. Rate"].map((h) => (
                <th key={h} className="text-left px-5 py-3.5 text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {productStats.map((p) => {
              const sc = !p.inStock ? { bg: "#ffebee", color: "#b71c1c" } : { bg: "#e8f5e9", color: "#2e7d32" }
              return (
                <tr key={p.id} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--surface)] transition-colors">
                  <td className="px-5 py-4">
                    <span className="font-medium text-[var(--ink)]">{p.name}</span>
                    <span className="block text-[11px] text-[var(--muted)] mt-0.5">{p.material}</span>
                    {!p.inStock && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full mt-1 inline-block" style={sc}>Out of stock</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-[var(--muted)]">{p.category}</td>
                  <td className="px-5 py-4 text-[var(--ink)]">₹{p.price.toLocaleString("en-IN")}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--ink)] font-medium">{p.clicks}</span>
                      {p.clicks > 0 && (
                        <div className="h-1.5 rounded-full flex-1 max-w-[40px]" style={{ background: "var(--surface)" }}>
                          <div className="h-1.5 rounded-full" style={{ width: `${Math.min((p.clicks / Math.max(...productStats.map(x => x.clicks), 1)) * 100, 100)}%`, background: "var(--ink)", opacity: 0.5 }} />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--ink)] font-medium">{p.cartAdds}</span>
                      {p.cartAdds > 0 && (
                        <div className="h-1.5 rounded-full flex-1 max-w-[40px]" style={{ background: "var(--surface)" }}>
                          <div className="h-1.5 rounded-full" style={{ width: `${Math.min((p.cartAdds / Math.max(...productStats.map(x => x.cartAdds), 1)) * 100, 100)}%`, background: "#C9A05A" }} />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-[var(--ink)] font-medium">{p.orders}</td>
                  <td className="px-5 py-4 font-semibold text-[var(--ink)]">
                    {p.revenue > 0 ? `₹${p.revenue.toLocaleString("en-IN")}` : "—"}
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-[12px] font-medium" style={{ color: p.convRate !== "—" ? "#388e3c" : "var(--muted)" }}>
                      {p.convRate}{p.convRate !== "—" ? "%" : ""}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Orders by Status */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
          <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)] mb-5">Orders by Status</h2>
          {totalOrders === 0 ? (
            <p className="text-[13px] text-[var(--muted)]">No orders in this period.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {["confirmed", "processing", "shipped", "delivered", "cancelled"].map((s) => {
                const count = filteredOrders.filter((o) => o.status === s).length
                const pct = totalOrders ? Math.round((count / totalOrders) * 100) : 0
                const c = STATUS_COLORS[s]
                return (
                  <div key={s}>
                    <div className="flex justify-between text-[12px] mb-1">
                      <span className="capitalize text-[var(--ink)]">{s}</span>
                      <span className="text-[var(--muted)]">{count} ({pct}%)</span>
                    </div>
                    <div className="h-2 rounded-full" style={{ background: "var(--surface)" }}>
                      <div className="h-2 rounded-full" style={{ width: `${pct}%`, background: c.color }} />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Funnel */}
        <div className="p-6 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
          <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)] mb-5">Conversion Funnel</h2>
          {[
            { label: "Product Views", value: totalViews, color: "#2C2825" },
            { label: "Add to Cart", value: totalCartAdds, color: "#C9A05A" },
            { label: "Orders Placed", value: totalOrders, color: "#388e3c" },
          ].map(({ label, value, color }, i, arr) => {
            const pct = arr[0].value > 0 ? Math.round((value / arr[0].value) * 100) : 0
            return (
              <div key={label} className="flex items-center gap-4 mb-3">
                <div className="w-28 text-right">
                  <span className="text-[12px] text-[var(--muted)]">{label}</span>
                </div>
                <div className="flex-1 h-7 rounded-lg relative overflow-hidden" style={{ background: "var(--surface)" }}>
                  <div
                    className="h-full rounded-lg transition-all"
                    style={{ width: `${Math.max(pct, value > 0 ? 4 : 0)}%`, background: color, opacity: 0.8 }}
                  />
                </div>
                <div className="w-16 text-[13px] font-semibold text-[var(--ink)]">{value}</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
