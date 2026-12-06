import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { getProduct, getProducts } from "@/lib/products"
import { Product } from "@/types"
import AddToCartButton from "@/components/AddToCartButton"
import TrackView from "@/components/TrackView"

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

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [product, allProducts] = await Promise.all([getProduct(id), getProducts()])
  if (!product) notFound()

  const related = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4)

  return (
    <>
      <TrackView productId={product.id} />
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
          {/* Image */}
          <div
            className="relative overflow-hidden rounded-2xl aspect-[4/5]"
            style={{ background: product.bg, border: `12px solid ${product.borderColor}` }}
          >
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {!product.inStock && (
              <div className="absolute inset-0 bg-[var(--ink)]/40 flex items-center justify-center">
                <span className="bg-[var(--bg)] text-[var(--ink)] text-[12px] uppercase tracking-[0.1em] font-medium px-5 py-2 rounded-full">
                  Out of Stock
                </span>
              </div>
            )}
          </div>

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

            <p className="text-[14px] text-[var(--muted)] mb-6">{product.material}</p>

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
                { label: "Delivery", value: "1–2 days" },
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

      {/* Related Products */}
      {related.length > 0 && (
        <section className="px-6 md:px-12 py-20 border-t border-[var(--border)]" style={{ background: "var(--bg)" }}>
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="label mb-3">Same Collection</p>
                <h2
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  className="text-[clamp(28px,3.5vw,42px)] font-light leading-[1.1] tracking-tight text-[var(--ink)]"
                >
                  You may also <em className="italic text-[var(--gold)]">love</em>
                </h2>
              </div>
              <Link
                href="/collection"
                className="hidden md:inline-flex text-[12px] uppercase tracking-[0.07em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors border-b border-[var(--border)] pb-px"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((p) => <RelatedCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

function RelatedCard({ product }: { product: Product }) {
  return (
    <Link href={`/collection/${product.id}`} className="group block">
      <div
        className="relative overflow-hidden rounded-xl aspect-[3/4] mb-3 transition-transform duration-500 group-hover:scale-[1.02]"
        style={{ background: product.bg, border: `8px solid ${product.borderColor}` }}
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </div>
      <p className="text-[14px] font-medium text-[var(--ink)] group-hover:text-[var(--gold)] transition-colors">
        {product.name}
      </p>
      <p className="text-[12px] text-[var(--muted)] mt-0.5">{product.material}</p>
      <p className="text-[13px] text-[var(--ink)] mt-1 font-medium">₹{product.price.toLocaleString("en-IN")}</p>
    </Link>
  )
}
