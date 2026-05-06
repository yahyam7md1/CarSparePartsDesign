import { Package, Search, X } from 'lucide-react'
import { useEffect, useId, useMemo, useState } from 'react'
import type { CatalogPart } from '../data/vehiclePartsCatalog'

type VehiclePartsCatalogModalProps = {
  open: boolean
  onClose: () => void
  chassisCode: string
  parts: CatalogPart[]
}

function matchesPartQuery(p: CatalogPart, q: string) {
  if (!q.trim()) return true
  const s = q.trim().toLowerCase()
  return (
    p.sku.toLowerCase().includes(s) ||
    p.name.toLowerCase().includes(s) ||
    p.brand.toLowerCase().includes(s) ||
    String(p.stock).includes(s)
  )
}

export function VehiclePartsCatalogModal({
  open,
  onClose,
  chassisCode,
  parts,
}: VehiclePartsCatalogModalProps) {
  const dialogId = useId()
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) return
    setQuery('')
  }, [open, chassisCode])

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

  const filtered = useMemo(
    () => parts.filter((p) => matchesPartQuery(p, query)),
    [parts, query],
  )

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
        className="relative flex max-h-[min(92vh,720px)] w-full max-w-2xl flex-col overflow-hidden rounded-t-xl border border-zinc-200 bg-white shadow-2xl sm:rounded-xl"
      >
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-zinc-200 px-3 py-2">
          <div className="min-w-0">
            <h2
              id={`${dialogId}-title`}
              className="text-sm font-semibold text-admin-navy"
            >
              Available Parts for {chassisCode}
            </h2>
            <p className="truncate text-[11px] text-zinc-500">
              {filtered.length} of {parts.length} parts
              {query.trim() ? ` · matching “${query.trim()}”` : ''}
            </p>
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

        <div className="shrink-0 border-b border-zinc-100 p-2">
          <label htmlFor={`${dialogId}-search`} className="sr-only">
            Search parts in catalog
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 size-3.5 -translate-y-1/2 text-zinc-400 start-2"
              strokeWidth={2}
              aria-hidden
            />
            <input
              id={`${dialogId}-search`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SKU, name, brand, or stock…"
              dir="auto"
              className="w-full rounded-md border border-zinc-200 bg-white py-1.5 ps-8 pe-2 text-[13px] text-zinc-900 shadow-sm outline-none transition focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/25"
            />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="px-3 py-10 text-center text-[13px] text-zinc-500">
              No parts match this search.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-100">
              {filtered.map((p, i) => (
                <li
                  key={p.id}
                  className={`flex min-w-0 items-center gap-2 px-2 py-1.5 ${
                    i % 2 === 0 ? 'bg-white' : 'bg-zinc-50/80'
                  } `}
                >
                  <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded bg-zinc-100 ring-1 ring-zinc-200/80">
                    {p.thumb ? (
                      <img
                        src={p.thumb}
                        alt=""
                        className="size-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <Package
                        className="size-3.5 text-zinc-400"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] font-medium text-zinc-700">
                      {p.sku}
                    </p>
                    <p
                      className="truncate text-[12px] font-medium text-zinc-900"
                      dir="auto"
                      title={p.name}
                    >
                      {p.name}
                    </p>
                    <p className="text-[11px] text-admin-secondary">
                      {p.brand}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end justify-center border-s border-zinc-100 ps-2">
                    <span className="text-[9px] font-semibold uppercase tracking-wide text-zinc-400">
                      Stock
                    </span>
                    <span
                      className="tabular-nums text-[12px] font-semibold text-zinc-900"
                      title="On-hand quantity"
                    >
                      {p.stock}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
