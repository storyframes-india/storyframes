import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy — StoryFrames",
  description: "How StoryFrames handles your personal information.",
}

export default function PrivacyPage() {
  return (
    <div style={{ background: "var(--bg)" }} className="min-h-screen">
      <section className="px-6 md:px-12 py-16 border-b border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="max-w-3xl mx-auto">
          <p className="label mb-4">Legal</p>
          <h1
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(36px,4vw,54px)] font-light leading-[1.06] tracking-tight text-[var(--ink)] mb-4"
          >
            Privacy Policy
          </h1>
          <p className="text-[14px] text-[var(--muted)]">Last updated December 2026</p>
        </div>
      </section>

      <section className="px-6 md:px-12 py-16">
        <div className="max-w-3xl mx-auto">
          <Section title="What We Collect">
            <p>
              When you place an order, we collect your name, email address, phone number,
              and delivery address. Your cart is stored in your browser and is not sent
              to our servers until checkout.
            </p>
          </Section>

          <Section title="How We Use Your Information">
            <ul>
              <li>Processing and fulfilling your orders</li>
              <li>Sending order confirmation and delivery updates</li>
              <li>Responding to queries and support requests</li>
              <li>Meeting legal and accounting obligations</li>
            </ul>
          </Section>

          <Section title="Payments">
            <p>
              Online payments are processed securely through Razorpay. StoryFrames never sees,
              stores, or has access to your card numbers, UPI IDs, or bank account details.
              Razorpay is PCI-DSS compliant and handles all payment data directly.
            </p>
          </Section>

          <Section title="We Do Not Sell Your Data">
            <p>
              We do not sell, rent, or trade your personal information to any third party
              for marketing purposes.
            </p>
          </Section>

          <Section title="Who We Share It With">
            <p>
              We share your information only with service providers required to run our store:
            </p>
            <ul>
              <li>Payment gateway (Razorpay) — to process payments</li>
              <li>Courier partners — to deliver your order</li>
              <li>Email service — to send order confirmations</li>
              <li>Hosting provider — to serve the website</li>
            </ul>
            <p className="mt-3">
              We may also share information when required by law.
            </p>
          </Section>

          <Section title="Data Retention">
            <p>
              Order records and associated personal information are retained as long as
              required for legal and accounting purposes, typically 7 years as per Indian
              tax regulations.
            </p>
          </Section>

          <Section title="Your Rights">
            <p>
              You may request correction or deletion of your personal information at any time
              by contacting us through our{" "}
              <Link href="/contact" className="text-[var(--gold)] hover:underline">
                contact page
              </Link>
              .
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              We use a small number of essential cookies to keep your cart intact and remember
              your preferences. We do not use tracking or advertising cookies.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              For any privacy-related questions, reach us through our{" "}
              <Link href="/contact" className="text-[var(--gold)] hover:underline">
                contact page
              </Link>
              .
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
      <div className="text-[15px] text-[var(--muted)] leading-[1.78] [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:mt-2 [&_ul]:space-y-1">{children}</div>
    </div>
  )
}
