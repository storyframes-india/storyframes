"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: new (options: Record<string, any>) => { open(): void }
    fbq?: (...args: unknown[]) => void
  }
}

// Sizes from actual product chart (w × h in inches)
const SIZES = [
  { id: "12x18", w: 12, h: 18, label: "12×18", cm: "30×45 cm",  tag: "Popular", price: 1599 },
  { id: "10x12", w: 10, h: 12, label: "10×12", cm: "25×30 cm",  tag: "",        price: 1099 },
  { id: "10x15", w: 10, h: 15, label: "10×15", cm: "25×38 cm",  tag: "",        price: 1199 },
  { id: "12x15", w: 12, h: 15, label: "12×15", cm: "30×38 cm",  tag: "",        price: 1399 },
  { id: "10x8",  w: 10, h: 8,  label: "10×8",  cm: "25×20 cm",  tag: "",        price: 899 },
  { id: "12x8",  w: 12, h: 8,  label: "12×8",  cm: "30×20 cm",  tag: "",        price: 999 },
  { id: "6x8",   w: 6,  h: 8,  label: "6×8",   cm: "15×20 cm",  tag: "",        price: 799 },
  { id: "6x4",   w: 6,  h: 4,  label: "6×4",   cm: "15×10 cm",  tag: "Small",   price: 699 },
]

// Scale w×h to fit inside maxPx on the longest side
function scaledFrame(w: number, h: number, maxPx = 56) {
  const scale = maxPx / Math.max(w, h)
  return { fw: Math.round(w * scale), fh: Math.round(h * scale) }
}

type Step = 1 | 2 | 3 | "done"

const CONTACT_PHONE = "919361045774"

