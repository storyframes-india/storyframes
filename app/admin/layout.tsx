import Link from "next/link"
import { LogoutButton } from "./LogoutButton"

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/custom-orders", label: "Custom Orders" },
  { href: "/admin/frame-prices", label: "Frame Prices" },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      {/* Top nav */}
      <header className="border-b border-[var(--border)] px-6 py-4 sticky top-0 z-40" style={{ background: "var(--bg)" }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            {/* Logo */}
            <Link href="/admin" className="flex items-center gap-2.5">
              <svg width="34" height="27" viewBox="0 0 48 40" fill="none">
                <path d="M21 4 L8 4 Q4 4 4 8 L4 21" stroke="#2C2825" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M27 36 L40 36 Q44 36 44 32 L44 19" stroke="#2C2825" strokeWidth="2.5" strokeLinecap="round"/>
                <circle cx="27" cy="4" r="3.8" fill="#C9933A"/>
              </svg>
              <span style={{ fontFamily: "var(--font-dm-sans)" }} className="text-[15px] font-light tracking-wide text-[var(--ink)]">
                Story<strong className="font-bold">Frames</strong>
                <span className="text-[var(--muted)] font-light ml-1.5">Admin</span>
              </span>
            </Link>

            {/* Nav links */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="px-3 py-1.5 rounded-full text-[12px] font-medium tracking-[0.03em] text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)] transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/" className="text-[12px] text-[var(--muted)] hover:text-[var(--ink)] transition-colors hidden md:block">
              View Store ↗
            </Link>
            <LogoutButton />
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden flex gap-1 mt-3 overflow-x-auto">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap text-[var(--muted)] border border-[var(--border)] hover:text-[var(--ink)] transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      </header>

      {children}
    </div>
  )
}
