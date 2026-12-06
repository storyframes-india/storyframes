import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Terms & Conditions — StoryFrames",
  description: "The terms that apply when you shop at StoryFrames.",
}

export default function TermsPage() {
  return (
    <div style={{ background: "var(--bg)" }} className="min-h-screen">
      <section className="px-6 md:px-12 py-16 border-b border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="max-w-3xl mx-auto">
          <p className="label mb-4">Legal</p>
          <h1
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="text-[clamp(36px,4vw,54px)] font-light leading-[1.06] tracking-tight text-[var(--ink)] mb-4"
          >
            Terms &amp; Conditions
          </h1>
          <p className="text-[14px] text-[var(--muted)]">Last updated December 2026</p>
        </div>
      </section>

      <section className="px-6 md:px-12 py-16">
        <div className="max-w-3xl mx-auto prose-policy">
          <Section title="About Us">
            <p>
              StoryFrames is a handcrafted photo frame brand based in Coimbatore, Tamil Nadu, India.
              By placing an order on our website, you agree to these Terms &amp; Conditions.
            </p>
          </Section>

          <Section title="Products">
            <p>
              All product details, images, and specifications are shown on each product page.
              Product images are illustrative — colours may appear slightly different on screen
              due to monitor settings and lighting conditions during photography.
            </p>
          </Section>

          <Section title="Pricing and Availability">
            <p>
              All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes.
              We reserve the right to change prices without prior notice. If an item sells out
              before your order is confirmed, we will refund the full amount paid.
            </p>
          </Section>

          <Section title="Orders and Payment">
            <p>
              An order is confirmed once payment is successfully received. We accept payments
              through Razorpay, which supports credit/debit cards, UPI, net banking, and wallets.
              We do not store your card or bank details.
            </p>
            <p className="mt-3">
              We reserve the right to cancel orders with incorrect details or for items we are
              unable to supply, in which case a full refund will be issued.
            </p>
          </Section>

          <Section title="Shipping and Delivery">
            <p>
              We deliver across India. Delivery typically takes 1–2 business days within
              Coimbatore and 3–7 business days for other locations, subject to courier availability.
              Tracking details are shared after dispatch.
            </p>
          </Section>

          <Section title="Cancellations and Returns">
            <p>
              Please refer to our{" "}
              <Link href="/policies/cancellation" className="text-[var(--gold)] hover:underline">
                Cancellation Policy
              </Link>{" "}
              for full details on cancellations and returns.
            </p>
          </Section>

          <Section title="Intellectual Property">
            <p>
              All content on this website — including images, text, logos, and product designs —
              is the property of StoryFrames. Reproduction or use without written permission is not permitted.
            </p>
          </Section>

          <Section title="Limitation of Liability">
            <p>
              Our liability is limited to the amount paid for the product in question. We are not
              responsible for indirect, incidental, or consequential damages arising from the use
              of our products.
            </p>
          </Section>

          <Section title="Governing Law">
            <p>
              These terms are governed by the laws of India. Any disputes shall be subject to the
              jurisdiction of the courts in Coimbatore, Tamil Nadu.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              For questions about these Terms, reach us at our{" "}
              <Link href="/contact" className="text-[var(--gold)] hover:underline">
                contact page
              </Link>{" "}
              or call us on the number listed there.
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
      <div className="text-[15px] text-[var(--muted)] leading-[1.78]">{children}</div>
    </div>
  )
}
