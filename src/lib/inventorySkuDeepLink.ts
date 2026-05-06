/** Search box text that surfaces the product when arriving from activity-log SKUs. */
export function activitySkuToSearchQuery(token: string): string {
  const t = token.trim()
  return /^SKU-/i.test(t) ? t.slice(4) || t : t
}

/** True when inventory row.sku corresponds to an activity-log token (e.g. SKU-101 vs SKU-101, or SKU-… vs bare OEM-ish sku). */
export function activitySkuMatchesRow(token: string, rowSku: string): boolean {
  const normalized = (s: string) => s.trim().replace(/^SKU-/i, '').toLowerCase()
  const fullA = token.trim().toLowerCase()
  const fullB = rowSku.trim().toLowerCase()
  return normalized(token) === normalized(rowSku) || fullA === fullB
}
