"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Product, Category } from "@/types"
import { use } from "react"

const SLUG_TO_CATEGORY: Record<string, Category> = {
  religious: "Religious",
  "room-aesthetics": "Room Aesthetics",
  luxury: "Luxury",
  travel: "Travel",
  quotes: "Quotes",
}

const CATEGORY_META: Record<Category, { title: string; subtitle: string; description: string; bg: string }> = {
  Religious: {
    title: "Religious",
    subtitle: "Sacred frames for devotional spaces",
    description: "Bring divine blessings and spiritual energy into your home with our curated collection of sacred art frames.",
    bg: "#F5EDE0",
  },
  "Room Aesthetics": {
    title: "Room Aesthetics",
    subtitle: "Curated frames for every corner",
    description: "Transform any room into a space that tells your story. Art that speaks to your style.",
    bg: "#F0EDE8",
  },
  Luxury: {
    title: "Luxury",
    subtitle: "Premium frames for elevated spaces",
    description: "Bold. Refined. Unforgettable. Art that commands attention and defines taste.",
    bg: "#1A1A1A",
  },
  Travel: {
    title: "Travel",
    subtitle: "Wanderlust art for adventurous souls",
    description: "Every frame is a journey. Bring the world into your space and keep the adventure alive.",
    bg: "#0A1A2A",
  },
  Quotes: {
    title: "Quotes",
    subtitle: "Words that inspire every day",
    description: "Motivational art that speaks your values and fuels your drive — every single day.",
    bg: "#1A1A2A",
  },
}

function getProductRating(productId: string): { rating: number; count: number } {
  const OVERRIDES: Record<string, number> = {
    "1796657599703": 3.8,
    "1796657473102": 3.4,
  }
  let seed = 0
  for (let i = 0; i < productId.length; i++) {
    seed = ((seed << 5) - seed + productId.charCodeAt(i)) | 0
  }
  if (productId in OVERRIDES) {
    return { rating: OVERRIDES[productId], count: Math.abs(seed) % 50 + 18 }
  }
  const rating = 4.0 + (Math.abs(seed) % 9) / 11.25
  return { rating: Math.round(rating * 10) / 10, count: Math.abs(seed) % 80 + 24 }
}

function isChristianProduct(product: Product): boolean {
  const keywords = ["jesus", "christ", "church", "cross", "bible", "christmas", "christian"]
  const text = `${product.name} ${product.description}`.toLowerCase()
  return keywords.some((k) => text.includes(k))
}

