import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { redis, KEYS } from "@/lib/redis"
import { sendOrderConfirmation } from "@/lib/email"

export async function POST(req: NextRequest) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderData } = await req.json()

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex")

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 })
    }

    const order = {
      id: `ORD-${Date.now()}`,
      ...orderData,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    }

    if (orderData?.type === "custom") {
      const customOrders = (await redis.get<object[]>("sf:custom_orders")) ?? []
      customOrders.push(order)
      await redis.set("sf:custom_orders", customOrders)
    } else {
      const orders = (await redis.get<object[]>(KEYS.orders)) ?? []
      orders.push(order)
      await redis.set(KEYS.orders, orders)
    }

    await sendOrderConfirmation(order).catch(() => {})

    return NextResponse.json({ success: true, orderId: order.id }, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Payment verification failed" }, { status: 500 })
  }
}
