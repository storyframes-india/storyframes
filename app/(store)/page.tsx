import Link from "next/link"
import Image from "next/image"
import { getProducts } from "@/lib/products"
import type { Product } from "@/types"

/* ─── Re-usable: CSS art frame ─────────────────────────────────── */
function FrameArt({
  width,
  height,
  borderColor = "#C9A05A",
  artGradient,
  className = "",
  style = {},
}: {
  width: number
  height: number
  borderColor?: string
  artGradient: string
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1px] ${className}`}
      style={{
        width,
        height,
        border: `12px solid ${borderColor}`,
        boxShadow: `inset 0 0 0 4px rgba(255,255,255,0.35), 0 16px 50px rgba(44,40,37,0.18)`,
        ...style,
      }}
    >
      {/* Artwork */}
      <div className="absolute inset-0" style={{ background: artGradient }} />
      {/* Light bloom */}
      <div
        className="absolute"
        style={{
          top: "10%",
          left: "15%",
          width: "70%",
          height: "55%",
          background:
            "radial-gradient(ellipse, rgba(255,255,255,0.28) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
    </div>
  )
}

/* ─── HERO ─────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section
      className="relative md:min-h-[calc(100vh-72px)] flex items-center overflow-hidden px-6 md:px-12 py-12 md:py-0"
      style={{ background: "var(--bg)" }}
    >
      {/* Soft pastel blobs */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 55% 50% at 85% 55%, #EDD5C8 0%, transparent 60%),
            radial-gradient(ellipse 45% 60% at 5%  70%, #C4D0BF 0%, transparent 55%),
            radial-gradient(ellipse 50% 40% at 50% 5%,  #D2CADE 0%, transparent 50%)
          `,
          opacity: 0.55,
        }}
      />

      <div className="relative max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Text */}
        <div>
          <p className="label mb-5">Handcrafted Since 2018</p>
          <h1
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(52px,7vw,96px)] font-light leading-[1.06] tracking-tight text-[var(--ink)] mb-7"
          >
            Frame every
            <br />
            <em className="italic text-[var(--gold)]">story</em> you
            <br />
            love
          </h1>
          <p className="text-[16px] text-[var(--muted)] leading-[1.75] max-w-[400px] mb-10">
            Upload your photo, choose your frame, and we craft it — premium
            hardwood, high-grade print, delivered to your door. Your memory,
            beautifully framed.
          </p>
          <div className="flex gap-3 flex-nowrap">
            <Link
              href="/customize"
              className="bg-[var(--ink)] text-[var(--bg)] text-[12px] font-medium tracking-[0.04em] uppercase px-5 py-3.5 rounded-full hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              Create Your Frame
            </Link>
            <Link
              href="/frames"
              className="border border-[var(--border)] text-[var(--ink)] text-[12px] tracking-[0.04em] uppercase px-5 py-3.5 rounded-full hover:border-[var(--ink)] transition-colors whitespace-nowrap"
            >
              Explore Collection
            </Link>
          </div>
        </div>

        {/* Hero photo collage */}
        <div className="relative hidden md:flex justify-center items-center h-[420px] md:h-[560px]">
          {/* Back-left frame with photo */}
          <div
            className="float-b absolute overflow-hidden rounded-[2px]"
            style={{
              width: 155, height: 200,
              border: "12px solid #C4D0BF",
              boxShadow: "inset 0 0 0 3px rgba(255,255,255,0.3), 0 12px 40px rgba(44,40,37,0.14)",
              left: 0, top: 20, zIndex: 1,
            }}
          >
            <Image src="https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657446679-1_-_Primary.png" alt="Framed artwork" fill className="object-cover" sizes="155px" />
          </div>

          {/* Main center frame with photo */}
          <div
            className="absolute overflow-hidden rounded-[2px]"
            style={{
              width: 270, height: 350,
              border: "14px solid #C9A05A",
              boxShadow: "inset 0 0 0 4px rgba(255,255,255,0.35), 0 28px 80px rgba(44,40,37,0.22)",
              zIndex: 3,
            }}
          >
            <Image src="https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657521358-1_-_Primary.png" alt="Featured frame" fill className="object-cover" sizes="270px" priority />
          </div>

          {/* Front-right frame with photo */}
          <div
            className="float-a absolute overflow-hidden rounded-[2px]"
            style={{
              width: 145, height: 180,
              border: "10px solid #D2CADE",
              boxShadow: "inset 0 0 0 3px rgba(255,255,255,0.3), 0 10px 36px rgba(44,40,37,0.12)",
              right: 0, bottom: 30, zIndex: 2,
            }}
          >
            <Image src="https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657588704-1_-_Primary.png" alt="Framed photo" fill className="object-cover" sizes="145px" />
          </div>

          {/* Soft ambient light behind collage */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(201,160,90,0.08) 0%, transparent 70%)",
              zIndex: 0,
            }}
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2">
        <div
          className="w-px h-10 origin-top"
          style={{
            background: "linear-gradient(to bottom, var(--muted), transparent)",
            animation: "float-a 2s ease-in-out infinite",
          }}
        />
        <span className="text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
          Scroll
        </span>
      </div>
    </section>
  )
}

