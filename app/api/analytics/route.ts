import { NextRequest, NextResponse } from "next/server"
import { redis, KEYS } from "@/lib/redis"

async function readEvents() {
  return (await redis.get<object[]>(KEYS.analytics)) ?? []
}

export async function POST(req: NextRequest) {
  try {
    const { eventType, productId } = await req.json()
    if (!eventType || !productId) {
      return NextResponse.json({ error: "Missing eventType or productId" }, { status: 400 })
    }
    const valid = ["click", "add_to_cart", "view", "visitor", "checkout"]
    if (!valid.includes(eventType)) {
      return NextResponse.json({ error: "Invalid eventType" }, { status: 400 })
    }
    const events = await readEvents()
    events.push({ eventType, productId, timestamp: new Date().toISOString() })
    await redis.set(KEYS.analytics, events)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Failed to record event" }, { status: 500 })
  }
}

export async function GET() {
  const events = await readEvents()
  return NextResponse.json(events)
}
