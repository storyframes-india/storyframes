import { NextRequest, NextResponse } from "next/server"
import { getProduct, updateProduct, deleteProduct } from "@/lib/products"

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) return NextResponse.json({ error: "Not found." }, { status: 404 })
  return NextResponse.json(product)
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    const body = await req.json()
    const updated = await updateProduct(id, {
      ...body,
      price: body.price !== undefined ? Number(body.price) : undefined,
      inStock: body.inStock !== undefined ? Boolean(body.inStock) : undefined,
      featured: body.featured !== undefined ? Boolean(body.featured) : undefined,
    })
    if (!updated) return NextResponse.json({ error: "Not found." }, { status: 404 })
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const ok = await deleteProduct(id)
  if (!ok) return NextResponse.json({ error: "Not found." }, { status: 404 })
  return NextResponse.json({ success: true })
}
