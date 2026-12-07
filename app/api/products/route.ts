import { NextRequest, NextResponse } from "next/server"
import { getProducts, createProduct } from "@/lib/products"
import { Category } from "@/types"

export async function GET() {
  const products = await getProducts()
  return NextResponse.json(products)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, material, price, category, description, imageUrls, bg, borderColor, inStock, featured } = body

    if (!name || !material || !price || !category || !description) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 })
    }
    if (!Array.isArray(imageUrls) || imageUrls.length < 2 || imageUrls.length > 5) {
      return NextResponse.json({ error: "Please upload 2–5 product photos." }, { status: 400 })
    }

    const validCategories: Category[] = ["Religious", "Room Aesthetics", "Gifting", "Motivation Quotes"]
    if (!validCategories.includes(category)) {
      return NextResponse.json({ error: "Invalid category." }, { status: 400 })
    }

    const product = await createProduct({
      name,
      material,
      price: Number(price),
      category,
      description,
      imageUrls,
      bg: bg || "#F4F0EA",
      borderColor: borderColor || "#C9A05A",
      inStock: Boolean(inStock),
      featured: Boolean(featured),
    })

    return NextResponse.json(product, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
}
