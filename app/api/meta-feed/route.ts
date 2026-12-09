import { NextResponse } from "next/server"
import { getProducts } from "@/lib/products"

export async function GET() {
  const products = await getProducts()

  const headers = [
    "id",
    "title",
    "description",
    "availability",
    "condition",
    "price",
    "link",
    "image_link",
    "brand",
    "google_product_category",
  ]

  const rows = products.map((p) => {
    const isChristian = ["jesus","christ","church","cross","bible","christmas","christian"].some(
      (k) => `${p.name} ${p.description}`.toLowerCase().includes(k)
    )
    const discountPct = isChristian ? 25 : 20
    const mrp = Math.round((p.price / (1 - discountPct / 100)) / 100) * 100

    const cell = (v: string) => `"${v.replace(/"/g, '""')}"`

    return [
      cell(p.id),
      cell(p.name),
      cell(p.description),
      cell(p.inStock ? "in stock" : "out of stock"),
      cell("new"),
      cell(`${p.price}.00 INR`),
      cell(`https://www.storyframes.in/collection/${p.id}`),
      cell(p.imageUrls[0] ?? ""),
      cell("StoryFrames"),
      cell("Home & Garden > Decor > Picture Frames"),
    ].join(",")
  })

  const csv = [headers.join(","), ...rows].join("\n")

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
