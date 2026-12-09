"use client"

import { useState, FormEvent, useRef } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Product, Category } from "@/types"

interface Props {
  mode: "create" | "edit"
  product?: Product
}

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"

const CATEGORIES: { id: Category; label: string; subtitle: string; icon: React.ReactNode }[] = [
  {
    id: "Religious",
    label: "Religious",
    subtitle: "Devotional & sacred spaces",
    icon: (
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L16 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 10L24 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="4" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 18C10 18 12 22 16 22C20 22 22 18 22 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "Room Aesthetics",
    label: "Room Aesthetics",
    subtitle: "Home & living decor",
    icon: (
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="6" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 24L4 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M28 24L28 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="9" y="11" width="6" height="7" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="17" y="11" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="17" y="17" width="6" height="2" rx="0.5" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    id: "Luxury",
    label: "Luxury",
    subtitle: "Premium frames for elevated spaces",
    icon: (
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L18.5 10H26L20 14.5L22.5 21L16 16.5L9.5 21L12 14.5L6 10H13.5L16 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "Travel",
    label: "Travel",
    subtitle: "Wanderlust art for adventurers",
    icon: (
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M5 16H27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 5C16 5 20 10 20 16C20 22 16 27 16 27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 5C16 5 12 10 12 16C12 22 16 27 16 27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "Quotes",
    label: "Quotes",
    subtitle: "Words that inspire every day",
    icon: (
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <path d="M8 12C8 12 8 9 11 9C14 9 14 12 14 12V16C14 16 14 20 10 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 12C18 12 18 9 21 9C24 9 24 12 24 12V16C24 16 24 20 20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 25H23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
]

const MAX_IMAGES = 5
const MIN_IMAGES = 2

export function ProductForm({ mode, product }: Props) {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState({
    name: product?.name ?? "",
    material: product?.material ?? "",
    price: product?.price?.toString() ?? "",
    category: (product?.category ?? "Religious") as Category,
    description: product?.description ?? "",
    imageUrls: product?.imageUrls ?? [] as string[],
    bg: product?.bg ?? "#F4F0EA",
    borderColor: product?.borderColor ?? "#C9A05A",
    inStock: product?.inStock ?? true,
    featured: product?.featured ?? false,
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState("")
  const [dragOver, setDragOver] = useState(false)

  const canAddMore = form.imageUrls.length < MAX_IMAGES

  const handleFileUpload = async (file: File) => {
    if (!canAddMore) return
    setUploading(true)
    setUploadError("")
    try {
      const fd = new FormData()
      fd.append("file", file)
      const res = await fetch("/api/upload", { method: "POST", body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Upload failed")
      setForm((prev) => ({ ...prev, imageUrls: [...prev.imageUrls, data.url] }))
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : "Upload failed")
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    const remaining = MAX_IMAGES - form.imageUrls.length
    files.slice(0, remaining).forEach(handleFileUpload)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    const remaining = MAX_IMAGES - form.imageUrls.length
    files.slice(0, remaining).forEach(handleFileUpload)
  }

  const removeImage = (idx: number) => {
    setForm((prev) => ({ ...prev, imageUrls: prev.imageUrls.filter((_, i) => i !== idx) }))
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.material || !form.price || !form.description) {
      setError("Please fill in all required fields.")
      return
    }
    if (form.imageUrls.length < MIN_IMAGES) {
      setError(`Please upload at least ${MIN_IMAGES} product photos.`)
      return
    }
    if (uploading) {
      setError("Please wait for the photo to finish uploading.")
      return
    }
    setError("")
    setLoading(true)
    try {
      const url = mode === "edit" ? `/api/products/${product!.id}` : "/api/products"
      const method = mode === "edit" ? "PUT" : "POST"
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: Number(form.price) }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to save.")
      }
      router.push("/admin")
      router.refresh()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

      {/* Basic Info */}
      <div className="p-6 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
        <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)] mb-5">
          Basic Information
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Product Name *">
            <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Golden Hour" className={inputClass} required />
          </Field>
          <Field label="Material *">
            <input name="material" value={form.material} onChange={handleChange} placeholder="e.g. Maple Wood · Gold Finish" className={inputClass} required />
          </Field>
          <Field label="Price (₹) *">
            <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="1499" min="1" className={inputClass} required />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Description *">
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe the frame…" rows={3} className={`${inputClass} resize-none`} required />
          </Field>
        </div>
      </div>

      {/* Collection Category */}
      <div className="p-6 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
        <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)] mb-1">
          Collection
        </h2>
        <p className="text-[12px] text-[var(--muted)] mb-5">Choose which collection this product belongs to.</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => {
            const isSelected = form.category === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, category: cat.id }))}
                className="relative text-left p-4 rounded-xl border transition-all duration-200"
                style={{
                  background: isSelected ? "var(--ink)" : "var(--surface)",
                  borderColor: isSelected ? "var(--ink)" : "var(--border)",
                  boxShadow: isSelected ? "0 4px 16px rgba(44,40,37,0.15)" : undefined,
                }}
              >
                {/* Selected checkmark */}
                {isSelected && (
                  <span className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "var(--gold)" }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                )}
                <div className="mb-3" style={{ color: isSelected ? "#C9A05A" : "var(--ink)" }}>
                  {cat.icon}
                </div>
                <p
                  className="text-[13px] font-medium leading-tight mb-1"
                  style={{ color: isSelected ? "var(--bg)" : "var(--ink)" }}
                >
                  {cat.label}
                </p>
                <p
                  className="text-[11px] leading-relaxed"
                  style={{ color: isSelected ? "rgba(250,249,246,0.55)" : "var(--muted)" }}
                >
                  {cat.subtitle}
                </p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Product Images Upload */}
      <div className="p-6 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
        <div className="flex items-center justify-between mb-1">
          <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)]">
            Product Photos
          </h2>
          <span className="text-[12px] text-[var(--muted)]">
            {form.imageUrls.length} / {MAX_IMAGES}
            {form.imageUrls.length < MIN_IMAGES && (
              <span className="ml-1 text-amber-600">(min {MIN_IMAGES} required)</span>
            )}
          </span>
        </div>
        <p className="text-[12px] text-[var(--muted)] mb-5">
          Upload {MIN_IMAGES}–{MAX_IMAGES} photos. First photo is the main display image. JPG, PNG, WebP — max 5 MB each.
        </p>

        {/* Uploaded images grid */}
        {form.imageUrls.length > 0 && (
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-4">
            {form.imageUrls.map((url, idx) => (
              <div key={url} className="relative group rounded-lg overflow-hidden aspect-square border border-[var(--border)]">
                <Image
                  src={url}
                  alt={`Photo ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="20vw"
                />
                {/* Position badge */}
                <span className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold"
                  style={{ background: idx === 0 ? "var(--gold)" : "rgba(44,40,37,0.65)", color: "white" }}>
                  {idx + 1}
                </span>
                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "rgba(44,40,37,0.75)" }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add more zone — only shown when below max */}
        {canAddMore && (
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className="cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200"
            style={{
              borderColor: dragOver ? "var(--gold)" : "var(--border)",
              background: dragOver ? "rgba(201,160,90,0.05)" : "var(--surface)",
            }}
          >
            <div className="flex flex-col items-center justify-center gap-3 py-10">
              {uploading ? (
                <>
                  <div className="w-8 h-8 border-2 border-[var(--gold)] border-t-transparent rounded-full animate-spin" />
                  <p className="text-[13px] text-[var(--muted)]">Uploading…</p>
                </>
              ) : (
                <>
                  <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "var(--border)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--muted)]">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="text-[14px] text-[var(--ink)] font-medium">
                      {form.imageUrls.length === 0 ? "Click to upload photos" : "Add more photos"}
                    </p>
                    <p className="text-[12px] text-[var(--muted)] mt-0.5">or drag and drop here</p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {uploadError && (
          <p className="mt-2 text-[12px] text-red-500">{uploadError}</p>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          className="hidden"
          onChange={handleFilePick}
        />
      </div>

      {/* Visibility */}
      <div className="p-6 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
        <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)] mb-5">
          Visibility
        </h2>
        <div className="flex flex-col gap-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" name="inStock" checked={form.inStock} onChange={handleChange} className="w-4 h-4 accent-[var(--gold)]" />
            <span className="text-[14px] text-[var(--ink)]">In Stock</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} className="w-4 h-4 accent-[var(--gold)]" />
            <span className="text-[14px] text-[var(--ink)]">Featured on Homepage</span>
          </label>
        </div>
      </div>

      {error && <p className="text-[13px] text-red-500">{error}</p>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={loading}
          className="bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase px-7 py-3.5 rounded-full hover:opacity-70 transition-opacity disabled:opacity-50"
        >
          {loading ? "Saving…" : mode === "edit" ? "Save Changes" : "Create Product"}
        </button>
        <a href="/admin" className="text-[13px] text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
          Cancel
        </a>
      </div>
    </form>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium">{label}</label>
      {children}
    </div>
  )
}
