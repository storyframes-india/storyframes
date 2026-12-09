import { Resend } from "resend"

function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return null
  return new Resend(apiKey)
}

export async function sendOrderConfirmation(order: {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  items: { name: string; material: string; price: number; quantity: number }[]
  subtotal: number
}) {
  const resend = getResend()
  if (!resend) return // email not configured — skip silently

  const itemRows = order.items
    .map(
      (i) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #f0ede8;">${i.name}<br/><span style="font-size:12px;color:#888;">${i.material}</span></td>
          <td style="padding:8px 12px;border-bottom:1px solid #f0ede8;text-align:center;">${i.quantity}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #f0ede8;text-align:right;">₹${(i.price * i.quantity).toLocaleString("en-IN")}</td>
        </tr>`
    )
    .join("")

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#f7f5f2;font-family:'Helvetica Neue',Arial,sans-serif;">
  <div style="max-width:560px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 16px rgba(44,40,37,0.08);">
    <!-- Header -->
    <div style="background:#2C2825;padding:28px 32px;text-align:center;">
      <p style="margin:0;color:#C9A05A;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;">StoryFrames</p>
      <h1 style="margin:8px 0 0;color:#fff;font-weight:300;font-size:26px;">Order Confirmed</h1>
    </div>

    <!-- Body -->
    <div style="padding:32px;">
      <p style="color:#555;font-size:14px;line-height:1.7;margin:0 0 16px;">Hi ${order.name},</p>
      <p style="color:#555;font-size:14px;line-height:1.7;margin:0 0 24px;">
        Thank you for your order! We've received it and will deliver within <strong>1–2 days</strong>.
      </p>

      <!-- Order ID -->
      <div style="background:#faf9f6;border:1px solid #ede9e0;border-radius:8px;padding:14px 18px;margin-bottom:24px;">
        <span style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#999;">Order ID</span>
        <p style="margin:4px 0 0;font-size:14px;font-weight:600;color:#2C2825;">${order.id}</p>
      </div>

      <!-- Items -->
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <thead>
          <tr style="background:#faf9f6;">
            <th style="padding:8px 12px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#999;font-weight:500;">Item</th>
            <th style="padding:8px 12px;text-align:center;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#999;font-weight:500;">Qty</th>
            <th style="padding:8px 12px;text-align:right;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#999;font-weight:500;">Price</th>
          </tr>
        </thead>
        <tbody>${itemRows}</tbody>
      </table>

      <!-- Total -->
      <div style="display:flex;justify-content:space-between;padding:12px 12px;border-top:2px solid #2C2825;">
        <span style="font-size:14px;font-weight:600;color:#2C2825;">Total</span>
        <span style="font-size:14px;font-weight:600;color:#2C2825;">₹${order.subtotal.toLocaleString("en-IN")}</span>
      </div>

      <!-- Delivery address -->
      <div style="margin-top:24px;">
        <p style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#999;margin:0 0 6px;">Delivering to</p>
        <p style="font-size:14px;color:#2C2825;line-height:1.7;margin:0;">
          ${order.address}, ${order.city}${order.state ? ", " + order.state : ""} – ${order.pincode}<br/>
          ${order.phone}
        </p>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#faf9f6;border-top:1px solid #ede9e0;padding:20px 32px;text-align:center;">
      <p style="margin:0;font-size:12px;color:#aaa;">Questions? Email us at <a href="mailto:hello@storyframes.in" style="color:#C9A05A;">hello@storyframes.in</a></p>
      <p style="margin:6px 0 0;font-size:11px;color:#ccc;">StoryFrames · No. 12, Annai Indhara Nagar, Ondipudur, Coimbatore, TN 641016</p>
    </div>
  </div>
</body>
</html>`

  await resend.emails.send({
    from: "StoryFrames <orders@storyframes.in>",
    to: order.email,
    subject: `Order Confirmed – ${order.id} | StoryFrames`,
    html,
  })
}
