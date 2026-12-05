"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export function DeleteButton({ id, name }: { id: string; name: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
    setLoading(true)
    try {
      await fetch(`/api/products/${id}`, { method: "DELETE" })
      router.refresh()
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-red-500 hover:opacity-70 transition-opacity text-[12px] font-medium disabled:opacity-40"
    >
      {loading ? "…" : "Delete"}
    </button>
  )
}
