import { NextRequest, NextResponse } from "next/server"
import { redis, KEYS } from "@/lib/redis"
import { sendOrderConfirmation } from "@/lib/email"

async function readOrders() {
  return (await redis.get<object[]>(KEYS.orders)) ?? []
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, address, city, state, pincode, items, subtotal } = body

    if (!name || !email || !phone || !address || !city || !pincode || !items?.length) {
      return NextResponse.json({ error: "Name, email, phone, address, city and pincode are required." }, { status: 400 })
    }

    const orders = await readOrders()
    const order = {
      id: `ORD-${Date.now()}`,
      name, email, phone,
      address, city, state, pincode,
      items,
      subtotal,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    }
    orders.push(order)
    await redis.set(KEYS.orders, orders)

    await sendOrderConfirmation(order).catch(() => {})

    return NextResponse.json({ success: true, orderId: order.id }, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Failed to place order." }, { status: 500 })
  }
}

export async function GET() {
  const orders = await readOrders()
  return NextResponse.json(orders)
}
