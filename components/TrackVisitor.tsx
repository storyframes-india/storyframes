"use client"

import { useEffect } from "react"

const VISITOR_ID_KEY = "sf:visitor_id"
const LAST_VISIT_KEY = "sf:last_visit_date"

export default function TrackVisitor() {
  useEffect(() => {
    try {
      // Get or create a permanent visitor ID for this browser
      let visitorId = localStorage.getItem(VISITOR_ID_KEY)
      if (!visitorId) {
        visitorId = crypto.randomUUID()
        localStorage.setItem(VISITOR_ID_KEY, visitorId)
      }

      // Only fire once per calendar day
      const today = new Date().toISOString().slice(0, 10)
      const lastVisit = localStorage.getItem(LAST_VISIT_KEY)
      if (lastVisit === today) return

      // New day — record visit and fire event
      localStorage.setItem(LAST_VISIT_KEY, today)
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventType: "visitor", productId: visitorId }),
      }).catch(() => {})
    } catch {
      // localStorage unavailable — not fatal
    }
  }, [])

  return null
}
