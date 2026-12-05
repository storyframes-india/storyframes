import { promises as fs } from "fs"
import path from "path"
import { getProducts } from "@/lib/products"
import AnalyticsClient from "./AnalyticsClient"

async function readOrders() {
  try { return JSON.parse(await fs.readFile(path.join(process.cwd(), "data", "orders.json"), "utf8")) } catch { return [] }
}
async function readEvents() {
  try { return JSON.parse(await fs.readFile(path.join(process.cwd(), "data", "analytics.json"), "utf8")) } catch { return [] }
}

export default async function AnalyticsPage() {
  const [products, orders, events] = await Promise.all([getProducts(), readOrders(), readEvents()])

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[36px] font-light text-[var(--ink)]">Analytics</h1>
        <p className="text-[13px] text-[var(--muted)] mt-1">Store performance — clicks, cart adds, and orders per product</p>
      </div>
      <AnalyticsClient products={products} orders={orders} events={events} />
    </main>
  )
}
