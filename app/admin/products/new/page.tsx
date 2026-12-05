import Link from "next/link"
import { ProductForm } from "../ProductForm"

export default function NewProductPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <header className="border-b border-[var(--border)] px-6 py-4 sticky top-0 z-40" style={{ background: "var(--bg)" }}>
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
            <span style={{ fontFamily: "var(--font-cormorant)" }} className="text-[18px] font-medium text-[var(--ink)]">
              Add Product
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10">
        <ProductForm mode="create" />
      </main>
    </div>
  )
}
