import { NextRequest, NextResponse } from "next/server"

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json()

    if (password !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Invalid password." }, { status: 401 })
    }

    const res = NextResponse.json({ success: true })
    res.cookies.set("sf_admin_session", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
    })
    return res
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
}

export async function DELETE() {
  const res = NextResponse.json({ success: true })
  res.cookies.set("sf_admin_session", "", { maxAge: 0, path: "/" })
  return res
}
