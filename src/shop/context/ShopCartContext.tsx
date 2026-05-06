import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ShopLang } from './ShopLanguageContext'
import {
  SHOP_DEMO_IMAGES,
  SHOP_DEMO_PRODUCT_LINES,
  SHOP_PRODUCT_DETAIL_DEMO_HREF,
} from '../data/shopDemoProducts'

export type ShopCartLine = {
  id: string
  productHref: string
  image: string
  brand: string
  name: string
  /** Short description shown on the cart row (optional). */
  descriptionSnapshot?: string
  priceDisplay: string
  unitPrice: number
  qty: number
}

/** Payload for addToCart — merges qty when `id` matches an existing line. */
export type ShopCartAddPayload = {
  id: string
  productHref: string
  image: string
  brand: string
  name: string
  descriptionSnapshot?: string
  priceDisplay: string
  qty: number
}

export function parseEuroPrice(display: string): number {
  const normalized = display.replace(',', '.').replace(/[^\d.]/g, '')
  const n = parseFloat(normalized)
  return Number.isFinite(n) ? n : 0
}

/** Demo basket for `/shop/cart?demo=1`, design reviews, or until add-to-cart is wired. */
export function buildDemoCartLines(lang: ShopLang): ShopCartLine[] {
  const products = SHOP_DEMO_PRODUCT_LINES[lang].slice(0, 3)
  return products.map((line, i) => ({
    id: `demo-${i}`,
    productHref: SHOP_PRODUCT_DETAIL_DEMO_HREF,
    image: SHOP_DEMO_IMAGES[i % SHOP_DEMO_IMAGES.length],
    brand: line.brand,
    name: line.name,
    descriptionSnapshot: line.description,
    priceDisplay: line.price,
    unitPrice: parseEuroPrice(line.price),
    qty: 1,
  }))
}

export function formatEuro(amount: number): string {
  return `€${amount.toFixed(2)}`
}

type ShopCartContextValue = {
  lines: ShopCartLine[]
  itemCount: number
  subtotal: number
  addToCart: (payload: ShopCartAddPayload) => void
  setLineQty: (id: string, qty: number) => void
  removeLine: (id: string) => void
  replaceAll: (next: ShopCartLine[]) => void
}

const ShopCartContext = createContext<ShopCartContextValue | null>(null)

export function ShopCartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<ShopCartLine[]>([])

  const itemCount = useMemo(() => lines.reduce((s, l) => s + l.qty, 0), [lines])
  const subtotal = useMemo(
    () => lines.reduce((s, l) => s + l.unitPrice * l.qty, 0),
    [lines],
  )

  const addToCart = useCallback((payload: ShopCartAddPayload) => {
    const addQty = Math.max(1, Math.min(99, Math.floor(payload.qty)))
    setLines((prev) => {
      const i = prev.findIndex((l) => l.id === payload.id)
      if (i >= 0) {
        const next = [...prev]
        const cur = next[i]!
        next[i] = {
          ...cur,
          qty: Math.min(99, cur.qty + addQty),
        }
        return next
      }
      return [
        ...prev,
        {
          id: payload.id,
          productHref: payload.productHref,
          image: payload.image,
          brand: payload.brand,
          name: payload.name,
          descriptionSnapshot: payload.descriptionSnapshot,
          priceDisplay: payload.priceDisplay,
          unitPrice: parseEuroPrice(payload.priceDisplay),
          qty: addQty,
        },
      ]
    })
  }, [])

  const setLineQty = useCallback((id: string, qty: number) => {
    const q = Math.max(1, Math.min(99, Math.floor(qty)))
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, qty: q } : l)))
  }, [])

  const removeLine = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id))
  }, [])

  const replaceAll = useCallback((next: ShopCartLine[]) => {
    setLines(next)
  }, [])

  const value = useMemo(
    () => ({
      lines,
      itemCount,
      subtotal,
      addToCart,
      setLineQty,
      removeLine,
      replaceAll,
    }),
    [lines, itemCount, subtotal, addToCart, setLineQty, removeLine, replaceAll],
  )

  return <ShopCartContext.Provider value={value}>{children}</ShopCartContext.Provider>
}

export function useShopCart() {
  const ctx = useContext(ShopCartContext)
  if (!ctx) throw new Error('useShopCart must be used within ShopCartProvider')
  return ctx
}
