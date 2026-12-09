import Link from "next/link"
import { getProducts } from "@/lib/products"
import { redis, KEYS } from "@/lib/redis"
import { DeleteButton } from "./DeleteButton"
import { FeaturedToggle } from "./FeaturedToggle"

type Order = { subtotal: number; createdAt: string; status: string }

export default async function AdminDashboard() {
  const [products, orders] = await Promise.all([
    getProducts(),
    redis.get<Order[]>(KEYS.orders).then((d) => d ?? []),
  ])

  const inStock = products.filter((p) => p.inStock).length
  const todayStr = new Date().toISOString().slice(0, 10)
  const todayOrders = orders.filter((o) => o.createdAt?.slice(0, 10) === todayStr)
  const totalRevenue = orders.reduce((s, o) => s + (o.subtotal || 0), 0)
  const pendingOrders = orders.filter((o) => ["confirmed", "processing"].includes(o.status || "confirmed"))

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[36px] font-light text-[var(--ink)]">Dashboard</h1>
        <p className="text-[13px] text-[var(--muted)] mt-1">Welcome back. Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Total Orders", value: orders.length, sub: `${todayOrders.length} today`, href: "/admin/orders" },
          { label: "Revenue", value: `₹${totalRevenue.toLocaleString("en-IN")}`, sub: "lifetime", href: "/admin/analytics" },
          { label: "Pending Orders", value: pendingOrders.length, sub: "need attention", href: "/admin/orders" },
          { label: "Products", value: products.length, sub: `${inStock} in stock`, href: null },
        ].map(({ label, value, sub, href }) => (
          <div key={label} className="p-5 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
            <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)] mb-2">{label}</p>
            <p style={{ fontFamily: "var(--font-cormorant)" }} className="text-[36px] font-light text-[var(--ink)] leading-none">{value}</p>
            <p className="text-[11px] text-[var(--muted)] mt-1.5">
              {href ? <Link href={href} className="hover:text-[var(--gold)] transition-colors">{sub} →</Link> : sub}
            </p>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
        {[
          { href: "/admin/analytics", label: "View Analytics", icon: "📊" },
          { href: "/admin/orders", label: "Manage Orders", icon: "📦" },
          { href: "/admin/products/new", label: "Add New Product", icon: "+" },
        ].map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 p-4 rounded-xl border border-[var(--border)] hover:border-[var(--gold)] transition-colors group"
            style={{ background: "var(--bg)" }}
          >
            <span className="text-[20px]">{icon}</span>
            <span className="text-[13px] font-medium text-[var(--ink)] group-hover:text-[var(--gold)] transition-colors">{label}</span>
          </Link>
        ))}
      </div>

      {/* Products Table */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[22px] font-light text-[var(--ink)]">Products</h2>
          <p className="text-[11px] text-[var(--muted)] mt-0.5">Click ★ to toggle featured / hero banner visibility</p>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-[var(--ink)] text-[var(--bg)] text-[12px] font-medium tracking-[0.04em] uppercase px-5 py-2.5 rounded-full hover:opacity-70 transition-opacity"
        >
          + Add Product
        </Link>
      </div>

      {/* Mobile: card list */}
      <div className="md:hidden flex flex-col gap-3">
        {products.length === 0 && (
          <div className="text-center py-10 text-[var(--muted)] text-[13px]">
            No products yet. <Link href="/admin/products/new" className="text-[var(--gold)]">Add your first.</Link>
          </div>
        )}
        {products.map((p) => (
          <div key={p.id} className="rounded-xl border border-[var(--border)] p-4" style={{ background: "var(--bg)" }}>
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[var(--ink)] text-[14px] leading-tight">{p.name}</p>
                <p className="text-[11px] text-[var(--muted)] mt-0.5">{p.category} · ₹{p.price.toLocaleString("en-IN")}</p>
              </div>
              <span className={`flex-shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${p.inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                {p.inStock ? "In Stock" : "Out"}
              </span>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border)]">
              <FeaturedToggle id={p.id} featured={p.featured} />
              <div className="flex items-center gap-4">
                <Link
                  href={`/admin/products/${p.id}/edit`}
                  className="text-[13px] font-semibold px-4 py-1.5 rounded-full border border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-white transition-colors"
                >
                  Edit
                </Link>
                <DeleteButton id={p.id} name={p.name} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden md:block rounded-xl border border-[var(--border)] overflow-hidden" style={{ background: "var(--bg)" }}>
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {["Name", "Category", "Price", "Stock", "Featured / Hero", "Actions"].map((h) => (
                <th key={h} className="text-left px-5 py-3.5 text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--surface)] transition-colors">
                <td className="px-5 py-4">
                  <span className="font-medium text-[var(--ink)]">{p.name}</span>
                  <span className="block text-[11px] text-[var(--muted)] mt-0.5">{p.material}</span>
                </td>
                <td className="px-5 py-4 text-[var(--muted)]">{p.category}</td>
                <td className="px-5 py-4 text-[var(--ink)]">₹{p.price.toLocaleString("en-IN")}</td>
                <td className="px-5 py-4">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${p.inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                    {p.inStock ? "In Stock" : "Out"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <FeaturedToggle id={p.id} featured={p.featured} />
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/products/${p.id}/edit`} className="text-[var(--gold)] hover:opacity-70 transition-opacity text-[12px] font-medium">
                      Edit
                    </Link>
                    <DeleteButton id={p.id} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-[var(--muted)] text-[13px]">
                  No products yet. <Link href="/admin/products/new" className="text-[var(--gold)] hover:opacity-70">Add your first.</Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  )
}
