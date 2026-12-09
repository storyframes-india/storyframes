import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url")
  const filename = req.nextUrl.searchParams.get("name") ?? "photo.jpg"
  if (!url) return new NextResponse("Missing url", { status: 400 })

  try {
    const res = await fetch(url)
    if (!res.ok) return new NextResponse("Fetch failed", { status: 502 })
    const buffer = await res.arrayBuffer()
    const contentType = res.headers.get("Content-Type") ?? "image/jpeg"
    return new NextResponse(buffer, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    })
  } catch {
    return new NextResponse("Error", { status: 500 })
  }
}
