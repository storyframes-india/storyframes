"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Product, Category } from "@/types"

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

const CATEGORIES: { id: Category; label: string; subtitle: string; icon: React.ReactNode }[] = [
  {
    id: "Religious",
    label: "Religious",
    subtitle: "Sacred frames for devotional spaces",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L16 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 10L24 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="4" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 18C10 18 12 22 16 22C20 22 22 18 22 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "Room Aesthetics",
    label: "Room Aesthetics",
    subtitle: "Curated frames for every corner",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="6" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 24L4 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M28 24L28 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="9" y="11" width="6" height="7" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="17" y="11" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="17" y="17" width="6" height="2" rx="0.5" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    id: "Luxury",
    label: "Luxury",
    subtitle: "Premium frames for elevated spaces",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L18.5 10H26L20 14.5L22.5 21L16 16.5L9.5 21L12 14.5L6 10H13.5L16 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "Travel",
    label: "Travel",
    subtitle: "Wanderlust art for adventurous souls",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M5 16H27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 5C16 5 20 10 20 16C20 22 16 27 16 27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 5C16 5 12 10 12 16C12 22 16 27 16 27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "Quotes",
    label: "Quotes",
    subtitle: "Words that inspire every day",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 12C8 12 8 9 11 9C14 9 14 12 14 12V16C14 16 14 20 10 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 12C18 12 18 9 21 9C24 9 24 12 24 12V16C24 16 24 20 20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 25H23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
]

function CollectionContent() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [activeCategory] = useState<Category | "All">("All")
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => { setProducts(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory)

  const toggleWishlist = (id: string) =>
    setWishlist((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const CATEGORY_SLUGS: Record<Category, string> = {
    Religious: "religious",
    "Room Aesthetics": "room-aesthetics",
    Luxury: "luxury",
    Travel: "travel",
    Quotes: "quotes",
  }

  const handleCategoryClick = (id: Category) => {
    router.push(`/category/${CATEGORY_SLUGS[id]}`)
  }

  return (
    <>
      {/* Header */}
      <section className="px-6 md:px-12 pt-16 pb-12 border-b border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="label mb-4">Our Collection</p>
          <h1
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(42px,5vw,72px)] font-light leading-[1.08] tracking-tight text-[var(--ink)]"
          >
            Every frame,{" "}
            <em className="italic text-[var(--gold)]">a story</em>
          </h1>
        </div>
      </section>

      {/* Category Cards */}
      <section className="px-6 md:px-12 py-10 border-b border-[var(--border)]" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)] font-medium mb-6">
            Browse by Category
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className="group relative text-left p-5 rounded-2xl border transition-all duration-300"
                  style={{
                    background: isActive ? "var(--ink)" : "var(--surface)",
                    borderColor: isActive ? "var(--ink)" : "var(--border)",
                    transform: isActive ? "translateY(-2px)" : undefined,
                    boxShadow: isActive ? "0 8px 24px rgba(44,40,37,0.15)" : undefined,
                  }}
                >
                  <div
                    className="mb-3 transition-colors duration-300"
                    style={{ color: isActive ? "var(--gold)" : "var(--ink)" }}
                  >
                    {cat.icon}
                  </div>
                  <p
                    className="font-medium leading-tight mb-1 transition-colors duration-300"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "17px",
                      color: isActive ? "var(--bg)" : "var(--ink)",
                    }}
                  >
                    {cat.label}
                  </p>
                  <p
                    className="text-[10px] leading-relaxed transition-colors duration-300"
                    style={{ color: isActive ? "rgba(250,249,246,0.6)" : "var(--muted)" }}
                  >
                    {cat.subtitle}
                  </p>

                  {!loading && (
                    <span
                      className="absolute top-3 right-3 text-[10px] font-medium px-1.5 py-0.5 rounded-full transition-colors duration-300"
                      style={{
                        background: isActive ? "rgba(201,160,90,0.25)" : "var(--border)",
                        color: isActive ? "var(--gold)" : "var(--muted)",
                      }}
                    >
                      {products.filter((p) => p.category === cat.id).length}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-12 py-16" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto">
          {activeCategory !== "All" && !loading && (
            <div className="mb-8 flex items-baseline gap-3">
              <h2
                style={{ fontFamily: "var(--font-cormorant)" }}
                className="text-[28px] font-light text-[var(--ink)]"
              >
                {activeCategory}
              </h2>
              <span className="text-[13px] text-[var(--muted)]">{filtered.length} frames</span>
            </div>
          )}

          {activeCategory === "All" && !loading && products.length > 0 && (
            <div className="mb-8 flex items-baseline gap-3">
              <h2
                style={{ fontFamily: "var(--font-cormorant)" }}
                className="text-[28px] font-light text-[var(--ink)]"
              >
                All Frames
              </h2>
              <span className="text-[13px] text-[var(--muted)]">{products.length} frames</span>
            </div>
          )}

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
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wishlisted={wishlist.has(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                />
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="text-center py-24">
              <p className="text-[var(--muted)] text-[14px]">No frames found in this category yet.</p>
              <button
                onClick={() => router.push("/collection")}
                className="mt-4 text-[12px] text-[var(--gold)] hover:underline"
              >
                View all frames →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* View Frames CTA */}
      <section className="px-6 md:px-12 pb-16" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto">
          <div
            className="rounded-2xl px-8 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-5"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--muted)] font-medium mb-1">All in one place</p>
              <p
                style={{ fontFamily: "var(--font-cormorant)" }}
                className="text-[22px] font-light text-[var(--ink)]"
              >
                Browse every frame we make
              </p>
            </div>
            <Link
              href="/frames"
              className="inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.05em] uppercase px-7 py-3.5 rounded-full hover:opacity-70 transition-opacity flex-shrink-0"
            >
              View Frames
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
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
      {/* Frame image */}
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
              <span className="text-[11px] uppercase tracking-[0.09em] text-[var(--bg)] font-medium">
                Out of Stock
              </span>
            </div>
          )}

          {/* Left badges: category + discount stacked */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
            <span
              className="text-[9px] uppercase tracking-[0.1em] font-medium px-2 py-0.5 rounded-full"
              style={{ background: "rgba(250,249,246,0.90)", color: "var(--ink)", backdropFilter: "blur(4px)" }}
            >
              {product.category}
            </span>
            <span
              className="text-[9px] font-bold px-1.5 py-0.5 rounded"
              style={{ background: "#388e3c", color: "#fff" }}
            >
              {discountPct}% OFF
            </span>
          </div>

          {/* Wishlist — top-right, alone */}
          <button
            onClick={(e) => { e.stopPropagation(); e.preventDefault(); onToggleWishlist() }}
            className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all"
            style={{ background: "rgba(250,249,246,0.90)", border: "1px solid var(--border)", backdropFilter: "blur(4px)" }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill={wishlisted ? "#C9A05A" : "none"} stroke={wishlisted ? "#C9A05A" : "currentColor"} strokeWidth="1.5" className="text-[var(--muted)]" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
          </button>

          {/* View Product overlay */}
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

      {/* Product Info */}
      <Link href={`/collection/${product.id}`}>
        <p className="text-[14px] font-medium text-[var(--ink)] group-hover:text-[var(--gold)] transition-colors leading-tight">
          {product.name}
        </p>
        <p className="text-[12px] text-[var(--muted)] mt-0.5">{product.material}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-1">
          <span
            className="text-[10px] font-semibold text-white px-1.5 py-0.5 rounded flex items-center gap-0.5"
            style={{ background: "#388e3c" }}
          >
            {rating} ★
          </span>
        </div>

        {/* Price with MRP */}
        <div className="flex items-baseline gap-1.5 mt-1 flex-wrap">
          <p className="text-[13px] text-[var(--ink)] font-semibold">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
          <p className="text-[11px] text-[var(--muted)] line-through">
            ₹{mrp.toLocaleString("en-IN")}
          </p>
          <p className="text-[10px] font-medium" style={{ color: "#388e3c" }}>
            {discountPct}% off
          </p>
        </div>
      </Link>
    </div>
  )
}

export default function CollectionPage() {
  return <CollectionContent />
}