function ProductCard({
  product,
  wishlisted,
  onToggleWishlist,
}: {
  product: Product
  wishlisted: boolean
  onToggleWishlist: () => void
}) {
  const { rating } = getProductRating(product.id)
  const discountPct = isChristianProduct(product) ? 25 : 20
  const mrp = Math.round((product.price / (1 - discountPct / 100)) / 100) * 100

  return (
    <div className="group relative">
      <Link href={`/collection/${product.id}`}>
        <div
          className="relative overflow-hidden rounded-xl aspect-[3/4] mb-3 transition-transform duration-500 group-hover:scale-[1.02]"
          style={{ background: product.bg, border: `8px solid ${product.borderColor}` }}
        >
          <Image
            src={product.imageUrls[0] ?? ""}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-[var(--ink)]/30 flex items-end justify-center pb-4">
              <span className="text-[11px] uppercase tracking-[0.09em] text-[var(--bg)] font-medium">Out of Stock</span>
            </div>
          )}

          <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
            <span
              className="text-[9px] font-bold px-1.5 py-0.5 rounded"
              style={{ background: "#388e3c", color: "#fff" }}
            >
              {discountPct}% OFF
            </span>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); e.preventDefault(); onToggleWishlist() }}
            className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all"
            style={{ background: "rgba(250,249,246,0.90)", border: "1px solid var(--border)", backdropFilter: "blur(4px)" }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill={wishlisted ? "#C9A05A" : "none"} stroke={wishlisted ? "#C9A05A" : "currentColor"} strokeWidth="1.5" className="text-[var(--muted)]" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
          </button>

          <div className="absolute bottom-3 left-3 right-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <span
              className="w-full block text-center text-[11px] uppercase tracking-[0.09em] font-medium py-2.5 rounded-full"
              style={{ background: "rgba(250,249,246,0.92)", color: "var(--ink)", backdropFilter: "blur(4px)" }}
            >
              View Product →
            </span>
          </div>
        </div>
      </Link>

      <Link href={`/collection/${product.id}`}>
        <p className="text-[14px] font-medium text-[var(--ink)] group-hover:text-[var(--gold)] transition-colors leading-tight">
          {product.name}
        </p>
        <p className="text-[12px] text-[var(--muted)] mt-0.5">{product.material}</p>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="text-[10px] font-semibold text-white px-1.5 py-0.5 rounded flex items-center gap-0.5" style={{ background: "#388e3c" }}>
            {rating} ★
          </span>
        </div>
        <div className="flex items-baseline gap-1.5 mt-1 flex-wrap">
          <p className="text-[13px] text-[var(--ink)] font-semibold">₹{product.price.toLocaleString("en-IN")}</p>
          <p className="text-[11px] text-[var(--muted)] line-through">₹{mrp.toLocaleString("en-IN")}</p>
          <p className="text-[10px] font-medium" style={{ color: "#388e3c" }}>{discountPct}% off</p>
        </div>
      </Link>
    </div>
  )
}

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const router = useRouter()
  const category = SLUG_TO_CATEGORY[slug]
  const meta = category ? CATEGORY_META[category] : null

  const [products, setProducts] = useState<Product[]>([])
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data: Product[]) => {
        setProducts(category ? data.filter((p) => p.category === category) : [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [category])

  if (!category || !meta) {
    return (
      <div className="px-6 md:px-12 py-24 text-center">
        <p className="text-[var(--muted)]">Category not found.</p>
        <Link href="/collection" className="mt-4 inline-block text-[var(--gold)] hover:underline text-[13px]">
          ← Back to Collection
        </Link>
      </div>
    )
  }

  const toggleWishlist = (id: string) =>
    setWishlist((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const OTHER_CATEGORIES = (Object.keys(SLUG_TO_CATEGORY) as string[]).filter((s) => s !== slug)

  return (
    <>
      {/* Hero */}
      <section
        className="px-6 md:px-12 pt-24 pb-16 relative overflow-hidden"
        style={{ background: meta.bg }}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <Link
            href="/collection"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] mb-6 transition-opacity hover:opacity-70"
            style={{ color: category === "Luxury" || category === "Travel" || category === "Quotes" ? "rgba(250,249,246,0.6)" : "var(--muted)" }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
            All Collections
          </Link>
          <p
            className="text-[11px] uppercase tracking-[0.1em] font-medium mb-3"
            style={{ color: category === "Luxury" || category === "Travel" || category === "Quotes" ? "rgba(201,160,90,0.8)" : "var(--gold)" }}
          >
            {meta.subtitle}
          </p>
          <h1
            style={{
              fontFamily: "var(--font-cormorant)",
              color: category === "Luxury" || category === "Travel" || category === "Quotes" ? "var(--bg)" : "var(--ink)",
            }}
            className="text-[clamp(48px,6vw,80px)] font-light leading-[1.05] tracking-tight mb-4"
          >
            {meta.title}
          </h1>
          <p
            className="text-[14px] max-w-md leading-relaxed"
            style={{ color: category === "Luxury" || category === "Travel" || category === "Quotes" ? "rgba(250,249,246,0.65)" : "var(--muted)" }}
          >
            {meta.description}
          </p>
          {!loading && (
            <p
              className="mt-4 text-[12px]"
              style={{ color: category === "Luxury" || category === "Travel" || category === "Quotes" ? "rgba(250,249,246,0.45)" : "var(--muted)" }}
            >
              {products.length} frames
            </p>
          )}
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-6 md:px-12 py-16" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="rounded-xl bg-[var(--surface)] aspect-[3/4] mb-3" />
                  <div className="h-3 bg-[var(--surface)] rounded w-3/4 mb-2" />
                  <div className="h-3 bg-[var(--surface)] rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-[var(--muted)] text-[14px]">No frames yet in this collection.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wishlisted={wishlist.has(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Other Collections */}
      <section className="px-6 md:px-12 pb-16" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto border-t border-[var(--border)] pt-12">
          <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)] font-medium mb-6">
            Explore More Collections
          </p>
          <div className="flex flex-wrap gap-3">
            {OTHER_CATEGORIES.map((s) => {
              const cat = SLUG_TO_CATEGORY[s]
              return (
                <Link
                  key={s}
                  href={`/category/${s}`}
                  className="text-[12px] font-medium px-5 py-2 rounded-full border border-[var(--border)] text-[var(--muted)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
                >
                  {cat}
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
