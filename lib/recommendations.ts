import { Product } from "@/types"

interface AnalyticsEvent {
  eventType: "click" | "add_to_cart"
  productId: string
  timestamp: string
}

export interface ScoredProduct {
  product: Product
  score: number
  reason: string
}

/**
 * Multi-signal scoring engine — same approach as Amazon/Flipkart:
 *
 * Signal            Weight   Why
 * ─────────────────────────────────────────────────────────────
 * Category match    30 pts   Strongest relevance — same intent
 * Add-to-cart       25 pts   Highest-intent behaviour signal
 * Price proximity   20 pts   Same budget bracket = same buyer
 * View popularity   20 pts   Social proof — others looked at this
 * In-stock          10 pts   Never surface unavailable items first
 * Featured           5 pts   Editorial / admin boost
 */
export function scoreRecommendations(
  current: Product,
  candidates: Product[],
  events: AnalyticsEvent[]
): ScoredProduct[] {
  // Only last 30 days — keep signals fresh
  const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000
  const viewCounts: Record<string, number> = {}
  const cartCounts: Record<string, number> = {}

  for (const e of events) {
    if (new Date(e.timestamp).getTime() < cutoff) continue
    if (e.eventType === "click") {
      viewCounts[e.productId] = (viewCounts[e.productId] ?? 0) + 1
    } else if (e.eventType === "add_to_cart") {
      cartCounts[e.productId] = (cartCounts[e.productId] ?? 0) + 1
    }
  }

  const maxViews = Math.max(...Object.values(viewCounts), 1)
  const maxCarts = Math.max(...Object.values(cartCounts), 1)

  const scored: ScoredProduct[] = candidates.map((p) => {
    let score = 0

    // 1. Category match
    if (p.category === current.category) score += 30

    // 2. Price proximity — same budget bracket
    const priceDiff = Math.abs(p.price - current.price) / Math.max(current.price, 1)
    if (priceDiff <= 0.2)      score += 20
    else if (priceDiff <= 0.5) score += 10
    else if (priceDiff <= 1.0) score += 5

    // 3. View popularity — social proof
    score += Math.round(((viewCounts[p.id] ?? 0) / maxViews) * 20)

    // 4. Add-to-cart intent — stronger signal than a view
    score += Math.round(((cartCounts[p.id] ?? 0) / maxCarts) * 25)

    // 5. Featured — editorial boost
    if (p.featured) score += 5

    // 6. In stock — always prefer available
    if (p.inStock) score += 10

    const reason = getReason(p, current, viewCounts, cartCounts)
    return { product: p, score, reason }
  })

  scored.sort((a, b) => b.score - a.score)
  return scored
}

/**
 * Pick the final set with 60/40 diversity:
 * ~60% same category + ~40% different — prevents filter bubble,
 * increases discovery (Flipkart "explore more" logic).
 */
export function pickTopRecommendations(
  scored: ScoredProduct[],
  currentCategory: string,
  count = 4
): ScoredProduct[] {
  const pool = scored.slice(0, 12)

  const sameGroup = pool.filter(s => s.product.category === currentCategory)
  const diffGroup = pool.filter(s => s.product.category !== currentCategory)

  const samePick = sameGroup.slice(0, Math.ceil(count * 0.6))   // 60%
  const diffPick = diffGroup.slice(0, count - samePick.length)  // 40%

  const result = [...samePick, ...diffPick]

  // Fill gaps if either side has fewer products than ideal
  if (result.length < count) {
    const used = new Set(result.map(r => r.product.id))
    for (const s of pool) {
      if (!used.has(s.product.id)) result.push(s)
      if (result.length >= count) break
    }
  }

  return result.slice(0, count)
}

function getReason(
  candidate: Product,
  current: Product,
  viewCounts: Record<string, number>,
  cartCounts: Record<string, number>
): string {
  const views = viewCounts[candidate.id] ?? 0
  const carts = cartCounts[candidate.id] ?? 0

  if (candidate.category === current.category) {
    if (carts >= 1) return `Popular in ${candidate.category}`
    if (views >= 1) return `Popular in ${candidate.category}`
    return "More like this"
  }

  if (carts >= 3) return "Frequently bought"
  if (views >= 5) return "Trending now"
  if (candidate.featured) return "Editor's pick"
  return "You might like"
}
