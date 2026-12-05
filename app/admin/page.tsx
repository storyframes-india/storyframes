import Link from "next/link"
import { promises as fs } from "fs"
import path from "path"
import { getProducts } from "@/lib/products"
import { DeleteButton } from "./DeleteButton"
import { FeaturedToggle } from "./FeaturedToggle"

async function readOrders() {
  try { return JSON.parse(await fs.readFile(path.join(process.cwd(), "data", "orders.json"), "utf8")) } catch { return [] }
}

export default async function AdminDashboard() {
  const [products, orders] = await Promise.all([getProducts(), readOrders()])
  const inStock = products.filter((p) => p.inStock).length
  const featured = products.filter((p) => p.featured).length

  const todayStr = new Date().toISOString().slice(0, 10)
  const todayOrders = orders.filter((o: { createdAt: string }) => o.createdAt?.slice(0, 10) === todayStr)
  const totalRevenue = orders.reduce((s: number, o: { subtotal: number }) => s + (o.subtotal || 0), 0)
  const pendingOrders = orders.filter((o: { status: string }) => ["confirmed", "processing"].includes(o.status || "confirmed"))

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

      <div className="rounded-xl border border-[var(--border)] overflow-hidden" style={{ background: "var(--bg)" }}>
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