/* ─── MARQUEE ───────────────────────────────────────────────────── */
function MarqueeStrip() {
  const items = [
    "Handcrafted Frames",
    "High-Grade Print",
    "Custom Frame — Upload Your Photo",
    "Free Delivery",
    "Sustainable Wood",
    "Artisan Crafted",
  ]
  const doubled = [...items, ...items]

  return (
    <div
      className="border-y border-[var(--border)] overflow-hidden py-4"
      style={{ background: "var(--surface)" }}
    >
      <div className="animate-marquee">
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="flex-shrink-0 px-8 text-[16px] font-light italic text-[var(--muted)] tracking-wide"
          >
            {item}
            <span className="text-[var(--gold)] mx-3">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ─── COLLECTION PREVIEW ────────────────────────────────────────── */
function ProductCard({ product }: { product: Product }) {
  const mrp = Math.round(product.price * 1.35 / 100) * 100
  const discount = Math.round(((mrp - product.price) / mrp) * 100)
  const rating = (4.1 + (parseInt(product.id) * 0.13) % 0.8).toFixed(1)

  return (
    <Link
      href={`/collection/${product.id}`}
      className="block rounded-2xl overflow-hidden transition-shadow hover:shadow-md"
      style={{
        background: "#fff",
        boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
        border: "1px solid #f0f0f0",
      }}
    >
      {/* Product image — square */}
      <div
        className="relative overflow-hidden"
        style={{ background: product.bg, aspectRatio: "1/1" }}
      >
        <Image
          src={product.imageUrls[0] ?? ""}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
        />
        {/* Frame border inset */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ boxShadow: `inset 0 0 0 6px ${product.borderColor}66` }}
        />
        {/* Discount badge */}
        <div
          className="absolute top-2 left-2 text-[11px] font-bold px-1.5 py-0.5 rounded-sm"
          style={{ background: "#388e3c", color: "#fff" }}
        >
          {discount}% off
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-[#666]">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-2.5">
        <p className="text-[13px] font-medium text-[#212121] leading-tight truncate mb-0.5">
          {product.name}
        </p>
        <p className="text-[11px] text-[#878787] truncate mb-0.5">
          {product.material}
        </p>
        <p className="text-[11px] text-[#878787] mb-1.5 leading-[1.4]" style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {product.description}
        </p>

        {/* Rating row */}
        <div className="flex items-center gap-1 mb-1.5">
          <span
            className="text-[11px] font-semibold text-white px-1 py-0.5 rounded-sm flex items-center gap-0.5 leading-none"
            style={{ background: "#388e3c" }}
          >
            {rating} ★
          </span>
        </div>

        {/* Price row */}
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-[15px] font-bold text-[#212121]">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <span className="text-[11px] text-[#878787] line-through">
            ₹{mrp.toLocaleString("en-IN")}
          </span>
        </div>

        {/* Free delivery */}
        <p className="text-[10px] mt-1" style={{ color: "#388e3c" }}>
          Free Delivery
        </p>
      </div>
    </Link>
  )
}

async function CollectionPreview() {
  const all = await getProducts()
  const featured = all.filter((p) => p.featured).slice(0, 4)

  return (
    <section className="px-3 md:px-12 py-16 md:py-24" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-14 px-1 md:px-0">
          <div>
            <p className="label mb-2 md:mb-4">Our Collection</p>
            <h2
              style={{ fontFamily: "var(--font-cormorant)" }}
              className="text-[clamp(28px,4.5vw,58px)] font-light leading-[1.1] tracking-tight text-[var(--ink)]"
            >
              Frames that{" "}
              <em className="italic text-[var(--gold)]">speak</em>
              <br className="hidden md:block" />
              {" "}without words
            </h2>
          </div>
          <Link
            href="/frames"
            className="text-[13px] uppercase tracking-[0.07em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors border-b border-[var(--border)] pb-0.5 self-start md:self-auto"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── CUSTOM FRAME CTA ──────────────────────────────────────────── */
function CustomFrameCTA() {
  const steps = [
    { n: "01", title: "Upload Your Photo", desc: "Any memory — a portrait, a travel shot, a cherished moment." },
    { n: "02", title: "Choose Your Frame", desc: "Pick from our range of premium hardwood frames in multiple sizes." },
    { n: "03", title: "We Craft & Deliver", desc: "Printed on high-grade paper, hand-framed, and shipped to your door." },
  ]
  return (
    <section className="px-6 md:px-12 py-16 md:py-24" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left: copy */}
          <div>
            <p className="label mb-5">Custom Framing</p>
            <h2
              style={{ fontFamily: "var(--font-cormorant)" }}
              className="text-[clamp(32px,4.5vw,58px)] font-light leading-[1.1] tracking-tight text-[var(--ink)] mb-6"
            >
              Your story,
              <br />
              <em className="italic text-[var(--gold)]">beautifully</em> framed
            </h2>
            <p className="text-[16px] text-[var(--muted)] leading-[1.75] mb-10 max-w-[400px]">
              Upload any photo and we'll frame it in premium hardwood — the perfect gift or the centrepiece your wall has been waiting for.
            </p>
            <Link
              href="/customize"
              className="inline-flex items-center gap-3 bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase px-8 py-4 rounded-full hover:opacity-70 transition-opacity"
            >
              Create Your Frame
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>

          {/* Right: 3 steps */}
          <div className="flex flex-col gap-6">
            {steps.map((s) => (
              <div key={s.n} className="flex gap-5 items-start">
                <span
                  style={{ fontFamily: "var(--font-cormorant)", color: "var(--gold)", flexShrink: 0 }}
                  className="text-[32px] font-light leading-none mt-0.5"
                >
                  {s.n}
                </span>
                <div>
                  <p className="text-[15px] font-medium text-[var(--ink)] mb-1">{s.title}</p>
                  <p className="text-[14px] text-[var(--muted)] leading-[1.6]">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── COLLECTION CTA ────────────────────────────────────────────── */
function CollectionCTA() {
  return (
    <section className="px-6 md:px-12 pb-16 md:pb-20" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto">
        <div
          className="rounded-2xl px-8 md:px-16 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <div>
            <p className="label mb-2">Religious · Room Aesthetics · Luxury · Travel · Quotes</p>
            <h3
              style={{ fontFamily: "var(--font-cormorant)" }}
              className="text-[clamp(22px,3vw,36px)] font-light leading-[1.15] tracking-tight text-[var(--ink)]"
            >
              Discover our full{" "}
              <em className="italic text-[var(--gold)]">collection</em>
            </h3>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link
              href="/collection"
              className="inline-flex items-center gap-2.5 bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.05em] uppercase px-7 py-3.5 rounded-full hover:opacity-70 transition-opacity"
            >
              Explore Collections
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── STORY / ABOUT ─────────────────────────────────────────────── */
function StorySection() {
  return (
    <section className="px-6 md:px-12 py-24" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Real photo frames */}
        <div className="relative h-[400px] md:h-[480px] flex items-center justify-center">
          {/* Main large frame */}
          <div
            className="absolute overflow-hidden rounded-[2px]"
            style={{
              width: 240, height: 300,
              border: "12px solid #C9A05A",
              boxShadow: "inset 0 0 0 3px rgba(255,255,255,0.3), 0 20px 60px rgba(44,40,37,0.18)",
              left: 24, top: 40, zIndex: 2,
            }}
          >
            <Image src="https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657582786-1_-_Primary.png" alt="Handcrafted frame" fill className="object-cover" sizes="240px" />
          </div>
          {/* Secondary frame */}
          <div
            className="float-b absolute overflow-hidden rounded-[2px]"
            style={{
              width: 180, height: 225,
              border: "10px solid #D2CADE",
              boxShadow: "inset 0 0 0 3px rgba(255,255,255,0.25), 0 14px 40px rgba(44,40,37,0.14)",
              right: 16, bottom: 24, zIndex: 1,
            }}
          >
            <Image src="https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657596391-1_-_Primary.png" alt="Frame detail" fill className="object-cover" sizes="180px" />
          </div>
          {/* Gold accent line */}
          <div
            className="absolute right-4 top-1/2 -translate-y-1/2"
            style={{ width: 1, height: 80, background: "var(--gold)", opacity: 0.6 }}
          />
        </div>

        {/* Text */}
        <div>
          <p className="label mb-4">Our Craft</p>
          <h2
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(36px,4vw,54px)] font-light leading-[1.1] tracking-tight text-[var(--ink)] mb-6"
          >
            Where <em className="italic text-[var(--gold)]">art</em>
            <br />
            meets purpose
          </h2>
          <p className="text-[15px] text-[var(--muted)] leading-[1.78] mb-10 max-w-[460px]">
            Every frame we craft begins with a simple belief: the moments that
            matter most deserve to be seen. We source the finest woods,
            hand-press each joint, and finish every edge by hand in our
            Coimbatore studio.
          </p>

          <ul className="flex flex-col gap-7">
            {[
              {
                title: "Handcrafted in Coimbatore",
                desc: "Each frame passes through 12 steps of hand finishing before it leaves our studio.",
              },
              {
                title: "High-Grade Print",
                desc: "Every frame comes with a premium quality print — rich colour and sharp detail, printed to last.",
              },
              {
                title: "Custom Sizing",
                desc: "Personalised frame sizing to your exact dimensions — coming soon.",
                soon: true,
              },
            ].map(({ title, desc, soon }: { title: string; desc: string; soon?: boolean }) => (
              <li key={title} className="flex gap-4 items-start">
                <span
                  className="mt-2 flex-shrink-0 rounded-full"
                  style={{ width: 6, height: 6, background: soon ? "var(--muted)" : "var(--gold)" }}
                />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <strong className="text-[14px] font-medium text-[var(--ink)]">
                      {title}
                    </strong>
                    {soon && (
                      <span className="text-[10px] uppercase tracking-[0.08em] font-semibold px-1.5 py-0.5 rounded-full" style={{ background: "var(--gold)", color: "#fff", opacity: 0.85 }}>
                        Soon
                      </span>
                    )}
                  </div>
                  <span className="text-[13px] text-[var(--muted)] leading-[1.7]">
                    {desc}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ─── GALLERY ───────────────────────────────────────────────────── */
const GALLERY_FRAMES = [
  { w: 220, mw: 148, h: 285, mh: 192, border: "#C9A05A", img: "https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657605218-1_-_Primary.png", mt: 0, mmt: 0 },
  { w: 185, mw: 124, h: 230, mh: 158, border: "#C4D0BF", img: "https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657613633-1_-_Primary.png", mt: 24, mmt: 16 },
  { w: 240, mw: 160, h: 310, mh: 210, border: "#D2CADE", img: "https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657623350-1_-_Primary.png", mt: 0, mmt: 0 },
  { w: 200, mw: 136, h: 255, mh: 172, border: "#C5D5E0", img: "https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657446679-1_-_Primary.png", mt: 32, mmt: 20 },
  { w: 185, mw: 124, h: 230, mh: 158, border: "#EDD9A3", img: "https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657521358-1_-_Primary.png", mt: 8, mmt: 4 },
  { w: 215, mw: 144, h: 275, mh: 185, border: "#5C4028", img: "https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796657588704-1_-_Primary.png", mt: 0, mmt: 0 },
]

function GallerySection() {
  return (
    <section className="py-12 md:py-24" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8 md:mb-12">
        <p className="label mb-3 md:mb-4">Frame Gallery</p>
        <div className="flex items-end justify-between gap-4">
          <h2
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(28px,4vw,52px)] font-light leading-[1.1] tracking-tight text-[var(--ink)]"
          >
            Stories{" "}
            <em className="italic text-[var(--gold)]">already</em> framed
          </h2>
          <span className="md:hidden text-[11px] text-[var(--muted)] flex items-center gap-1 pb-1 whitespace-nowrap">
            swipe
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
              <path d="M1 5h13M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>

      {/* Mobile: smaller frames, tighter gap */}
      <div
        className="gallery-scroll flex gap-3 md:gap-5 pl-12 pr-4 md:px-12 pb-4"
        style={{ scrollSnapType: "x mandatory", scrollPaddingLeft: "3rem" }}
      >
        {GALLERY_FRAMES.map((f, i) => (
          <div
            key={i}
            className="flex-shrink-0 relative overflow-hidden rounded-[2px]"
            style={{
              width: `clamp(${f.mw}px, ${Math.round(f.mw / 375 * 100)}vw, ${f.w}px)`,
              height: `clamp(${f.mh}px, ${Math.round(f.mh / 375 * 100)}vw, ${f.h}px)`,
              marginTop: `clamp(${f.mmt}px, ${Math.round(f.mmt / 375 * 100)}vw, ${f.mt}px)`,
              border: `clamp(8px, 2vw, 12px) solid ${f.border}`,
              boxShadow: `inset 0 0 0 2px rgba(255,255,255,0.3), 0 8px 30px rgba(44,40,37,0.12)`,
              scrollSnapAlign: "start",
            }}
          >
            <Image
              src={f.img}
              alt={`Framed story ${i + 1}`}
              fill
              className="object-cover"
              sizes={`(max-width: 768px) ${f.mw}px, ${f.w}px`}
            />
          </div>
        ))}
      </div>

      {/* Mobile scroll dots */}
      <div className="flex md:hidden justify-center gap-1.5 mt-5">
        {GALLERY_FRAMES.map((_, i) => (
          <span
            key={i}
            className="rounded-full transition-all"
            style={{
              width: i === 0 ? 16 : 5,
              height: 5,
              background: i === 0 ? "var(--gold)" : "var(--border)",
            }}
          />
        ))}
      </div>
    </section>
  )
}

/* ─── PROCESS ───────────────────────────────────────────────────── */
function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Pick your frame",
      desc: "Browse our collection of handcrafted frames. Each one is made with premium wood and comes with a high-grade print — just find the one that speaks to you.",
    },
    {
      num: "02",
      title: "Place your order",
      desc: "Add to cart and check out in seconds. We accept UPI, card, and cash on delivery. Your order is confirmed instantly.",
    },
    {
      num: "03",
      title: "Delivered to your door",
      desc: "We carefully pack and ship your frame. Arrives within 2–3 days, ready to hang straight from the box.",
    },
  ]

  return (
    <section className="px-6 md:px-12 py-24" style={{ background: "var(--surface-2)" }}>
      <div className="max-w-7xl mx-auto">
        <p className="label mb-4">How It Works</p>
        <h2
          style={{ fontFamily: "var(--font-cormorant)" }}
          className="text-[clamp(32px,4vw,52px)] font-light leading-[1.1] tracking-tight text-[var(--ink)] mb-16"
        >
          Simple as
          <br />
          <em className="italic text-[var(--gold)]">one, two, three</em>
        </h2>

        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
          {steps.map(({ num, title, desc }) => (
            <div key={num}>
              <div
                style={{ fontFamily: "var(--font-cormorant)" }}
                className="text-[64px] font-light leading-none text-[var(--gold)] opacity-40 mb-5"
              >
                {num}
              </div>
              <h3
                style={{ fontFamily: "var(--font-cormorant)" }}
                className="text-[26px] font-normal text-[var(--ink)] mb-3"
              >
                {title}
              </h3>
              <p className="text-[14px] text-[var(--muted)] leading-[1.78]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── TESTIMONIAL ───────────────────────────────────────────────── */
function TestimonialSection() {
  return (
    <section
      className="px-6 md:px-12 py-24 text-center"
      style={{ background: "var(--ink)" }}
    >
      <div className="max-w-3xl mx-auto">
        <blockquote
          style={{ fontFamily: "var(--font-cormorant)" }}
          className="text-[clamp(26px,4vw,46px)] font-light italic leading-[1.3] text-[var(--bg)] mb-10"
        >
          "The Radha Krishna frame looks absolutely stunning on our living room
          wall — the golden tones are breathtaking in person and it arrived
          beautifully packed. Worth every rupee."
        </blockquote>
        <div
          className="w-10 h-px mx-auto mb-5"
          style={{ background: "var(--gold)" }}
        />
        <p className="text-[12px] uppercase tracking-[0.12em] text-[rgba(250,249,246,0.45)]">
          Meera R. — Coimbatore
        </p>
      </div>
    </section>
  )
}

/* ─── EDITORIAL CTA ─────────────────────────────────────────────── */
function CTASection() {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--ink)" }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 min-h-[520px]">
        {/* Photo side */}
        <div className="relative min-h-[360px] md:min-h-0">
          <Image
            src="https://wyi9exg70taaq7ju.public.blob.vercel-storage.com/products/1796634700531-26.webp"
            alt="Radha Krishna frame on wall"
            fill
            className="object-cover opacity-70"
            style={{ objectPosition: "65% 30%" }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Soft gradient overlay blending into ink bg */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to right, transparent 60%, var(--ink) 100%)",
            }}
          />
        </div>

        {/* Text side */}
        <div className="flex flex-col justify-center px-10 md:px-16 py-16 md:py-24">
          <p className="text-[11px] uppercase tracking-[0.14em] mb-6" style={{ color: "var(--gold)" }}>
            Begin your collection
          </p>
          <h2
            style={{ fontFamily: "var(--font-cormorant)", color: "var(--bg)" }}
            className="text-[clamp(38px,4.5vw,62px)] font-light leading-[1.1] tracking-tight mb-8"
          >
            Every wall
            <br />
            tells a{" "}
            <em className="italic" style={{ color: "var(--gold)" }}>story</em>
          </h2>
          <p className="text-[15px] leading-[1.78] mb-10 max-w-[380px]" style={{ color: "rgba(250,249,246,0.6)" }}>
            Each frame in our collection is handcrafted in Coimbatore with
            premium woods with high-grade prints — ready to ship to your door.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/collection"
              className="text-[13px] font-medium tracking-[0.05em] uppercase px-7 py-4 rounded-full transition-all hover:opacity-80"
              style={{ background: "var(--gold)", color: "var(--ink)" }}
            >
              Shop Frames
            </Link>
            <Link
              href="/about"
              className="text-[13px] tracking-[0.05em] uppercase px-7 py-4 rounded-full border transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
              style={{ borderColor: "rgba(250,249,246,0.25)", color: "rgba(250,249,246,0.6)" }}
            >
              Our Story
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 mt-12">
            {["Free Shipping", "2–3 Day Delivery", "Handcrafted"].map((badge) => (
              <div key={badge} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full" style={{ background: "var(--gold)" }} />
                <span className="text-[11px] uppercase tracking-[0.09em]" style={{ color: "rgba(250,249,246,0.45)" }}>
                  {badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── PAGE ──────────────────────────────────────────────────────── */
export default async function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <CollectionPreview />
      <CustomFrameCTA />
      <CollectionCTA />
      <StorySection />
      <GallerySection />
      <ProcessSection />
      <TestimonialSection />
      <CTASection />
    </>
  )
}
