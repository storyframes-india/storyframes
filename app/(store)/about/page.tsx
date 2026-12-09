import Link from "next/link"
import Image from "next/image"

function FrameArt({
  width, height, borderColor = "#C9A05A", artGradient,
  className = "", style = {}, children,
}: {
  width: number; height: number; borderColor?: string; artGradient: string;
  className?: string; style?: React.CSSProperties; children?: React.ReactNode;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1px] ${className}`}
      style={{ width, height, border: `12px solid ${borderColor}`, boxShadow: `inset 0 0 0 4px rgba(255,255,255,0.3), 0 16px 50px rgba(44,40,37,0.16)`, ...style }}
    >
      <div className="absolute inset-0" style={{ background: artGradient }} />
      <div className="absolute" style={{ top: "12%", left: "15%", width: "70%", height: "55%", background: "radial-gradient(ellipse, rgba(255,255,255,0.28) 0%, transparent 70%)" }} />
      {children}
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 md:px-12 pt-16 pb-20 relative overflow-hidden" style={{ background: "var(--surface)" }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 60% at 80% 50%, #EDD5C8 0%, transparent 60%), radial-gradient(ellipse 40% 50% at 10% 60%, #D2CADE 0%, transparent 55%)", opacity: 0.5 }}
        />
        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center min-h-[460px]">
          <div>
            <p className="label mb-5">Our Story</p>
            <h1
              style={{ fontFamily: "var(--font-cormorant)" }}
              className="text-[clamp(44px,6vw,80px)] font-light leading-[1.08] tracking-tight text-[var(--ink)] mb-7"
            >
              We frame the
              <br />
              <em className="italic text-[var(--gold)]">moments</em>
              <br />
              that matter
            </h1>
            <p className="text-[16px] text-[var(--muted)] leading-[1.78] max-w-[420px]">
              StoryFrames was born from a belief that great art — and every memory that feels like art — deserves a home worthy of it.
            </p>
          </div>
          <div className="relative h-[380px] flex items-center justify-center overflow-hidden">
            <FrameArt width={240} height={300} borderColor="#C9A05A" artGradient="linear-gradient(155deg,#EED0A8,#D4A878 30%,#B8C0A0 60%,#D2CADE)" className="absolute" style={{ left: 20, top: 30, zIndex: 2 }}>
              <Image src="https://picsum.photos/seed/about-story1/480/600" alt="Handcrafted frame studio" fill className="object-cover" sizes="240px" />
            </FrameArt>
            <FrameArt width={160} height={200} borderColor="#D2CADE" artGradient="linear-gradient(135deg,#D2CADE,#C0B0D0 50%,#B8A8C4)" className="float-b absolute" style={{ right: 10, bottom: 20, zIndex: 1 }}>
              <Image src="https://picsum.photos/seed/about-story2/320/400" alt="Frame craft detail" fill className="object-cover" sizes="160px" />
            </FrameArt>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="px-6 md:px-12 py-24" style={{ background: "var(--bg)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="label mb-5">Our Mission</p>
          <blockquote
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(26px,3.5vw,44px)] font-light italic leading-[1.3] text-[var(--ink)]"
          >
            &ldquo;To bring the gallery experience home — one handcrafted frame at a time.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 md:px-12 py-24" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="label mb-4">What We Stand For</p>
          <h2
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(32px,4vw,52px)] font-light leading-[1.1] tracking-tight text-[var(--ink)] mb-14"
          >
            Craft, care &{" "}
            <em className="italic text-[var(--gold)]">intention</em>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { emoji: "🪵", title: "Sustainably Sourced", desc: "All our wood comes from certified sustainable forests in South India. We work with local mills who share our values." },
              { emoji: "✋", title: "Truly Handcrafted", desc: "Every joint is hand-pressed. Every surface is hand-finished. No shortcuts, no compromise on the 12-step process." },
              { emoji: "🖨️", title: "High-Grade Prints", desc: "Every frame comes paired with a premium quality print — rich colour, sharp detail, built to last." },
              { emoji: "📐", title: "Custom Sizing", desc: "Personalised sizing to your exact dimensions — we're setting this up and it'll be ready soon.", soon: true },
              { emoji: "🌿", title: "Zero Waste Studio", desc: "Wood offcuts become packaging. Sawdust becomes fuel. We track waste and reduce it every year." },
              { emoji: "🤝", title: "Community First", desc: "We employ 14 artisans from Coimbatore's woodworking community and pay above-market wages." },
            ].map(({ emoji, title, desc, soon }: { emoji: string; title: string; desc: string; soon?: boolean }) => (
              <div
                key={title}
                className="p-6 rounded-xl border transition-colors duration-300"
                style={{
                  background: "var(--bg)",
                  borderColor: soon ? "var(--border)" : "var(--border)",
                  opacity: soon ? 0.75 : 1,
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-2xl">{emoji}</span>
                  {soon && (
                    <span className="text-[10px] uppercase tracking-[0.08em] font-semibold px-2 py-0.5 rounded-full" style={{ background: "var(--gold)", color: "#fff" }}>
                      Coming Soon
                    </span>
                  )}
                </div>
                <h3
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  className="text-[22px] font-normal text-[var(--ink)] mb-2"
                >
                  {title}
                </h3>
                <p className="text-[13px] text-[var(--muted)] leading-[1.78]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-6 md:px-12 py-24" style={{ background: "var(--surface-2)" }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="label mb-4">The Craft Process</p>
            <h2
              style={{ fontFamily: "var(--font-cormorant)" }}
              className="text-[clamp(32px,4vw,52px)] font-light leading-[1.1] tracking-tight text-[var(--ink)] mb-8"
            >
              12 steps from
              <br />
              <em className="italic text-[var(--gold)]">tree to wall</em>
            </h2>
            <ol className="flex flex-col gap-5">
              {[
                "Wood selection & moisture testing",
                "Kiln drying to stabilise grain",
                "Precision cutting on our workshop jigs",
                "Hand-shaping the molding profile",
                "First sand pass (100 grit)",
                "Second sand pass (220 grit)",
                "Stain or finish application",
                "Hand-rubbed protective coat",
                "Corner joining & clamp setting",
                "Print quality check & fitting",
                "Mat board cutting & fitting",
                "Final quality check & packaging",
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span
                    style={{ fontFamily: "var(--font-cormorant)" }}
                    className="text-[20px] font-light text-[var(--gold)] opacity-70 w-7 flex-shrink-0 leading-tight"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[14px] text-[var(--muted)] leading-[1.6]">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative h-[520px] flex items-center justify-center overflow-hidden">
            <FrameArt width={260} height={340} borderColor="#C9A05A" artGradient="linear-gradient(145deg,#C4D0BF,#A8BCAC 40%,#9BAAA4)" className="absolute" style={{ zIndex: 2 }}>
              <Image src="https://picsum.photos/seed/about-craft1/520/680" alt="Craftsman at work" fill className="object-cover" sizes="260px" />
            </FrameArt>
            <FrameArt width={180} height={230} borderColor="#EDD9A3" artGradient="linear-gradient(135deg,#EDD9A3,#C8A860 50%,#D0B870)" className="float-a absolute" style={{ right: 0, top: 20, zIndex: 1 }}>
              <Image src="https://picsum.photos/seed/about-craft2/360/460" alt="Frame wood detail" fill className="object-cover" sizes="180px" />
            </FrameArt>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-20 text-center" style={{ background: "var(--ink)" }}>
        <p
          style={{ fontFamily: "var(--font-cormorant)" }}
          className="text-[clamp(26px,4vw,46px)] font-light italic text-[var(--bg)] mb-8"
        >
          &ldquo;Ready to frame your story?&rdquo;
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/collection"
            className="bg-[var(--bg)] text-[var(--ink)] text-[13px] font-medium tracking-[0.04em] uppercase px-7 py-4 rounded-full hover:opacity-80 transition-opacity"
          >
            View Collection
          </Link>
          <Link
            href="/contact"
            className="border border-[rgba(250,249,246,0.3)] text-[var(--bg)] text-[13px] tracking-[0.04em] uppercase px-7 py-4 rounded-full hover:border-[rgba(250,249,246,0.7)] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  )
}
