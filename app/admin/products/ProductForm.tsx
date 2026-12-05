"use client"

import { useState, FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Product } from "@/types"

interface Props {
  mode: "create" | "edit"
  product?: Product
}

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"

export function ProductForm({ mode, product }: Props) {
  const router = useRouter()
  const [form, setForm] = useState({
    name: product?.name ?? "",
    material: product?.material ?? "",
    price: product?.price?.toString() ?? "",
    category: product?.category ?? "Wood",
    description: product?.description ?? "",
    imageUrl: product?.imageUrl ?? "",
    bg: product?.bg ?? "#F4F0EA",
    borderColor: product?.borderColor ?? "#C9A05A",
    inStock: product?.inStock ?? true,
    featured: product?.featured ?? false,
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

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
    if (!form.name || !form.material || !form.price || !form.description || !form.imageUrl) {
      setError("Please fill in all required fields.")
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
          <Field label="Category *">
            <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
              <option>Wood</option>
              <option>Metal</option>
              <option>Gallery</option>
            </select>
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Description *">
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe the frame…" rows={3} className={`${inputClass} resize-none`} required />
          </Field>
        </div>
      </div>

      <div className="p-6 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
        <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-light text-[var(--ink)] mb-5">
          Image & Colours
        </h2>
        <div className="flex flex-col gap-4">
          <Field label="Image URL *">
            <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://picsum.photos/seed/name/600/750" className={inputClass} required />
          </Field>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Card Background Colour">
              <div className="flex items-center gap-3">
                <input type="color" name="bg" value={form.bg} onChange={handleChange} className="w-10 h-10 rounded cursor-pointer border border-[var(--border)]" />
                <input name="bg" value={form.bg} onChange={handleChange} className={`${inputClass} flex-1`} placeholder="#F4F0EA" />
              </div>
            </Field>
            <Field label="Frame Border Colour">
              <div className="flex items-center gap-3">
                <input type="color" name="borderColor" value={form.borderColor} onChange={handleChange} className="w-10 h-10 rounded cursor-pointer border border-[var(--border)]" />
                <input name="borderColor" value={form.borderColor} onChange={handleChange} className={`${inputClass} flex-1`} placeholder="#C9A05A" />
              </div>
            </Field>
          </div>
        </div>
      </div>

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