function DesignQueryContact() {
  return (
    <div className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <p className="text-[12px] text-[var(--muted)] leading-snug flex-1">
        Have queries about your design?
      </p>
      <div className="flex gap-2 flex-shrink-0">
        <a
          href={`https://wa.me/${CONTACT_PHONE}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-opacity hover:opacity-80"
          style={{ background: "#25D366", color: "#fff" }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.133.558 4.133 1.535 5.871L0 24l6.302-1.513A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.797 9.797 0 01-5.001-1.372l-.359-.214-3.72.892.924-3.619-.235-.372A9.797 9.797 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z"/>
          </svg>
          WhatsApp
        </a>
        <a
          href={`tel:+${CONTACT_PHONE}`}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-opacity hover:opacity-80"
          style={{ background: "var(--ink)", color: "var(--bg)" }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63 19.79 19.79 0 01.03 1 2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
          </svg>
          Call
        </a>
      </div>
    </div>
  )
}

export default function CustomizePage() {
  const [step, setStep] = useState<Step>(1)
  const [imageUrl, setImageUrl] = useState("")
  const [imagePreview, setImagePreview] = useState("")
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState("")
  const [selectedSize, setSelectedSize] = useState(SIZES[0]) // 12×18 default (most popular)
  const [message, setMessage] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [orderId, setOrderId] = useState("")
  const [prices, setPrices] = useState<Record<string, number>>({})
  const [imagePosition, setImagePosition] = useState({ x: 50, y: 50 })
  const [showDragHint, setShowDragHint] = useState(true)
  const [imageScale, setImageScale] = useState(1.0)
  const [frameChosen, setFrameChosen] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [custName, setCustName] = useState("")
  const [custEmail, setCustEmail] = useState("")
  const [custPhone, setCustPhone] = useState("")
  const [custAddress, setCustAddress] = useState("")
  const [custCity, setCustCity] = useState("")
  const [custState, setCustState] = useState("")
  const [custPincode, setCustPincode] = useState("")
  const [payError, setPayError] = useState("")

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.async = true
    document.body.appendChild(script)
    return () => { document.body.removeChild(script) }
  }, [])
  const [imgNatural, setImgNatural] = useState<{ w: number; h: number } | null>(null)

  useEffect(() => {
    fetch("/api/frame-prices").then(r => r.json()).then(setPrices).catch(() => {})
  }, [])

  const fileInputRef = useRef<HTMLInputElement>(null)
  const isDragging = useRef(false)
  const dragStart = useRef({ x: 0, y: 0 })
  const posStart = useRef({ x: 50, y: 50 })
  const frameRef = useRef<HTMLDivElement>(null)
  const imageScaleRef = useRef(1.0)
  const imgNaturalRef = useRef<{ w: number; h: number } | null>(null)
  const selectedSizeRef = useRef(SIZES[0])
  const pinchDist = useRef<number | null>(null)
  const scaleStart = useRef(1.0)

  const onPanStart = (cx: number, cy: number) => {
    isDragging.current = true
    dragStart.current = { x: cx, y: cy }
    posStart.current = { ...imagePosition }
    setShowDragHint(false)
  }
  const onPanMove = (cx: number, cy: number) => {
    if (!isDragging.current) return
    const dx = cx - dragStart.current.x
    const dy = cy - dragStart.current.y
    const scale = imageScaleRef.current
    const nat = imgNaturalRef.current
    const contW = frameRef.current?.clientWidth ?? 248
    const contH = frameRef.current?.clientHeight ?? 310
    const sz = selectedSizeRef.current
    const imgAsp = nat ? nat.w / nat.h : sz.w / sz.h
    const frameAsp = sz.w / sz.h
    const coverW = imgAsp > frameAsp ? imgAsp / frameAsp : 1
    const coverH = imgAsp < frameAsp ? frameAsp / imgAsp : 1
    const ovW = Math.max(1, (coverW * scale - 1) * contW)
    const ovH = Math.max(1, (coverH * scale - 1) * contH)
    setImagePosition({
      x: Math.max(0, Math.min(100, posStart.current.x - dx * 100 / ovW)),
      y: Math.max(0, Math.min(100, posStart.current.y - dy * 100 / ovH)),
    })
  }
  const onPanEnd = () => { isDragging.current = false }

  const applyScale = (next: number) => {
    const clamped = Math.max(1.0, Math.min(4.0, next))
    imageScaleRef.current = clamped
    setImageScale(clamped)
  }

  useEffect(() => {
    const el = frameRef.current
    if (!el || !imagePreview) return
    const handler = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      applyScale(Math.round((imageScaleRef.current + (e.deltaY > 0 ? -0.1 : 0.1)) * 10) / 10)
    }
    el.addEventListener("wheel", handler, { passive: false })
    return () => el.removeEventListener("wheel", handler)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, imagePreview])

  const getPrice = (id: string, fallback: number) => prices[id] ?? fallback

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setUploadError("Please upload an image (JPG, PNG, WebP, etc.)")
      return
    }
    setUploadError("")
    setUploading(true)
    setUploadProgress(0)
    setImagePreview(URL.createObjectURL(file))
    setImagePosition({ x: 50, y: 50 })
    imageScaleRef.current = 1.0
    setImageScale(1.0)
    imgNaturalRef.current = null
    setImgNatural(null)
    setShowDragHint(true)

    const fd = new FormData()
    fd.append("file", file)
    const xhr = new XMLHttpRequest()
    xhr.open("POST", "/api/upload")
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setUploadProgress(Math.round((e.loaded / e.total) * 100))
    }
    xhr.onload = () => {
      setUploading(false)
      setUploadProgress(0)
      try {
        const data = JSON.parse(xhr.responseText)
        if (data.url) {
          setImageUrl(data.url)
          setStep(2)
          if (window.fbq) window.fbq("track", "ViewContent", { content_name: "Custom Frame", content_type: "product", currency: "INR" })
        } else {
          setUploadError(data.error || `Upload failed (${xhr.status}). Please try again.`)
          setImagePreview("")
        }
      } catch {
        setUploadError(`Upload failed (${xhr.status}). Please try again.`)
        setImagePreview("")
      }
    }
    xhr.onerror = () => {
      setUploading(false)
      setUploadProgress(0)
      setUploadError("Network error — check your connection and try again.")
      setImagePreview("")
    }
    xhr.ontimeout = () => {
      setUploading(false)
      setUploadProgress(0)
      setUploadError("Upload timed out. The file may be too large or your connection too slow.")
      setImagePreview("")
    }
    xhr.timeout = 300000
    xhr.send(fd)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleSubmit = async () => {
    if (!custName.trim() || !custEmail.trim() || !custPhone.trim() || !custAddress.trim() || !custCity.trim() || !custState.trim() || !custPincode.trim()) {
      setPayError("Please fill in all required fields.")
      return
    }
    setPayError("")
    setSubmitting(true)
    try {
      const amount = getPrice(selectedSize.id, selectedSize.price)
      const rzpRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      })
      const rzpData = await rzpRes.json()
      if (!rzpRes.ok) { setPayError(rzpData.error || "Payment initialisation failed."); setSubmitting(false); return }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: rzpData.amount,
        currency: "INR",
        name: "StoryFrames",
        description: `Custom Frame ${selectedSize.label} in`,
        image: "https://www.storyframes.in/icon.png",
        order_id: rzpData.orderId,
        prefill: { name: custName, email: custEmail, contact: custPhone },
        theme: { color: "#C9A05A" },
        handler: async (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...response,
              orderData: {
                name: custName,
                email: custEmail,
                phone: custPhone,
                address: custAddress,
                city: custCity,
                state: custState,
                pincode: custPincode,
                imageUrl,
                frameStyle: `${selectedSize.label} inches (${selectedSize.cm})`,
                frameW: selectedSize.w,
                frameH: selectedSize.h,
                imagePosition,
                imageScale,
                quote: message,
                amount,
                paymentMethod: "online",
                type: "custom",
              },
            }),
          })
          const verifyData = await verifyRes.json()
          if (!verifyRes.ok) { setPayError(verifyData.error || "Payment verification failed."); setSubmitting(false); return }
          if (window.fbq) window.fbq("track", "Purchase", { value: amount, currency: "INR", content_name: "Custom Frame", content_ids: [selectedSize.id] })
          setOrderId(verifyData.orderId)
          setStep("done")
          setSubmitting(false)
        },
        modal: { ondismiss: () => setSubmitting(false) },
      }

      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch {
      setPayError("Something went wrong. Please try again.")
      setSubmitting(false)
    }
  }

  // Pre-compute image rendering params to avoid IIFE inside JSX
  const imgAsp = imgNatural ? imgNatural.w / imgNatural.h : selectedSize.w / selectedSize.h
  const _frameAsp = selectedSize.w / selectedSize.h
  const photoCoverW = imgAsp > _frameAsp ? imgAsp / _frameAsp : 1
  const photoCoverH = imgAsp < _frameAsp ? _frameAsp / imgAsp : 1
  const photoRw = photoCoverW * imageScale
  const photoRh = photoCoverH * imageScale
  const photoLp = -(photoRw - 1) * imagePosition.x
  const photoTp = -(photoRh - 1) * imagePosition.y

  if (step === "done") {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-6 text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "var(--gold)" }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
        </div>
        <div>
          <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-[32px] font-light text-[var(--ink)] mb-2">
            Order Confirmed!
          </h2>
          <p className="text-[14px] text-[var(--muted)] max-w-sm leading-relaxed">
            We&apos;ll handcraft your custom frame and it will reach your home within 2–3 days.
            <br /><br />Order ID: <span className="text-[var(--ink)] font-medium">#{orderId}</span>
          </p>
        </div>
        <Link href="/" className="bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase px-7 py-3.5 rounded-full hover:opacity-70 transition-opacity">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      {/* Header */}
      <div className="border-b border-[var(--border)] px-6 md:px-12 py-5" style={{ background: "var(--bg)" }}>
        <div className="max-w-5xl mx-auto">
          <p style={{ fontFamily: "var(--font-cormorant)" }} className="text-[28px] font-light text-[var(--ink)]">
            Create Your Frame
          </p>
          <p className="text-[13px] text-[var(--muted)] mt-1">Frame your memories, your way — 3 simple steps</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 py-10 grid lg:grid-cols-[1fr_280px] gap-10 items-start">

        {/* Steps */}
        <div className="flex flex-col gap-5">

          {/* ── Step 1: Upload ── */}
          <StepCard number={1} title="Upload Your Photo" done={!!imageUrl} active={step === 1} onEdit={() => { setStep(1); setFrameChosen(false) }}>
            {step === 1 ? (
              <div
                className="relative border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center gap-4 cursor-pointer transition-colors hover:border-[var(--gold)]"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
                onClick={() => fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
                />
                {uploading ? (
                  <>
                    <div className="w-10 h-10 rounded-full border-2 border-[var(--gold)] border-t-transparent animate-spin" />
                    <p className="text-[13px] text-[var(--muted)]">
                      {uploadProgress > 0 ? `Uploading… ${uploadProgress}%` : "Preparing…"}
                    </p>
                    {uploadProgress > 0 && (
                      <div className="w-48 h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%`, background: "var(--gold)" }}
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "var(--bg)", border: "2px solid var(--border)" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--gold)]">
                        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                      </svg>
                    </div>
                    <div className="text-center">
                      <p className="text-[15px] font-medium text-[var(--ink)]">Tap to upload your photo</p>
                      <p className="text-[12px] text-[var(--muted)] mt-1">or drag and drop · JPG, PNG, WebP</p>
                    </div>
                  </>
                )}
                {uploadError && <p className="text-red-500 text-[12px] mt-1">{uploadError}</p>}
              </div>
            ) : (
              <div className="flex items-center gap-3 text-[13px] text-[var(--muted)]">
                <div className="w-10 h-10 rounded-lg overflow-hidden relative flex-shrink-0 border border-[var(--border)]">
                  {imagePreview && <Image src={imagePreview} alt="Uploaded" fill className="object-cover" sizes="40px" />}
                </div>
                Photo uploaded successfully
              </div>
            )}
          </StepCard>

          {/* ── Step 2: Frame Size ── */}
          <StepCard number={2} title="Choose Frame Size" done={step === 3} active={step === 2} locked={!imageUrl} onEdit={() => imageUrl && setStep(2)}>
            {step >= 2 && (
              <>
                {/* Photo preview in selected frame — draggable to reposition */}
                {imagePreview && (
                  <div className="flex flex-col items-center mb-8 select-none">
                    {/* Outer black frame */}
                    <div
                      style={{
                        padding: "16px",
                        background: "#1C1C1C",
                        aspectRatio: `${selectedSize.w}/${selectedSize.h}`,
                        maxWidth: selectedSize.w >= selectedSize.h ? "280px" : "200px",
                        width: "100%",
                        boxShadow:
                          "inset 0 0 0 1px rgba(255,255,255,0.08), inset 1px 1px 3px rgba(255,255,255,0.05), inset -1px -1px 3px rgba(0,0,0,0.6), 0 16px 48px rgba(0,0,0,0.45), 0 4px 12px rgba(0,0,0,0.3)",
                        position: "relative",
                      }}
                    >
                      {/* Draggable photo area */}
                      <div
                        ref={frameRef}
                        style={{ position: "absolute", inset: "16px", overflow: "hidden", cursor: isDragging.current ? "grabbing" : "grab", touchAction: "none" }}
                        onMouseDown={(e) => { e.preventDefault(); onPanStart(e.clientX, e.clientY) }}
                        onMouseMove={(e) => onPanMove(e.clientX, e.clientY)}
                        onMouseUp={onPanEnd}
                        onMouseLeave={onPanEnd}
                        onTouchStart={(e) => {
                          e.preventDefault()
                          if (e.touches.length === 2) {
                            pinchDist.current = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY)
                            scaleStart.current = imageScaleRef.current
                          } else {
                            onPanStart(e.touches[0].clientX, e.touches[0].clientY)
                          }
                        }}
                        onTouchMove={(e) => {
                          e.preventDefault()
                          if (e.touches.length === 2 && pinchDist.current !== null) {
                            const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY)
                            applyScale(scaleStart.current * (dist / pinchDist.current))
                          } else if (e.touches.length === 1) {
                            onPanMove(e.touches[0].clientX, e.touches[0].clientY)
                          }
                        }}
                        onTouchEnd={() => { pinchDist.current = null; onPanEnd() }}
                      >
                          <div style={{ position: "absolute", width: `${photoRw * 100}%`, height: `${photoRh * 100}%`, left: `${photoLp}%`, top: `${photoTp}%` }}>
                            <Image
                              src={imagePreview}
                              alt="Your photo"
                              fill
                              draggable={false}
                              className="object-cover pointer-events-none"
                              sizes="560px"
                              onLoad={(e) => {
                                const img = e.currentTarget as HTMLImageElement
                                imgNaturalRef.current = { w: img.naturalWidth, h: img.naturalHeight }
                                setImgNatural({ w: img.naturalWidth, h: img.naturalHeight })
                              }}
                            />
                          </div>
                          {/* Drag hint overlay — auto-dismisses after 3s or on first drag */}
                          {showDragHint && (
                            <div
                              className="absolute inset-0 flex flex-col items-center justify-center gap-2"
                              style={{ background: "rgba(0,0,0,0.38)", animation: "fadeOutHint 3s forwards" }}
                              onAnimationEnd={() => setShowDragHint(false)}
                            >
                              {/* Animated hand icon — first slides left/right, then up/down */}
                              <div style={{ animation: "swipeHint 2.4s ease-in-out infinite" }}>
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                                  {/* Hand */}
                                  <path d="M10 14V8a2 2 0 014 0v6" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                                  <path d="M14 10V7a2 2 0 014 0v7" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                                  <path d="M18 11V9a2 2 0 014 0v8c0 4-3 8-7 8s-7-3-7-7v-4" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                                  {/* Left arrow */}
                                  <path d="M3 16l3-3m0 0l-3 3m3-3H2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "arrowH 2.4s ease-in-out infinite" }} opacity="0.7"/>
                                  {/* Right arrow */}
                                  <path d="M29 16l-3-3m0 0l3 3m-3-3h4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "arrowH 2.4s ease-in-out infinite" }} opacity="0.7"/>
                                  {/* Up arrow */}
                                  <path d="M16 3l-3 3m0 0l3-3m-3 3V2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "arrowV 2.4s ease-in-out infinite" }} opacity="0.7"/>
                                  {/* Down arrow */}
                                  <path d="M16 29l-3-3m0 0l3 3m-3-3v4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "arrowV 2.4s ease-in-out infinite" }} opacity="0.7"/>
                                </svg>
                              </div>
                              <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 11, letterSpacing: "0.04em", fontWeight: 500 }}>
                                Drag to reposition
                              </p>
                            </div>
                          )}
                          <style>{`
                            @keyframes swipeHint {
                              0%   { transform: translate(0px,0px); }
                              20%  { transform: translate(-8px,0px); }
                              40%  { transform: translate(8px,0px); }
                              60%  { transform: translate(0px,0px); }
                              70%  { transform: translate(0px,-8px); }
                              85%  { transform: translate(0px,8px); }
                              100% { transform: translate(0px,0px); }
                            }
                            @keyframes arrowH {
                              0%,60%,100% { opacity: 0.7; }
                              61%,99%     { opacity: 0; }
                            }
                            @keyframes arrowV {
                              0%,59%  { opacity: 0; }
                              60%,99% { opacity: 0.7; }
                              100%    { opacity: 0; }
                            }
                            @keyframes fadeOutHint {
                              0%   { opacity: 1; }
                              60%  { opacity: 1; }
                              100% { opacity: 0; pointer-events: none; }
                            }
                          `}</style>
                      </div>
                    </div>
                    <p className="text-[12px] text-[var(--muted)] mt-3 font-medium">
                      {selectedSize.label} in &nbsp;·&nbsp; {selectedSize.cm} &nbsp;·&nbsp; ₹{getPrice(selectedSize.id, selectedSize.price).toLocaleString("en-IN")}
                    </p>
                    {/* Zoom controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => applyScale(Math.round((imageScale - 0.1) * 10) / 10)}
                        disabled={imageScale <= 1.0}
                        className="w-7 h-7 rounded-full border border-[var(--border)] flex items-center justify-center text-[15px] leading-none transition-colors"
                        style={{ color: imageScale <= 1.0 ? "var(--border)" : "var(--muted)" }}
                      >−</button>
                      <span className="text-[11px] text-[var(--muted)] min-w-[32px] text-center tabular-nums">{imageScale.toFixed(1)}×</span>
                      <button
                        onClick={() => applyScale(Math.round((imageScale + 0.1) * 10) / 10)}
                        disabled={imageScale >= 4.0}
                        className="w-7 h-7 rounded-full border border-[var(--border)] flex items-center justify-center text-[15px] leading-none transition-colors"
                        style={{ color: imageScale >= 4.0 ? "var(--border)" : "var(--muted)" }}
                      >+</button>
                      {imageScale > 1.0 && (
                        <button onClick={() => applyScale(1.0)} className="text-[10px] text-[var(--muted)] underline underline-offset-2 ml-1">reset</button>
                      )}
                    </div>
                    <p className="text-[10px] text-[var(--muted)] mt-1">Drag to reposition · Ctrl+scroll or pinch to zoom</p>
                  </div>
                )}

                <div>
                  <p className="text-[12px] uppercase tracking-[0.09em] font-medium text-[var(--muted)] mb-3">
                    {frameChosen ? "Frame size selected" : "Select a frame size"}
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {SIZES.map((s) => {
                    const isSelected = frameChosen && selectedSize.id === s.id
                    const { fw, fh } = scaledFrame(s.w, s.h, 56)
                    return (
                      <button
                        key={s.id}
                        onClick={() => { setSelectedSize(s); selectedSizeRef.current = s; applyScale(1.0); setImagePosition({ x: 50, y: 50 }); setFrameChosen(true) }}
                        className="relative flex flex-col items-center gap-3 p-3 rounded-xl transition-all"
                        style={{
                          border: isSelected ? "2px solid var(--gold)" : "2px solid var(--border)",
                          background: isSelected ? "var(--bg)" : "transparent",
                        }}
                      >
                        {/* Visual frame with correct proportions */}
                        <div className="flex items-center justify-center" style={{ width: 64, height: 64 }}>
                          <div
                            style={{
                              width: fw,
                              height: fh,
                              background: "#1C1C1C",
                              padding: "3px",
                              boxShadow: isSelected
                                ? "inset 0 0 0 1px rgba(255,255,255,0.1), 0 4px 12px rgba(0,0,0,0.4)"
                                : "inset 0 0 0 1px rgba(255,255,255,0.06), 0 2px 6px rgba(0,0,0,0.25)",
                              transition: "all 0.15s",
                              display: "flex",
                              alignItems: "stretch",
                            }}
                          >
                            {/* Inner mat + label */}
                            <div style={{
                              flex: 1,
                              background: "#F7F3EC",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}>
                              <span style={{
                                fontSize: 8,
                                fontWeight: 700,
                                color: isSelected ? "#1C1C1C" : "#888",
                                lineHeight: 1.1,
                                textAlign: "center",
                              }}>
                                {s.label}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Size + cm + price */}
                        <div className="text-center leading-tight">
                          <p className="text-[13px] font-semibold text-[var(--ink)]">{s.label} in</p>
                          <p className="text-[10px] text-[var(--muted)]">{s.cm}</p>
                          <p className="text-[12px] font-semibold mt-1" style={{ color: isSelected ? "var(--gold)" : "var(--ink)" }}>
                            ₹{getPrice(s.id, s.price).toLocaleString("en-IN")}
                          </p>
                        </div>

                        {/* Tag */}
                        {s.tag && (
                          <span
                            className="absolute top-2 right-2 text-[8px] uppercase tracking-[0.06em] px-1.5 py-0.5 rounded-full font-medium"
                            style={{
                              background: s.tag === "Popular" ? "var(--gold)" : "var(--surface)",
                              color: s.tag === "Popular" ? "var(--bg)" : "var(--muted)",
                              border: s.tag === "Popular" ? "none" : "1px solid var(--border)",
                            }}
                          >
                            {s.tag}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>

                {step === 2 && <DesignQueryContact />}
              </>
            )}
          </StepCard>

          {/* ── Step 3: Details & Payment ── */}
          <StepCard number={3} title="Your Details & Payment" done={false} active={step === 3} locked={step < 3}>
            {step === 3 && (
              <div className="flex flex-col gap-4">
                {/* Contact fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium block mb-1.5">Full Name *</label>
                    <input
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                      placeholder="Priya Sharma"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
                      autoCapitalize="words"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium block mb-1.5">Email *</label>
                    <input
                      value={custEmail}
                      onChange={(e) => setCustEmail(e.target.value)}
                      placeholder="priya@example.com"
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium block mb-1.5">Phone *</label>
                  <input
                    value={custPhone}
                    onChange={(e) => setCustPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    type="tel"
                    inputMode="numeric"
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium block mb-1.5">Street Address *</label>
                  <input
                    value={custAddress}
                    onChange={(e) => setCustAddress(e.target.value)}
                    placeholder="12, MG Road, Apartment 4B"
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium block mb-1.5">City *</label>
                    <input
                      value={custCity}
                      onChange={(e) => setCustCity(e.target.value)}
                      placeholder="Coimbatore"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium block mb-1.5">State</label>
                    <input
                      value={custState}
                      onChange={(e) => setCustState(e.target.value)}
                      placeholder="Tamil Nadu"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium block mb-1.5">Pincode *</label>
                    <input
                      value={custPincode}
                      onChange={(e) => setCustPincode(e.target.value)}
                      placeholder="641001"
                      inputMode="numeric"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] font-medium block mb-1.5">
                    Message{" "}
                    <span className="normal-case tracking-normal text-[var(--muted)]/60">(quote to print, special instructions — optional)</span>
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder='e.g. "Print Our Family at the bottom"'
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[14px] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors resize-none leading-relaxed"
                  />
                </div>

                {payError && <p className="text-red-500 text-[13px]">{payError}</p>}

                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase py-4 rounded-full hover:opacity-70 transition-opacity disabled:opacity-40"
                >
                  {submitting ? "Opening Payment…" : `Pay ₹${getPrice(selectedSize.id, selectedSize.price).toLocaleString("en-IN")} & Place Order`}
                </button>
                <DesignQueryContact />
                <p className="text-[11px] text-[var(--muted)] text-center">
                  Secure payment via Razorpay · UPI, cards, net banking accepted
                </p>
              </div>
            )}
          </StepCard>
        </div>

        {/* ── Live Preview ── */}
        <div className="hidden lg:block lg:sticky lg:top-24">
          <div className="p-5 rounded-2xl border border-[var(--border)]" style={{ background: "var(--bg)" }}>
            <p className="text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] mb-4">Preview</p>

            {/* Realistic black frame */}
            <div
              style={{
                background: "#1C1C1C",
                padding: "14px",
                aspectRatio: `${selectedSize.w}/${selectedSize.h}`,
                boxShadow:
                  "inset 0 0 0 1px rgba(255,255,255,0.08), inset 1px 1px 3px rgba(255,255,255,0.05), inset -1px -1px 3px rgba(0,0,0,0.6), 0 12px 36px rgba(0,0,0,0.4), 0 3px 8px rgba(0,0,0,0.25)",
                position: "relative",
              }}
            >
              <div style={{ position: "absolute", inset: "14px", overflow: "hidden" }}>
                {imagePreview ? (
                  <Image src={imagePreview} alt="Your photo" fill className="object-cover" sizes="240px" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--muted)]">
                      <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                    </svg>
                    <p className="text-[9px] text-[var(--muted)]">Your photo here</p>
                  </div>
                )}
                {message && (
                  <div className="absolute bottom-0 inset-x-0 px-2 py-1.5 text-center" style={{ background: "rgba(0,0,0,0.5)" }}>
                    <p className="text-white text-[9px] font-light italic leading-snug line-clamp-2">{message}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-3 space-y-1">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-[var(--muted)]">{selectedSize.label} inches</span>
                <span className="font-semibold text-[var(--ink)]">₹{getPrice(selectedSize.id, selectedSize.price).toLocaleString("en-IN")}</span>
              </div>
              <p className="text-[11px] text-[var(--muted)]">{selectedSize.cm}</p>
            </div>
          </div>
        </div>

      </div>

      {/* Sticky bottom Continue bar — slides up when frame size step is active */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50"
        style={{
          transform: step === 2 && frameChosen ? "translateY(0)" : "translateY(110%)",
          transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
          background: "var(--bg)",
          borderTop: "1px solid var(--border)",
          boxShadow: "0 -6px 24px rgba(0,0,0,0.09)",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        <div className="max-w-5xl mx-auto px-6 py-3.5 flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-[var(--ink)] truncate">{selectedSize.label} inches</p>
            <p className="text-[11px] text-[var(--muted)]">₹{getPrice(selectedSize.id, selectedSize.price).toLocaleString("en-IN")}</p>
          </div>
          <button
            onClick={() => { setStep(3); if (window.fbq) window.fbq("track", "InitiateCheckout", { content_name: "Custom Frame", value: getPrice(selectedSize.id, selectedSize.price), currency: "INR" }) }}
            className="flex-shrink-0 bg-[var(--ink)] text-[var(--bg)] text-[13px] font-medium tracking-[0.04em] uppercase px-7 py-3 rounded-full hover:opacity-70 transition-opacity"
          >
            Continue →
          </button>
        </div>
      </div>

    </div>
  )
}

function StepCard({
  number, title, done, active, locked, onEdit, children,
}: {
  number: number; title: string; done: boolean; active: boolean
  locked?: boolean; onEdit?: () => void; children?: React.ReactNode
}) {
  return (
    <div
      className="rounded-2xl transition-all duration-200"
      style={{
        background: "var(--bg)",
        border: active ? "1.5px solid var(--gold)" : "1.5px solid var(--border)",
        opacity: locked ? 0.45 : 1,
      }}
    >
      <div className="flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-semibold flex-shrink-0"
            style={{
              background: done ? "var(--gold)" : active ? "var(--ink)" : "var(--surface)",
              color: done || active ? "var(--bg)" : "var(--muted)",
            }}
          >
            {done ? (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
            ) : number}
          </div>
          <span style={{ fontFamily: "var(--font-cormorant)" }} className="text-[18px] font-normal text-[var(--ink)]">{title}</span>
        </div>
        {done && onEdit && (
          <button onClick={onEdit} className="text-[11px] uppercase tracking-[0.07em] text-[var(--gold)] hover:opacity-70">Edit</button>
        )}
      </div>
      {active && children && <div className="px-6 pb-6">{children}</div>}
    </div>
  )
}
