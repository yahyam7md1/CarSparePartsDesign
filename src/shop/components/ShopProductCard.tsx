import { Link } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { useShopCart } from '../context/ShopCartContext'
import { SHOP_PRODUCT_DETAIL_DEMO_HREF, type ShopProductLine } from '../data/shopDemoProducts'

export type ShopProductCardProps = {
  src: string
  line: ShopProductLine
  productHref?: string
  /** Stable id for merging lines in the cart; defaults to brand + name. */
  cartProductId?: string
  addToCartLabel: string
  addToCartShort: string
  decreaseQtyLabel: string
  increaseQtyLabel: string
}

export function ShopProductCard({
  src,
  line,
  productHref = SHOP_PRODUCT_DETAIL_DEMO_HREF,
  cartProductId,
  addToCartLabel,
  addToCartShort,
  decreaseQtyLabel,
  increaseQtyLabel,
}: ShopProductCardProps) {
  const [qty, setQty] = useState(1)
  const { addToCart } = useShopCart()
  const { brand, name, description, alt, price, compareAt } = line
  const resolvedCartId = cartProductId ?? `${brand}::${name}`

  return (
    <div className="group/card flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-none transition duration-200 sm:shadow-sm sm:hover:-translate-y-1 sm:hover:shadow-lg">
      <Link
        to={productHref}
        className="flex min-h-0 flex-1 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1B365D]"
      >
        <div className="aspect-square shrink-0 bg-gray-50/50">
          <div className="flex size-full min-h-0 items-center justify-center p-3 sm:p-6">
            <img
              src={src}
              alt={alt}
              className="mx-auto max-h-full max-w-full object-contain object-center"
            />
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-0.5 border-t border-gray-100/80 p-3 text-start sm:gap-1 sm:px-5 sm:py-4">
          <p className="text-[10px] font-medium uppercase leading-none tracking-[0.12em] text-[#6B7280]">
            {brand}
          </p>
          <p className="line-clamp-2 text-sm font-semibold leading-snug text-[#1B365D]">{name}</p>
          <p className="hidden min-h-[2.75rem] text-sm leading-relaxed text-[#6B7280] line-clamp-2 sm:block">
            {description}
          </p>
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0 pt-0.5 sm:pt-1">
            <span className="text-sm font-bold tabular-nums text-[#111827]">{price}</span>
            {compareAt ? (
              <span className="text-xs font-medium tabular-nums text-[#6B7280] line-through">
                {compareAt}
              </span>
            ) : null}
          </div>
        </div>
      </Link>

      <div className="mt-auto flex flex-col gap-2 border-t border-gray-100 bg-white p-3 sm:px-5 sm:pb-4 sm:pt-3">
        <div
          className="flex h-7 w-full items-stretch overflow-hidden rounded-md border border-gray-100 bg-gray-50 text-[#1B365D]"
          aria-label={name}
        >
          <button
            type="button"
            className="flex w-8 shrink-0 items-center justify-center transition hover:bg-gray-100/90 active:bg-gray-100 disabled:pointer-events-none disabled:opacity-35"
            aria-label={decreaseQtyLabel}
            disabled={qty <= 1}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            <Minus className="size-3.5" strokeWidth={1.75} aria-hidden />
          </button>
          <span className="flex min-w-0 flex-1 select-none items-center justify-center px-1 text-xs font-semibold tabular-nums">
            {qty}
          </span>
          <button
            type="button"
            className="flex w-8 shrink-0 items-center justify-center transition hover:bg-gray-100/90 active:bg-gray-100"
            aria-label={increaseQtyLabel}
            onClick={() => setQty((q) => Math.min(99, q + 1))}
          >
            <Plus className="size-3.5" strokeWidth={1.75} aria-hidden />
          </button>
        </div>
        <button
          type="button"
          aria-label={addToCartLabel}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1B365D] py-2.5 text-sm font-semibold text-white shadow-none transition-all duration-300 ease-out hover:bg-[#5f9bfe] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] active:scale-[0.99] sm:shadow-sm"
          onClick={() => {
            addToCart({
              id: resolvedCartId,
              productHref,
              image: src,
              brand,
              name,
              descriptionSnapshot: description,
              priceDisplay: price,
              qty,
            })
            setQty(1)
          }}
        >
          <Plus className="size-4 shrink-0 opacity-95" strokeWidth={2.25} aria-hidden />
          {addToCartShort}
        </button>
      </div>
    </div>
  )
}
