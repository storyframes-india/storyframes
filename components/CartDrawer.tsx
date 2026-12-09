"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/context/CartContext"

export default function CartDrawer() {
  const { items, count, total, removeItem, updateQty, clearCart, isOpen, closeCart } = useCart()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[60] bg-[var(--ink)]/30 backdrop-blur-sm"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 h-full z-[70] flex flex-col w-full max-w-[400px] shadow-2xl"
        style={{ background: "var(--bg)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: "var(--font-cormorant)" }} className="text-[22px] font-light text-[var(--ink)]">
              Your Cart
            </span>
            {count > 0 && (
              <span className="text-[11px] bg-[var(--ink)] text-[var(--bg)] rounded-full w-5 h-5 flex items-center justify-center font-medium">
                {count}
              </span>
            )}
          </div>
          <button onClick={closeCart} className="p-2 text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center"
                style={{ background: "var(--surface)", border: "2px solid var(--border)" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--muted)]">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
              </div>
              <div>
                <p style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)] mb-1">
                  Your cart is empty
                </p>
                <p className="text-[13px] text-[var(--muted)]">Add a frame to get started.</p>
              </div>
              <Link
                href="/collection"
                onClick={closeCart}
                className="mt-2 bg-[var(--ink)] text-[var(--bg)] text-[12px] font-medium tracking-[0.04em] uppercase px-6 py-3 rounded-full hover:opacity-70 transition-opacity"
              >
                Shop Frames
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  {/* Thumbnail */}
                  <Link href={`/collection/${item.id}`} onClick={closeCart} className="flex-shrink-0">
                    <div
                      className="w-20 h-24 rounded-lg overflow-hidden relative"
                      style={{ background: item.bg, border: `4px solid ${item.borderColor}` }}
                    >
                      <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="80px" />
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link href={`/collection/${item.id}`} onClick={closeCart}>
                      <p style={{ fontFamily: "var(--font-cormorant)" }} className="text-[17px] font-normal text-[var(--ink)] hover:text-[var(--gold)] transition-colors leading-tight">
                        {item.name}
                      </p>
                    </Link>
                    <p className="text-[11px] text-[var(--muted)] uppercase tracking-[0.06em] mt-0.5">{item.material}</p>
                    <p className="text-[14px] font-medium text-[var(--ink)] mt-1.5">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>

                    {/* Qty + remove */}
                    <div className="flex items-center gap-3 mt-2.5">
                      <div className="flex items-center border border-[var(--border)] rounded-full overflow-hidden">
                        <button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] transition-colors text-[16px]"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-[13px] text-[var(--ink)]">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] transition-colors text-[16px]"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[11px] uppercase tracking-[0.07em] text-[var(--muted)] hover:text-red-500 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[var(--border)] px-6 py-6 flex flex-col gap-4">
            <div className="flex justify-between text-[14px]">
              <span className="text-[var(--muted)]">Subtotal ({count} item{count !== 1 ? "s" : ""})</span>
              <span className="font-medium text-[var(--ink)]">₹{total.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-[12px] text-[var(--muted)]">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase py-4 rounded-full hover:opacity-70 transition-opacity text-center block"
            >
              Proceed to Checkout
            </Link>
            <button
              onClick={clearCart}
              className="w-full text-[11px] uppercase tracking-[0.07em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors py-1"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  )
}
