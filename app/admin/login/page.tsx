"use client"

import { useState, FormEvent } from "react"
import { useRouter } from "next/navigation"

export default function AdminLoginPage() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    // Read from DOM directly in case autofill didn't fire React's onChange
    const inputEl = (e.currentTarget as HTMLFormElement).querySelector('input[type="password"]') as HTMLInputElement
    const submittedPassword = inputEl?.value || password
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: submittedPassword }),
      })
      if (res.ok) {
        router.push("/admin")
        router.refresh()
      } else {
        const data = await res.json()
        setError(data.error || "Invalid password.")
      }
    } catch {
      setError("Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--surface)" }}>
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10 justify-center">
          <svg width="40" height="32" viewBox="0 0 48 40" fill="none">
            <path d="M21 4 L8 4 Q4 4 4 8 L4 21" stroke="#2C2825" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M27 36 L40 36 Q44 36 44 32 L44 19" stroke="#2C2825" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="27" cy="4" r="3.8" fill="#C9933A"/>
          </svg>
          <span style={{ fontFamily: "var(--font-dm-sans)" }} className="text-[16px] font-light tracking-wide text-[var(--ink)]">
            Story<strong className="font-bold">Frames</strong>
          </span>
        </div>

        <div className="p-8 rounded-2xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
          <h1 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[28px] font-light text-[var(--ink)] mb-1">
            Admin Access
          </h1>
          <p className="text-[13px] text-[var(--muted)] mb-7">Enter your password to continue.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
              />
            </div>

            {error && <p className="text-[13px] text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="mt-1 bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase px-7 py-3.5 rounded-full hover:opacity-70 transition-opacity disabled:opacity-50"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>

        <p className="text-center text-[12px] text-[var(--muted)] mt-6">
          <a href="/" className="hover:text-[var(--ink)] transition-colors">← Back to store</a>
        </p>
      </div>
    </div>
  )
}
