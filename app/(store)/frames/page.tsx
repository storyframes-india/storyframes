"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Product } from "@/types"

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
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

function FrameCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { rating } = getProductRating(product.id)
  const discountPct = isChristianProduct(product) ? 25 : 20
  const mrp = Math.round((product.price / (1 - discountPct / 100)) / 100) * 100

  return (
    <Link
      href={`/collection/${product.id}`}
      className="group block rounded-2xl overflow-hidden transition-shadow hover:shadow-md"
      style={{ background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.10)", border: "1px solid #f0f0f0" }}
    >
      <div className="relative overflow-hidden" style={{ background: product.bg, aspectRatio: "1/1" }}>
        <Image
          src={product.imageUrls[0] ?? ""}
          alt={product.name}
          fill
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: `inset 0 0 0 6px ${product.borderColor}66` }} />
        <div className="absolute top-2 left-2">
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded" style={{ background: "#388e3c", color: "#fff" }}>
            {discountPct}% OFF
          </span>
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-[#666]">Out of Stock</span>
          </div>
        )}
      </div>

      <div className="p-3">
        <p className="text-[13px] font-semibold text-[#212121] leading-tight truncate mb-0.5">{product.name}</p>
        <p className="text-[11px] text-[#878787] truncate mb-1">{product.material}</p>

        <div className="flex items-center gap-1 mb-1.5">
          <span className="text-[11px] font-semibold text-white px-1.5 py-0.5 rounded flex items-center gap-0.5" style={{ background: "#388e3c" }}>
            {rating} ★
          </span>
        </div>

        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-[15px] font-bold text-[#212121]">₹{product.price.toLocaleString("en-IN")}</span>
          <span className="text-[11px] text-[#878787] line-through">₹{mrp.toLocaleString("en-IN")}</span>
          <span className="text-[10px] font-medium" style={{ color: "#388e3c" }}>{discountPct}% off</span>
        </div>
        <p className="text-[10px] mt-1" style={{ color: "#388e3c" }}>Free Delivery</p>
      </div>
    </Link>
  )
}

const PAGE_SIZE = 16

export default function FramesPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [visible, setVisible] = useState(PAGE_SIZE)
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => { setProducts(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  // Infinite scroll: watch sentinel div at bottom of grid
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible((v) => v + PAGE_SIZE)
        }
      },
      { rootMargin: "400px" }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [loading])

  const filtered = search
    ? products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      )
    : products

  const shown = filtered.slice(0, visible)
  const hasMore = filtered.length > visible

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setSearch(val)
    setVisible(PAGE_SIZE)
    if (searchTimer.current) clearTimeout(searchTimer.current)
    if (val.trim()) {
      searchTimer.current = setTimeout(() => {
        if (window.fbq) window.fbq("track", "Search", { search_string: val })
      }, 1500)
    }
  }

  return (
    <>
      {/* Header */}
      <section className="px-6 md:px-12 pt-16 pb-12 border-b border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="label mb-4">All Frames</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1
              style={{ fontFamily: "var(--font-cormorant)" }}
              className="text-[clamp(42px,5vw,72px)] font-light leading-[1.08] tracking-tight text-[var(--ink)]"
            >
              Every frame we{" "}
              <em className="italic text-[var(--gold)]">make</em>
            </h1>
            <input
              type="search"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search frames…"
              className="w-full md:w-64 px-4 py-2.5 rounded-full border border-[var(--border)] bg-[var(--bg)] text-[14px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-3 md:px-12 py-12 md:py-16" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto">
          {!loading && (
            <p className="text-[13px] text-[var(--muted)] mb-6 px-1 md:px-0">
              {filtered.length} frame{filtered.length !== 1 ? "s" : ""}
              {search ? ` matching "${search}"` : ""}
            </p>
          )}

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="rounded-xl bg-[var(--surface)] aspect-square mb-3" />
                  <div className="h-3 bg-[var(--surface)] rounded w-3/4 mb-2" />
                  <div className="h-3 bg-[var(--surface)] rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-[var(--muted)] text-[14px]">No frames found{search ? ` for "${search}"` : ""}.</p>
              {search && (
                <button onClick={() => setSearch("")} className="mt-3 text-[12px] text-[var(--gold)] hover:underline">
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
                {shown.map((p, i) => <FrameCard key={p.id} product={p} priority={i < 4} />)}
              </div>

              {/* Sentinel div — IntersectionObserver watches this to auto-load more */}
              {hasMore && <div ref={sentinelRef} className="h-16 flex items-center justify-center mt-4">
                <div className="flex gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>}
            </>
          )}
        </div>
      </section>
    </>
  )
}
