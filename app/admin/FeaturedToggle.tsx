"use client"

import { useState } from "react"

export function FeaturedToggle({ id, featured }: { id: string; featured: boolean }) {
  const [value, setValue] = useState(featured)
  const [loading, setLoading] = useState(false)

  const toggle = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !value }),
      })
      if (res.ok) setValue(!value)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      title={value ? "Remove from featured" : "Add to featured"}
      className="transition-all disabled:opacity-50"
      style={{ fontSize: 18, opacity: value ? 1 : 0.25, filter: value ? "none" : "grayscale(1)" }}
    >
      ★
    </button>
  )
}
