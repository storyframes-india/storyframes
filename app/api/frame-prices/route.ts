import { NextRequest, NextResponse } from "next/server"
import { redis } from "@/lib/redis"

const KEY = "sf:frame_prices"

// Default prices (used if Redis has nothing yet)
const DEFAULTS: Record<string, number> = {
  "12x18": 1599,
  "10x12": 1099,
  "10x15": 1199,
  "12x15": 1399,
  "10x8":  899,
  "12x8":  999,
  "6x8":   799,
  "6x4":   699,
}

export async function GET() {
  const stored = (await redis.get<Record<string, number>>(KEY)) ?? {}
  return NextResponse.json({ ...DEFAULTS, ...stored })
}

export async function PUT(req: NextRequest) {
  try {
    const { id, price } = await req.json()
    if (!id || typeof price !== "number" || price < 0) {
      return NextResponse.json({ error: "Invalid" }, { status: 400 })
    }
    const stored = (await redis.get<Record<string, number>>(KEY)) ?? {}
    stored[id] = Math.round(price)
    await redis.set(KEY, stored)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}
