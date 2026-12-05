import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

const FILE = path.join(process.cwd(), "data", "analytics.json")

async function readEvents() {
  try { return JSON.parse(await fs.readFile(FILE, "utf8")) } catch { return [] }
}

export async function POST(req: NextRequest) {
  try {
    const { eventType, productId } = await req.json()
    if (!eventType || !productId) {
      return NextResponse.json({ error: "Missing eventType or productId" }, { status: 400 })
    }
    const valid = ["click", "add_to_cart"]
    if (!valid.includes(eventType)) {
      return NextResponse.json({ error: "Invalid eventType" }, { status: 400 })
    }
    const events = await readEvents()
    events.push({ eventType, productId, timestamp: new Date().toISOString() })
    await fs.writeFile(FILE, JSON.stringify(events, null, 2))
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Failed to record event" }, { status: 500 })
  }
}

export async function GET() {
  const events = await readEvents()
  return NextResponse.json(events)
}
