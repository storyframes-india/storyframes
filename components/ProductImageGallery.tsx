"use client"

import { useState, useRef } from "react"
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
  const touchStartX = useRef<number | null>(null)
  const activeUrl = imageUrls[selected] ?? ""
  const total = imageUrls.length

  const prev = () => setSelected((s) => (s - 1 + total) % total)
  const next = () => setSelected((s) => (s + 1) % total)

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev()
    touchStartX.current = null
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    if (e.deltaY > 0 || e.deltaX > 0) next()
    else prev()
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div
        className="relative overflow-hidden rounded-2xl aspect-[4/5] group cursor-grab active:cursor-grabbing"
        style={{ background: bg, border: `12px solid ${borderColor}` }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onWheel={total > 1 ? handleWheel : undefined}
      >
        {activeUrl && (
          <Image
            src={activeUrl}
            alt={productName}
            fill
            className="object-cover transition-opacity duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={selected === 0}
            draggable={false}
          />
        )}

        {!inStock && (
          <div className="absolute inset-0 bg-[var(--ink)]/40 flex items-center justify-center">
            <span className="bg-[var(--bg)] text-[var(--ink)] text-[12px] uppercase tracking-[0.1em] font-medium px-5 py-2 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        {/* Prev / Next arrows — desktop hover */}
        {total > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ background: "rgba(250,249,246,0.90)", backdropFilter: "blur(4px)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ background: "rgba(250,249,246,0.90)", backdropFilter: "blur(4px)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>

            {/* Dot indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {imageUrls.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelected(idx)}
                  className="rounded-full transition-all duration-200"
                  style={{
                    width: idx === selected ? 16 : 6,
                    height: 6,
                    background: idx === selected ? "var(--bg)" : "rgba(250,249,246,0.5)",
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Thumbnail strip */}
      {total > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {imageUrls.map((url, idx) => (
            <button
              key={url}
              type="button"
              onClick={() => setSelected(idx)}
              className="relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden transition-all duration-200"
              style={{
                border: idx === selected ? `2px solid ${borderColor}` : "2px solid var(--border)",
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
