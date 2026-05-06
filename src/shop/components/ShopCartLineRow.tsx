import { Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatEuro, type ShopCartLine } from '../context/ShopCartContext'

export type ShopCartLineRowProps = Readonly<{
  line: ShopCartLine
  decreaseQtyLabel: string
  increaseQtyLabel: string
  removeAriaLabel: string
  onIncrease: () => void
  onDecrease: () => void
  onRemove: () => void
}>

export function ShopCartLineRow({
  line,
  decreaseQtyLabel,
  increaseQtyLabel,
  removeAriaLabel,
  onIncrease,
  onDecrease,
  onRemove,
}: ShopCartLineRowProps) {
  const lineTotal = line.unitPrice * line.qty
  const snap = line.descriptionSnapshot?.trim()

  return (
    <li className="flex items-start gap-3 py-5 sm:gap-5 sm:py-6">
      <Link
        to={line.productHref}
        className="relative size-[3.65rem] shrink-0 overflow-hidden rounded-xl bg-[#FAFAFA] shadow-sm ring-1 ring-gray-900/[0.06] sm:size-[4.75rem]"
        aria-label={line.name}
      >
        <img
          src={line.image}
          alt=""
          className="size-full object-contain p-1.5 [image-rendering:-webkit-optimize-contrast]"
          loading="lazy"
          decoding="async"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">{line.brand}</p>
        <Link
          to={line.productHref}
          className="mt-0.5 block text-[15px] font-semibold leading-snug text-[#1B365D] underline-offset-2 hover:underline sm:text-base"
        >
          {line.name}
        </Link>
        {snap ? (
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#6B7280] sm:text-sm">{snap}</p>
        ) : null}

        <div className="mt-3 flex flex-col gap-3 sm:mt-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
          <div
            className="flex h-8 w-max max-w-full items-stretch overflow-hidden rounded-md border border-gray-200/95 bg-[#FAFAFB] text-[#1B365D]"
            aria-label={line.name}
          >
            <button
              type="button"
              className="flex h-full w-[2.125rem] shrink-0 items-center justify-center text-[#374151] transition hover:bg-gray-200/65 active:bg-gray-200 disabled:pointer-events-none disabled:opacity-35"
              aria-label={decreaseQtyLabel}
              disabled={line.qty <= 1}
              onClick={onDecrease}
            >
              <Minus className="size-3.5" strokeWidth={2} aria-hidden />
            </button>
            <span className="flex min-w-[2rem] select-none items-center justify-center px-2 text-[13px] font-bold tabular-nums">
              {line.qty}
            </span>
            <button
              type="button"
              className="flex h-full w-[2.125rem] shrink-0 items-center justify-center text-[#374151] transition hover:bg-gray-200/65 active:bg-gray-200"
              aria-label={increaseQtyLabel}
              onClick={onIncrease}
            >
              <Plus className="size-3.5" strokeWidth={2} aria-hidden />
            </button>
          </div>

          <p className="text-[13px] tabular-nums text-[#374151] sm:text-sm" aria-live="polite">
            <span className="text-[#6B7280]">{formatEuro(line.unitPrice)}</span>
            <span className="mx-1 text-[#D1D5DB]" aria-hidden>
              ×
            </span>
            <span>{line.qty}</span>
            <span className="mx-1 text-[#D1D5DB]" aria-hidden>
              =
            </span>
            <span className="font-semibold text-[#111827]">{formatEuro(lineTotal)}</span>
          </p>
        </div>
      </div>

      <button
        type="button"
        className="shrink-0 rounded-lg p-2 text-[#9CA3AF] transition hover:bg-red-500/[0.09] hover:text-red-600"
        aria-label={removeAriaLabel}
        onClick={onRemove}
      >
        <Trash2 className="size-[1.125rem]" strokeWidth={2} aria-hidden />
      </button>
    </li>
  )
}
