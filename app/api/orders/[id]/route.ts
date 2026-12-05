import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

const FILE = path.join(process.cwd(), "data", "orders.json")

async function readOrders() {
  try { return JSON.parse(await fs.readFile(FILE, "utf8")) } catch { return [] }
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
    const idx = orders.findIndex((o: { id: string }) => o.id === id)
    if (idx === -1) return NextResponse.json({ error: "Not found." }, { status: 404 })
    orders[idx].status = status
    await fs.writeFile(FILE, JSON.stringify(orders, null, 2))
    return NextResponse.json(orders[idx])
  } catch {
    return NextResponse.json({ error: "Failed to update order." }, { status: 500 })
  }
}
