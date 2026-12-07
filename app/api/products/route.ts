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
    const { name, material, price, category, description, imageUrl, bg, borderColor, inStock, featured } = body

    if (!name || !material || !price || !category || !description || !imageUrl) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 })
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
      imageUrl,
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
