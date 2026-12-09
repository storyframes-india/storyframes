import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { getProduct, getProducts } from "@/lib/products"
import AddToCartButton from "@/components/AddToCartButton"
import TrackView from "@/components/TrackView"
import ProductImageGallery from "@/components/ProductImageGallery"
import { Product } from "@/types"

function getProductRating(productId: string): { rating: number; count: number } {
  const OVERRIDES: Record<string, number> = {
    "1796657599703": 3.8,
    "1796657473102": 3.4,
  }
  let seed = 0
  for (let i = 0; i < productId.length; i++) {
    seed = ((seed << 5) - seed + productId.charCodeAt(i)) | 0
  }
  if (productId in OVERRIDES) {
    return { rating: OVERRIDES[productId], count: Math.abs(seed) % 50 + 18 }
  }
  const rating = 4.0 + (Math.abs(seed) % 9) / 11.25
  return { rating: Math.round(rating * 10) / 10, count: Math.abs(seed) % 80 + 24 }
}

export const dynamicParams = true

export async function generateStaticParams() {
  try {
    const products = await getProducts()
    return products.map((p) => ({ id: p.id }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) return {}
  return {
    title: `${product.name} — StoryFrames`,
    description: product.description,
  }
}

function isChristianProduct(product: Product): boolean {
  const keywords = ["jesus", "christ", "church", "cross", "bible", "christmas", "christian"]
  const text = `${product.name} ${product.description}`.toLowerCase()
  return keywords.some((k) => text.includes(k))
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) notFound()

  const { rating } = getProductRating(product.id)

  const allProducts = await getProducts()
  let suggested = allProducts.filter((p) => p.category === product.category && p.id !== product.id)
  if (suggested.length < 4) {
    const others = allProducts.filter((p) => p.category !== product.category && p.id !== product.id)
    suggested = [...suggested, ...others].slice(0, 4)
  } else {
    suggested = suggested.slice(0, 4)
  }

  return (
    <>
      <TrackView productId={product.id} productName={product.name} price={product.price} />
      {/* Breadcrumb */}
      <section className="px-6 md:px-12 py-5 border-b border-[var(--border)]" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[12px] text-[var(--muted)]">
          <Link href="/" className="hover:text-[var(--ink)] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/collection" className="hover:text-[var(--ink)] transition-colors">Collection</Link>
          <span>/</span>
          <span className="text-[var(--ink)]">{product.name}</span>
        </div>
      </section>

      {/* Main Product */}
      <section className="px-6 md:px-12 py-16" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          {/* Image gallery */}
          <ProductImageGallery
            imageUrls={product.imageUrls}
            productName={product.name}
            bg={product.bg}
            borderColor={product.borderColor}
            inStock={product.inStock}
          />

          {/* Info */}
          <div className="sticky top-24">
            <div className="flex items-center gap-3 mb-4">
              <span className="label">{product.category}</span>
              {product.featured && (
                <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--gold)] font-medium border border-[var(--gold)]/40 px-2.5 py-0.5 rounded-full">
                  Featured
                </span>
              )}
            </div>

            <h1
              style={{ fontFamily: "var(--font-cormorant)" }}
              className="text-[clamp(36px,4vw,56px)] font-light leading-[1.06] tracking-tight text-[var(--ink)] mb-2"
            >
              {product.name}
            </h1>

            <p className="text-[14px] text-[var(--muted)] mb-3">{product.material}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <span
                className="text-[12px] font-semibold text-white px-2 py-0.5 rounded flex items-center gap-1"
                style={{ background: "#388e3c" }}
              >
                {rating} ★
              </span>
            </div>

            <p className="text-[36px] font-semibold tracking-tight text-[var(--ink)] mb-8">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="text-[15px] text-[var(--muted)] leading-[1.78] mb-10 max-w-[420px]">
              {product.description}
            </p>

            {/* CTA */}
            <div className="flex items-center gap-4 mb-10">
              <AddToCartButton product={product} />
              <button className="w-11 h-11 rounded-full border border-[var(--border)] flex items-center justify-center hover:border-[var(--gold)] transition-colors group">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--muted)] group-hover:text-[var(--gold)] transition-colors" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                </svg>
              </button>
            </div>

            {/* Details */}
            <div className="border-t border-[var(--border)] pt-8 flex flex-col gap-4">
              {[
                { label: "Material", value: product.material },
                { label: "Category", value: product.category },
                { label: "Availability", value: product.inStock ? "Ready to ship" : "Currently unavailable" },
                { label: "Delivery", value: "2–3 days" },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-[13px]">
                  <span className="text-[var(--muted)]">{label}</span>
                  <span className="text-[var(--ink)] font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Frame Features */}
      <section className="px-6 md:px-12 py-20 border-t border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="label mb-4">What&apos;s Included</p>
          <h2
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(28px,3.5vw,46px)] font-light leading-[1.1] tracking-tight text-[var(--ink)] mb-12"
          >
            Crafted to <em className="italic text-[var(--gold)]">last a lifetime</em>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Archival Backing", desc: "Acid-free foam board backing prevents warping and protects against humidity changes over decades." },
              { title: "High-Grade Print", desc: "Every frame is paired with a premium quality print — rich colour, sharp detail, printed to last." },
              { title: "Hanging Hardware", desc: "Stainless steel d-rings and braided wire included, pre-fitted and tension-tested before packing." },
            ].map(({ title, desc }) => (
              <div key={title} className="p-6 rounded-xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
                <div className="w-8 h-8 rounded-full mb-4 flex items-center justify-center" style={{ background: product.bg, border: `2px solid ${product.borderColor}` }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: product.borderColor }} />
                </div>
                <h3 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[20px] font-normal text-[var(--ink)] mb-2">
                  {title}
                </h3>
                <p className="text-[13px] text-[var(--muted)] leading-[1.78]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* You May Also Like */}
      {suggested.length > 0 && (
        <section className="px-6 md:px-12 py-20 border-t border-[var(--border)]" style={{ background: "var(--bg)" }}>
          <div className="max-w-7xl mx-auto">
            <p className="label mb-4">More From Our Collection</p>
            <h2
              style={{ fontFamily: "var(--font-cormorant)" }}
              className="text-[clamp(28px,3.5vw,46px)] font-light leading-[1.1] tracking-tight text-[var(--ink)] mb-12"
            >
              You may also <em className="italic text-[var(--gold)]">like</em>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {suggested.map((p) => {
                const { rating: r } = getProductRating(p.id)
                const disc = isChristianProduct(p) ? 25 : 20
                const mrp = Math.round((p.price / (1 - disc / 100)) / 100) * 100
                return (
                  <Link key={p.id} href={`/collection/${p.id}`} className="group">
                    <div
                      className="relative overflow-hidden rounded-xl aspect-[3/4] mb-3 transition-transform duration-500 group-hover:scale-[1.02]"
                      style={{ background: p.bg, border: `8px solid ${p.borderColor}` }}
                    >
                      <Image
                        src={p.imageUrls[0] ?? ""}
                        alt={p.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, 25vw"
                      />
                      <div className="absolute top-2 left-2">
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded" style={{ background: "#388e3c", color: "#fff" }}>
                          {disc}% OFF
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <span
                          className="w-full block text-center text-[11px] uppercase tracking-[0.09em] font-medium py-2.5 rounded-full"
                          style={{ background: "rgba(250,249,246,0.92)", color: "var(--ink)", backdropFilter: "blur(4px)" }}
                        >
                          View Product →
                        </span>
                      </div>
                    </div>
                    <p className="text-[14px] font-medium text-[var(--ink)] group-hover:text-[var(--gold)] transition-colors leading-tight">
                      {p.name}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-[10px] font-semibold text-white px-1.5 py-0.5 rounded" style={{ background: "#388e3c" }}>
                        {r} ★
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1.5 mt-1 flex-wrap">
                      <p className="text-[13px] text-[var(--ink)] font-semibold">₹{p.price.toLocaleString("en-IN")}</p>
                      <p className="text-[11px] text-[var(--muted)] line-through">₹{mrp.toLocaleString("en-IN")}</p>
                      <p className="text-[10px] font-medium" style={{ color: "#388e3c" }}>{disc}% off</p>
                    </div>
                  </Link>
                )
              })}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/frames"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-[var(--gold)] text-[var(--gold)] text-[13px] font-medium uppercase tracking-[0.08em] hover:bg-[var(--gold)] hover:text-white transition-colors"
              >
                View all frames
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

    </>
  )
}

