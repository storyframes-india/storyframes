"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/context/CartContext"
import type { Product } from "@/types"

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart()
  const router = useRouter()
  const [added, setAdded] = useState(false)

  const cartPayload = {
    id: product.id,
    name: product.name,
    material: product.material,
    price: product.price,
    imageUrl: product.imageUrls[0] ?? "",
    bg: product.bg,
    borderColor: product.borderColor,
  }

  const trackCartEvent = () => {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventType: "add_to_cart", productId: product.id }),
    }).catch(() => {})
  }

  const handleAdd = () => {
    addItem(cartPayload)
    trackCartEvent()
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const handleBuyNow = () => {
    addItem(cartPayload, false)
    trackCartEvent()
    router.push("/checkout")
  }

  if (!product.inStock) {
    return (
      <button
        disabled
        className="bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase px-8 py-4 rounded-full opacity-40 cursor-not-allowed"
      >
        Out of Stock
      </button>
    )
  }

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={handleBuyNow}
        className="text-[13px] font-medium tracking-[0.04em] uppercase px-8 py-4 rounded-full transition-all"
        style={{ background: "var(--ink)", color: "var(--bg)" }}
      >
        Buy Now
      </button>
      <button
        onClick={handleAdd}
        className="text-[13px] font-medium tracking-[0.04em] uppercase px-8 py-4 rounded-full border transition-all"
        style={{
          borderColor: added ? "var(--gold)" : "var(--ink)",
          color: added ? "var(--gold)" : "var(--ink)",
          background: "transparent",
        }}
      >
        {added ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  )
}
