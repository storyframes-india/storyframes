import { NextRequest, NextResponse } from "next/server"
import { redis } from "@/lib/redis"

const CUSTOM_ORDERS_KEY = "sf:custom_orders"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, address, imageUrl, frameStyle, frameW, frameH, imagePosition, quote } = body

    if (!name || !phone || !address || !imageUrl || !frameStyle) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const orders = (await redis.get<object[]>(CUSTOM_ORDERS_KEY)) ?? []
    const order = {
      id: Date.now().toString(),
      name,
      phone,
      address,
      imageUrl,
      frameStyle,
      frameW: frameW ?? 12,
      frameH: frameH ?? 18,
      imagePosition: imagePosition ?? { x: 50, y: 50 },
      quote: quote || "",
      status: "pending",
      createdAt: new Date().toISOString(),
    }
    orders.push(order)
    await redis.set(CUSTOM_ORDERS_KEY, orders)

    return NextResponse.json({ success: true, orderId: order.id })
  } catch {
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 })
  }
}

export async function GET() {
  const orders = (await redis.get<object[]>(CUSTOM_ORDERS_KEY)) ?? []
  return NextResponse.json(orders)
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, status } = await req.json()
    if (!id || !status) return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    const orders = (await redis.get<{ id: string; status: string }[]>(CUSTOM_ORDERS_KEY)) ?? []
    const idx = orders.findIndex(o => o.id === id)
    if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 })
    orders[idx] = { ...orders[idx], status }
    await redis.set(CUSTOM_ORDERS_KEY, orders)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}
