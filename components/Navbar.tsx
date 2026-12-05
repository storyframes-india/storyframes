"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCart } from "@/context/CartContext"

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <svg width="40" height="32" viewBox="0 0 48 40" fill="none" aria-hidden="true">
        {/* Top-left bracket — rounded inner corner */}
        <path d="M21 4 L8 4 Q4 4 4 8 L4 21" stroke="#2C2825" strokeWidth="2.5" strokeLinecap="round" />
        {/* Bottom-right bracket — rounded inner corner */}
        <path d="M27 36 L40 36 Q44 36 44 32 L44 19" stroke="#2C2825" strokeWidth="2.5" strokeLinecap="round" />
        {/* Amber dot at top-right of the frame */}
        <circle cx="27" cy="4" r="3.8" fill="#C9933A" />
      </svg>
      <span style={{ fontFamily: "var(--font-dm-sans)" }} className="text-[15px] font-light tracking-wide text-[var(--ink)]">
        Story<strong className="font-bold">Frames</strong>
      </span>
    </Link>
  )
}

const NAV_LINKS = [
  { href: "/collection", label: "Collection" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { count, openCart } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 nav-blur transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(250,249,246,0.92)] border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-12 h-[72px] flex items-center justify-between">
        <Logo />

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-[12px] uppercase tracking-[0.09em] transition-colors duration-200 ${
                pathname === href
                  ? "text-[var(--ink)] font-medium"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/collection"
            className="bg-[var(--ink)] text-[var(--bg)] text-[12px] font-medium tracking-[0.05em] uppercase px-5 py-2.5 rounded-full hover:opacity-70 transition-opacity"
          >
            Shop Now
          </Link>

          {/* Cart button */}
          <button
            onClick={openCart}
            className="relative p-2 text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
            aria-label="Open cart"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[var(--gold)] text-[var(--bg)] text-[9px] font-bold flex items-center justify-center">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-[var(--ink)]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[var(--bg)] border-t border-[var(--border)] px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-[13px] uppercase tracking-[0.09em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/collection"
            className="bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.05em] uppercase px-5 py-3 rounded-full text-center"
          >
            Shop Now
          </Link>
          <button
            onClick={() => { openCart(); setOpen(false) }}
            className="flex items-center gap-2 text-[13px] uppercase tracking-[0.09em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
          >
            Cart
            {count > 0 && (
              <span className="bg-[var(--gold)] text-[var(--bg)] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      )}
    </header>
  )
}
