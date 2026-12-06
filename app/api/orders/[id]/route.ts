import { NextRequest, NextResponse } from "next/server"
import { redis, KEYS } from "@/lib/redis"

async function readOrders() {
  return (await redis.get<{ id: string; status: string }[]>(KEYS.orders)) ?? []
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    const { status } = await req.json()
    const valid = ["confirmed", "processing", "shipped", "delivered", "cancelled"]
    if (!valid.includes(status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 })
    }
    const orders = await readOrders()
    const idx = orders.findIndex((o) => o.id === id)
    if (idx === -1) return NextResponse.json({ error: "Not found." }, { status: 404 })
    orders[idx].status = status
    await redis.set(KEYS.orders, orders)
    return NextResponse.json(orders[idx])
  } catch {
    return NextResponse.json({ error: "Failed to update order." }, { status: 500 })
  }
}
