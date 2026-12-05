"use client"

import { useEffect } from "react"

export default function TrackView({ productId }: { productId: string }) {
  useEffect(() => {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventType: "click", productId }),
    }).catch(() => {})
  }, [productId])

  return null
}
