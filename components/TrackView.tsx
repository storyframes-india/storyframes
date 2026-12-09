"use client"

import { useEffect } from "react"

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

const LS_KEY = "sf:recently_viewed"
const MAX_HISTORY = 20

export default function TrackView({ productId, productName, price }: { productId: string; productName?: string; price?: number }) {
  useEffect(() => {
    // Meta Pixel: ViewContent
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "ViewContent", {
        content_ids: [productId],
        content_type: "product",
        content_name: productName,
        value: price,
        currency: "INR",
      })
    }

    // Post to Redis analytics
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventType: "view", productId }),
    }).catch(() => {})

    // Save to localStorage for session-aware boosting
    try {
      const raw = localStorage.getItem(LS_KEY)
      const history: Array<{ productId: string; timestamp: number }> = raw ? JSON.parse(raw) : []
      // Remove any existing entry for this product, then prepend
      const updated = [
        { productId, timestamp: Date.now() },
        ...history.filter((e) => e.productId !== productId),
      ].slice(0, MAX_HISTORY)
      localStorage.setItem(LS_KEY, JSON.stringify(updated))
    } catch {
      // localStorage unavailable — not fatal
    }
  }, [productId])

  return null
}
