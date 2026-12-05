"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Product } from "@/types"

type Filter = "All" | "Wood" | "Metal" | "Gallery"

export default function CollectionPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [filter, setFilter] = useState<Filter>("All")
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => { setProducts(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const filtered = filter === "All" ? products : products.filter((p) => p.category === filter)

  const toggleWishlist = (id: string) =>
    setWishlist((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  return (
    <>
      {/* Header */}
      <section className="px-6 md:px-12 pt-16 pb-16 border-b border-[var(--border)]" style={{ background: "var(--surface)" }}>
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

      {/* Filters */}
      <section className="sticky top-[72px] z-30 border-b border-[var(--border)] px-6 md:px-12 py-4" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto">
          {(["All", "Wood", "Metal", "Gallery"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-[12px] uppercase tracking-[0.07em] font-medium whitespace-nowrap transition-all ${
                filter === f
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "text-[var(--muted)] border border-[var(--border)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
              }`}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto text-[12px] text-[var(--muted)] whitespace-nowrap">
            {loading ? "…" : `${filtered.length} frames`}
          </span>
        </div>
      </section>

      {/* Grid */}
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
              <p className="text-[var(--muted)] text-[14px]">No frames found in this category.</p>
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
            src={product.imageUrl}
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
