import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"
import { sendOrderConfirmation } from "@/lib/email"

const FILE = path.join(process.cwd(), "data", "orders.json")

async function readOrders() {
  try {
    const raw = await fs.readFile(FILE, "utf8")
    return JSON.parse(raw)
  } catch {
    return []
  }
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
    await fs.writeFile(FILE, JSON.stringify(orders, null, 2))

    // Send confirmation email (non-blocking — don't fail the order if email fails)
    sendOrderConfirmation(order).catch(() => {})

    return NextResponse.json({ success: true, orderId: order.id }, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Failed to place order." }, { status: 500 })
  }
}

export async function GET() {
  const orders = await readOrders()
  return NextResponse.json(orders)
}
