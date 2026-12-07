"use client"

import { useState } from "react"
import Image from "next/image"

interface Props {
  imageUrls: string[]
  productName: string
  bg: string
  borderColor: string
  inStock: boolean
}

export default function ProductImageGallery({ imageUrls, productName, bg, borderColor, inStock }: Props) {
  const [selected, setSelected] = useState(0)
  const activeUrl = imageUrls[selected] ?? ""

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div
        className="relative overflow-hidden rounded-2xl aspect-[4/5]"
        style={{ background: bg, border: `12px solid ${borderColor}` }}
      >
        {activeUrl && (
          <Image
            src={activeUrl}
            alt={productName}
            fill
            className="object-cover transition-opacity duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={selected === 0}
          />
        )}
        {!inStock && (
          <div className="absolute inset-0 bg-[var(--ink)]/40 flex items-center justify-center">
            <span className="bg-[var(--bg)] text-[var(--ink)] text-[12px] uppercase tracking-[0.1em] font-medium px-5 py-2 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Thumbnail strip — only shown when multiple images */}
      {imageUrls.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {imageUrls.map((url, idx) => (
            <button
              key={url}
              type="button"
              onClick={() => setSelected(idx)}
              className="relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden transition-all duration-200"
              style={{
                border: idx === selected
                  ? `2px solid ${borderColor}`
                  : "2px solid var(--border)",
                opacity: idx === selected ? 1 : 0.65,
              }}
            >
              <Image
                src={url}
                alt={`${productName} view ${idx + 1}`}
                fill
                className="object-cover"
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
