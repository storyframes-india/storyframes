import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

interface ContactPayload {
  name: string
  email: string
  frameType?: string
  subject?: string
  message: string
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(req: NextRequest) {
  try {
    const body: ContactPayload = await req.json()
    const { name, email, message } = body

    if (!name?.trim()) {
      return NextResponse.json({ success: false, error: "Name is required." }, { status: 400 })
    }
    if (!email?.trim() || !isValidEmail(email)) {
      return NextResponse.json({ success: false, error: "A valid email is required." }, { status: 400 })
    }
    if (!message?.trim()) {
      return NextResponse.json({ success: false, error: "Message is required." }, { status: 400 })
    }

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: "StoryFrames Contact <onboarding@resend.dev>",
        to: "storyframes.india@gmail.com",
        replyTo: email.trim(),
        subject: `New enquiry from ${name.trim()}${body.subject ? ` — ${body.subject}` : ""}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#2C2825">
            <h2 style="margin-bottom:4px">New Contact Form Submission</h2>
            <p style="color:#888;font-size:13px;margin-top:0">${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
            <table style="width:100%;border-collapse:collapse;margin:20px 0">
              <tr><td style="padding:8px 0;border-bottom:1px solid #eee;width:120px;color:#888;font-size:13px">Name</td><td style="padding:8px 0;border-bottom:1px solid #eee">${name.trim()}</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Email</td><td style="padding:8px 0;border-bottom:1px solid #eee"><a href="mailto:${email.trim()}" style="color:#C9933A">${email.trim()}</a></td></tr>
              ${body.frameType ? `<tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Frame type</td><td style="padding:8px 0;border-bottom:1px solid #eee">${body.frameType}</td></tr>` : ""}
              ${body.subject ? `<tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Subject</td><td style="padding:8px 0;border-bottom:1px solid #eee">${body.subject}</td></tr>` : ""}
            </table>
            <div style="background:#f9f8f6;border-radius:8px;padding:16px;white-space:pre-wrap;line-height:1.6">${message.trim()}</div>
            <p style="font-size:12px;color:#aaa;margin-top:24px">Reply directly to this email to respond to ${name.trim()}.</p>
          </div>
        `,
      })
    }

    return NextResponse.json(
      { success: true, message: "Thank you! We will reply within one business day." },
      { status: 200 }
    )
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 }
    )
  }
}
