import { getProducts } from "@/lib/products"
import { redis, KEYS } from "@/lib/redis"
import AnalyticsClient from "./AnalyticsClient"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyArr = any[]

export default async function AnalyticsPage() {
  const [products, orders, events] = await Promise.all([
    getProducts(),
    redis.get<AnyArr>(KEYS.orders).then((d) => d ?? []),
    redis.get<AnyArr>(KEYS.analytics).then((d) => d ?? []),
  ])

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
