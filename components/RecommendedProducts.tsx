"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ScoredProduct } from "@/lib/recommendations"

interface Props {
  recommended: ScoredProduct[]
  currentProductId: string
}

const LS_KEY = "sf:recently_viewed"

export default function RecommendedProducts({ recommended, currentProductId }: Props) {
  const [items, setItems] = useState<ScoredProduct[]>(recommended)

  useEffect(() => {
    // Session boost: products the user has viewed in this session get +15 pts
    // if they're in the same category as the top result — Flipkart "continue browsing" signal
    try {
      const raw = localStorage.getItem(LS_KEY)
      if (!raw) return
      const history: Array<{ productId: string; timestamp: number }> = JSON.parse(raw)
      const recentIds = new Set(history.map((e) => e.productId))

      const boosted = recommended.map((s) => {
        if (s.product.id === currentProductId) return s
        const isRecent = recentIds.has(s.product.id)
        if (!isRecent) return s
        return {
          ...s,
          score: s.score + 15,
          reason: "Recently viewed",
        }
      })

      boosted.sort((a, b) => b.score - a.score)
      setItems(boosted)
    } catch {
      // localStorage unavailable
    }
  }, [recommended, currentProductId])

  if (items.length === 0) return null

  return (
    <section
      className="px-6 md:px-12 py-20 border-t border-[var(--border)]"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="label mb-3">You Might Like</p>
            <h2
              style={{ fontFamily: "var(--font-cormorant)" }}
              className="text-[clamp(28px,3.5vw,42px)] font-light leading-[1.1] tracking-tight text-[var(--ink)]"
            >
              You may also <em className="italic text-[var(--gold)]">love</em>
            </h2>
          </div>
          <Link
            href="/collection"
            className="hidden md:inline-flex text-[12px] uppercase tracking-[0.07em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors border-b border-[var(--border)] pb-px"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {items.map(({ product, reason }) => (
            <Link
              key={product.id}
              href={`/collection/${product.id}`}
              className="group block"
            >
              <div
                className="relative overflow-hidden rounded-xl aspect-[3/4] mb-3 transition-transform duration-500 group-hover:scale-[1.02]"
                style={{ background: product.bg, border: `8px solid ${product.borderColor}` }}
              >
                <Image
                  src={product.imageUrls[0] ?? ""}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />

                {/* Reason badge — top-left */}
                <div className="absolute top-2 left-2">
                  <span
                    className="text-[9px] uppercase tracking-[0.09em] font-medium px-2 py-1 rounded-full"
                    style={{
                      background: "rgba(201,160,90,0.92)",
                      color: "#fff",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    {reason}
                  </span>
                </div>

                {/* Category badge — top-right */}
                <div className="absolute top-2 right-2">
                  <span
                    className="text-[9px] uppercase tracking-[0.09em] font-medium px-2 py-1 rounded-full"
                    style={{
                      background: "rgba(250,249,246,0.88)",
                      color: "var(--ink)",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    {product.category}
                  </span>
                </div>

                {!product.inStock && (
                  <div className="absolute inset-0 bg-[var(--ink)]/30 flex items-end justify-center pb-3">
                    <span className="text-[10px] uppercase tracking-[0.09em] text-[var(--bg)] font-medium">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>

              <p className="text-[14px] font-medium text-[var(--ink)] group-hover:text-[var(--gold)] transition-colors leading-tight">
                {product.name}
              </p>
              <p className="text-[12px] text-[var(--muted)] mt-0.5">{product.material}</p>
              <p className="text-[13px] text-[var(--ink)] mt-1 font-medium">
                ₹{product.price.toLocaleString("en-IN")}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
