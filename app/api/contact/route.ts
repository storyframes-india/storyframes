import { NextRequest, NextResponse } from "next/server"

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

    // In production: send email via Resend / Nodemailer / SES here.
    // For now we log and return success.
    console.log("[StoryFrames] Contact form submission:", {
      name: name.trim(),
      email: email.trim(),
      frameType: body.frameType || "Not specified",
      subject: body.subject || "General enquiry",
      messagePreview: message.trim().slice(0, 80),
      receivedAt: new Date().toISOString(),
    })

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
