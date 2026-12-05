"use client"

import { useState, FormEvent } from "react"

type Status = "idle" | "loading" | "success" | "error"

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    frameType: "",
    subject: "",
    message: "",
  })
  const [status, setStatus] = useState<Status>("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setErrorMsg("Please fill in name, email and message.")
      return
    }
    setErrorMsg("")
    setStatus("loading")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setStatus("success")
        setForm({ name: "", email: "", frameType: "", subject: "", message: "" })
      } else {
        throw new Error(data.error || "Something went wrong")
      }
    } catch (err: unknown) {
      setStatus("error")
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    }
  }

  const inputClass =
    "w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"

  return (
    <>
      {/* Header */}
      <section className="px-6 md:px-12 pt-16 pb-16 border-b border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="label mb-4">Get in Touch</p>
          <h1
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(42px,5vw,72px)] font-light leading-[1.08] tracking-tight text-[var(--ink)]"
          >
            Let&apos;s talk about{" "}
            <em className="italic text-[var(--gold)]">your frame</em>
          </h1>
        </div>
      </section>

      {/* Main */}
      <section className="px-6 md:px-12 py-20" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <p className="text-[15px] text-[var(--muted)] leading-[1.78] mb-10 max-w-[400px]">
              Whether you have a question about an existing order, need help choosing the right frame, or want to place a fully custom commission — we&apos;re here.
            </p>

            <div className="flex flex-col gap-8">
              {[
                {
                  heading: "Studio Address",
                  lines: ["12, Craft Lane, Peelamedu", "Coimbatore, Tamil Nadu 641004"],
                },
                {
                  heading: "Email Us",
                  lines: ["hello@storyframes.in", "orders@storyframes.in"],
                },
                {
                  heading: "Call Us",
                  lines: ["+91 98765 43210", "Mon – Sat, 9 am – 6 pm"],
                },
              ].map(({ heading, lines }) => (
                <div key={heading}>
                  <h3 className="text-[11px] uppercase tracking-[0.12em] text-[var(--muted)] font-medium mb-2">
                    {heading}
                  </h3>
                  {lines.map((l) => (
                    <p key={l} className="text-[14px] text-[var(--ink)] leading-[1.7]">
                      {l}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Response time */}
            <div
              className="mt-12 p-5 rounded-xl border border-[var(--border)]"
              style={{ background: "var(--surface)" }}
            >
              <p className="text-[13px] text-[var(--muted)] leading-[1.7]">
                <span className="font-medium text-[var(--ink)]">Typical response time:</span>{" "}
                We reply within 4 business hours during studio hours. Custom order
                enquiries are responded to within 1 business day.
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            {status === "success" ? (
              <div className="text-center py-16">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: "var(--surface)", border: "2px solid var(--gold)" }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A05A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h2
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  className="text-[32px] font-light text-[var(--ink)] mb-3"
                >
                  Message received!
                </h2>
                <p className="text-[14px] text-[var(--muted)]">
                  We&apos;ll be in touch within one business day.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-8 text-[13px] uppercase tracking-[0.07em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors border-b border-[var(--border)] pb-px"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <div className="grid grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium">
                    Frame Type (optional)
                  </label>
                  <select
                    name="frameType"
                    value={form.frameType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select a frame type…</option>
                    <option>Golden Hour (Maple · Gold)</option>
                    <option>Forest Edge (Walnut · Matte)</option>
                    <option>Soft Reverie (Ash · Ivory)</option>
                    <option>Midnight Loft (Ebony · Obsidian)</option>
                    <option>Custom Commission</option>
                    <option>Other / Not Sure</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your artwork, dimensions, or any questions…"
                    rows={5}
                    className={`${inputClass} resize-none`}
                    required
                  />
                </div>

                {errorMsg && (
                  <p className="text-[13px] text-red-500">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase px-7 py-4 rounded-full hover:opacity-70 transition-opacity disabled:opacity-50 self-start"
                >
                  {status === "loading" ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-20 border-t border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="max-w-4xl mx-auto">
          <p className="label mb-4">Common Questions</p>
          <h2
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(28px,3.5vw,46px)] font-light leading-[1.1] tracking-tight text-[var(--ink)] mb-12"
          >
            Quick <em className="italic text-[var(--gold)]">answers</em>
          </h2>
          <div className="flex flex-col gap-8">
            {[
              { q: "How long does delivery take?", a: "Orders are delivered within 1–2 days. Custom sizing options are coming soon." },
              { q: "Do you ship outside India?", a: "Currently we ship within India only. International shipping is coming soon — join our mailing list to be notified." },
              { q: "Can I send my own artwork to be framed?", a: "Yes. You can mail the original to our studio address, or upload a high-resolution digital file and we'll print it in-house on archival paper." },
              { q: "What sizes do you offer?", a: "We cut every frame to order, so any size is possible. Common sizes range from 4×6 inches to 24×36 inches." },
            ].map(({ q, a }) => (
              <div key={q} className="border-b border-[var(--border)] pb-8">
                <h3
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  className="text-[20px] font-normal text-[var(--ink)] mb-3"
                >
                  {q}
                </h3>
                <p className="text-[14px] text-[var(--muted)] leading-[1.78]">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
