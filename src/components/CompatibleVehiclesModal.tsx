import { X } from 'lucide-react'
import { useEffect, useId } from 'react'

export type FitmentVehicle = {
  brand: string
  series: string
  chassis: string
  yearRange: string
}

type CompatibleVehiclesModalProps = {
  open: boolean
  onClose: () => void
  /** Shown in subtitle for context */
  sku?: string
  vehicles: FitmentVehicle[]
}

export function CompatibleVehiclesModal({
  open,
  onClose,
  sku,
  vehicles,
}: CompatibleVehiclesModalProps) {
  const dialogId = useId()

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4"
      role="presentation"
      aria-labelledby={`${dialogId}-title`}
    >
      <button
        type="button"
        tabIndex={-1}
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative flex max-h-[min(90vh,640px)] w-full max-w-lg flex-col overflow-hidden rounded-t-xl border border-zinc-200 bg-white shadow-2xl sm:rounded-xl"
      >
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-zinc-200 px-3 py-2">
          <div className="min-w-0">
            <h2
              id={`${dialogId}-title`}
              className="text-sm font-semibold text-admin-navy"
            >
              Compatible Vehicles
            </h2>
            {sku ? (
              <p className="truncate text-[11px] text-zinc-500">
                SKU <span className="font-mono font-medium">{sku}</span> ·{' '}
                {vehicles.length} vehicle{vehicles.length === 1 ? '' : 's'}
              </p>
            ) : (
              <p className="text-[11px] text-zinc-500">
                {vehicles.length} vehicle{vehicles.length === 1 ? '' : 's'}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800"
            aria-label="Close"
          >
            <X className="size-4" strokeWidth={2} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <ul className="divide-y divide-zinc-100">
            {vehicles.length === 0 ? (
              <li className="px-3 py-8 text-center text-[13px] text-zinc-500">
                No vehicles linked.
              </li>
            ) : (
              vehicles.map((v, i) => (
                <li
                  key={`${v.brand}-${v.series}-${v.chassis}-${v.yearRange}-${i}`}
                  className={`px-3 py-2 text-[12px] leading-snug ${
                    i % 2 === 0 ? 'bg-white' : 'bg-zinc-50/90'
                  } `}
                >
                  <p className="text-[12px] leading-snug text-admin-secondary" dir="auto">
                    <span className="font-medium">{v.brand}</span> {v.series}{' '}
                    <span className="font-mono">({v.chassis})</span> -{' '}
                    <span className="tabular-nums">{v.yearRange}</span>
                  </p>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
