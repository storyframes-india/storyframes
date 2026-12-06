import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Cancellation Policy — StoryFrames",
  description: "StoryFrames cancellation and return policy.",
}

export default function CancellationPage() {
  return (
    <div style={{ background: "var(--bg)" }} className="min-h-screen">
      <section className="px-6 md:px-12 py-16 border-b border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="max-w-3xl mx-auto">
          <p className="label mb-4">Legal</p>
          <h1
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(36px,4vw,54px)] font-light leading-[1.06] tracking-tight text-[var(--ink)] mb-4"
          >
            Cancellation Policy
          </h1>
          <p className="text-[14px] text-[var(--muted)]">Last updated December 2026</p>
        </div>
      </section>

      <section className="px-6 md:px-12 py-16">
        <div className="max-w-3xl mx-auto">

          <Section title="Cancellations">
            <p>
              You may cancel your order at any time <strong>before it is shipped</strong>.
              To cancel, contact us through our{" "}
              <Link href="/contact" className="text-[var(--gold)] hover:underline">
                contact page
              </Link>{" "}
              with your order number. Once we confirm the cancellation, a full refund
              will be processed to your original payment method within 5–7 business days.
            </p>
            <p className="mt-3">
              Once an order has been shipped, it cannot be cancelled. Please ensure your
              delivery address is correct before placing the order.
            </p>
          </Section>

          <Section title="Returns">
            <p>
              We do not accept returns for change of mind or buyer&apos;s remorse.
            </p>
            <p className="mt-3">
              Returns are accepted <strong>only</strong> if the product arrives damaged or broken.
              To raise a return request:
            </p>
            <ol>
              <li>
                Contact us via the phone number listed on our{" "}
                <Link href="/contact" className="text-[var(--gold)] hover:underline">
                  contact page
                </Link>
                .
              </li>
              <li>Send clear photos of the damaged product and packaging to the same number.</li>
              <li>We will review the images and confirm whether the return is accepted.</li>
            </ol>
            <p className="mt-3">
              Return requests must be raised within <strong>3 days of delivery</strong>.
              Requests raised after 3 days will not be considered.
            </p>
          </Section>

          <Section title="Conditions for Return">
            <ul>
              <li>The product must be in its original packaging.</li>
              <li>The damage must be present on delivery — damage due to misuse or accidents after delivery is not covered.</li>
              <li>Clear photographs showing the damage must be shared via the contact number before a return is approved.</li>
            </ul>
          </Section>

          <Section title="Refunds">
            <p>
              For approved cancellations (before shipping), a full refund is issued within
              5–7 business days to the original payment method.
            </p>
            <p className="mt-3">
              For approved returns (damaged product), a refund or replacement will be offered
              after we receive and inspect the returned item. Refunds are processed within
              5–7 business days of receiving the return.
            </p>
          </Section>

          <Section title="Contact Us">
            <p>
              For cancellations or return queries, please reach us through our{" "}
              <Link href="/contact" className="text-[var(--gold)] hover:underline">
                contact page
              </Link>
              . Include your order number for faster resolution.
            </p>
          </Section>
        </div>
      </section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2
        style={{ fontFamily: "var(--font-cormorant)" }}
        className="text-[24px] font-normal text-[var(--ink)] mb-3 pb-2 border-b border-[var(--border)]"
      >
        {title}
      </h2>
      <div className="text-[15px] text-[var(--muted)] leading-[1.78] [&_ol]:list-decimal [&_ol]:ml-5 [&_ol]:mt-2 [&_ol]:space-y-2 [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:mt-2 [&_ul]:space-y-1">{children}</div>
    </div>
  )
}
