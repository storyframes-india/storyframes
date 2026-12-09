import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  const cols = [
    {
      heading: "Shop",
      links: [
        { label: "All Frames", href: "/collection" },
        { label: "By Wood Type", href: "/collection" },
        { label: "Custom Order", href: "/contact" },
        { label: "Gift Cards", href: "/collection" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "Our Story", href: "/about" },
        { label: "Artisans", href: "/about" },
        { label: "Sustainability", href: "/about" },
        { label: "Press", href: "/contact" },
      ],
    },
    {
      heading: "Support",
      links: [
        { label: "Contact Us", href: "/contact" },
        { label: "Cancellation Policy", href: "/policies/cancellation" },
        { label: "Terms & Conditions", href: "/policies/terms" },
        { label: "Privacy Policy", href: "/policies/privacy" },
      ],
    },
  ]

  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)] px-6 md:px-12 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
          {/* Brand */}
          <div className="flex-shrink-0">
            <div className="mb-4">
              <Image
                src="/logo.png"
                alt="StoryFrames"
                width={1087}
                height={176}
                className="h-10 w-auto"
              />
            </div>
            <p
              style={{ fontFamily: "var(--font-cormorant)" }}
              className="italic text-[17px] text-[var(--muted)] leading-relaxed max-w-[200px]"
            >
              Every story deserves a frame.
            </p>
          </div>

          {/* Link columns */}
          <div className="flex flex-wrap gap-10 md:gap-14">
            {cols.map((col) => (
              <div key={col.heading}>
                <h4 className="text-[11px] uppercase tracking-[0.12em] text-[var(--muted)] font-medium mb-4">
                  {col.heading}
                </h4>
                <ul className="flex flex-col gap-3">
                  {col.links.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-[13px] text-[var(--ink)] hover:text-[var(--gold)] transition-colors duration-200"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--border)] gap-4">
          <p className="text-[12px] text-[var(--muted)]">
            © 2026 StoryFrames. Handcrafted with care in Coimbatore.
          </p>
          <div className="flex gap-6">
            {["Instagram", "Pinterest", "Twitter"].map((s) => (
              <Link
                key={s}
                href="#"
                className="text-[11px] uppercase tracking-[0.07em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors duration-200"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
