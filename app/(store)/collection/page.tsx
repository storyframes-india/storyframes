"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Product, Category } from "@/types"

const CATEGORIES: {
  id: Category | "All"
  label: string
  subtitle: string
  icon: React.ReactNode
}[] = [
  {
    id: "Religious",
    label: "Religious",
    subtitle: "Sacred frames for devotional spaces",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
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
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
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
    id: "Gifting",
    label: "Gifting",
    subtitle: "Perfect frames for every occasion",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="13" width="22" height="15" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M5 17H27" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 13L16 28" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 13C12 13 11 8 16 8C21 8 20 13 20 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 8C16 8 14 4 11 5C8 6 9 9 11 10C13 11 16 8 16 8Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M16 8C16 8 18 4 21 5C24 6 23 9 21 10C19 11 16 8 16 8Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "Motivation Quotes",
    label: "Motivation Quotes",
    subtitle: "Words that inspire every day",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 12C8 12 8 9 11 9C14 9 14 12 14 12V16C14 16 14 20 10 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 12C18 12 18 9 21 9C24 9 24 12 24 12V16C24 16 24 20 20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 25H23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
]

export default function CollectionPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All")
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

  const handleCategoryClick = (id: Category | "All") => {
    setActiveCategory((prev) => (prev === id ? "All" : id))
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className="group relative text-left p-6 rounded-2xl border transition-all duration-300"
                  style={{
                    background: isActive ? "var(--ink)" : "var(--surface)",
                    borderColor: isActive ? "var(--ink)" : "var(--border)",
                    transform: isActive ? "translateY(-2px)" : undefined,
                    boxShadow: isActive ? "0 8px 24px rgba(44,40,37,0.15)" : undefined,
                  }}
                >
                  <div
                    className="mb-4 transition-colors duration-300"
                    style={{ color: isActive ? "var(--gold)" : "var(--ink)" }}
                  >
                    {cat.icon}
                  </div>
                  <p
                    className="text-[15px] font-medium leading-tight mb-1.5 transition-colors duration-300"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "18px",
                      color: isActive ? "var(--bg)" : "var(--ink)",
                    }}
                  >
                    {cat.label}
                  </p>
                  <p
                    className="text-[11px] leading-relaxed transition-colors duration-300"
                    style={{ color: isActive ? "rgba(250,249,246,0.6)" : "var(--muted)" }}
                  >
                    {cat.subtitle}
                  </p>

                  {/* count badge */}
                  {!loading && (
                    <span
                      className="absolute top-4 right-4 text-[10px] font-medium px-2 py-0.5 rounded-full transition-colors duration-300"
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

          {activeCategory !== "All" && (
            <button
              onClick={() => setActiveCategory("All")}
              className="mt-5 text-[12px] text-[var(--muted)] hover:text-[var(--ink)] transition-colors underline underline-offset-2"
            >
              Clear filter — show all frames
            </button>
          )}
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-12 py-16" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto">
          {/* Section title when filtered */}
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
                onClick={() => setActiveCategory("All")}
                className="mt-4 text-[12px] text-[var(--gold)] hover:underline"
              >
                View all frames →
              </button>
            </div>
          )}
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

          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span
              className="text-[9px] uppercase tracking-[0.1em] font-medium px-2 py-1 rounded-full"
              style={{ background: "rgba(250,249,246,0.88)", color: "var(--ink)", backdropFilter: "blur(4px)" }}
            >
              {product.category}
            </span>
          </div>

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

      {/* Wishlist */}
      <button
        onClick={(e) => { e.preventDefault(); onToggleWishlist() }}
        className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all"
        style={{ background: "var(--bg)", border: "1px solid var(--border)" }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill={wishlisted ? "#C9A05A" : "none"} stroke={wishlisted ? "#C9A05A" : "currentColor"} strokeWidth="1.5" className="text-[var(--muted)]" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
        </svg>
      </button>

      {/* Product Info */}
      <Link href={`/collection/${product.id}`}>
        <p className="text-[14px] font-medium text-[var(--ink)] group-hover:text-[var(--gold)] transition-colors leading-tight">
          {product.name}
        </p>
        <p className="text-[12px] text-[var(--muted)] mt-0.5">{product.material}</p>
        <p className="text-[12px] text-[var(--muted)] mt-1 leading-[1.5] line-clamp-2">{product.description}</p>
        <p className="text-[13px] text-[var(--ink)] mt-1.5 font-medium">
          ₹{product.price.toLocaleString("en-IN")}
        </p>
      </Link>
    </div>
  )
}
