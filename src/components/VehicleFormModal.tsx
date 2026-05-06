import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react'
import { Copy, Plus, Search, X } from 'lucide-react'
import type { CatalogPart } from '../data/vehiclePartsCatalog'
import type { PickerProduct } from '../data/inventoryProductPicker'
import type { VehicleRecord } from '../pages/VehicleLibraryPage'
import {
  adminField,
  adminFieldLabel,
  adminModalHeader,
  adminModalShell,
  adminModalTitle,
} from '../adminUi'

function pickerToCatalogPart(p: PickerProduct): CatalogPart {
  return {
    id: `inv-${p.sku.replace(/[^a-zA-Z0-9]/g, '')}`,
    sku: p.sku,
    name: p.name,
    brand: p.brand,
    thumb: null,
    stock: p.stock,
  }
}

function matchesVehicleForCopy(v: VehicleRecord, q: string) {
  if (!q.trim()) return true
  const s = q.trim().toLowerCase()
  return (
    v.brand.toLowerCase().includes(s) ||
    v.series.toLowerCase().includes(s) ||
    v.chassis.toLowerCase().includes(s) ||
    v.yearRange.toLowerCase().includes(s)
  )
}

function vehicleCopyLabel(v: VehicleRecord) {
  return `${v.brand} · ${v.series} (${v.chassis})`
}

function matchesPicker(p: PickerProduct, q: string) {
  if (!q.trim()) return true
  const s = q.trim().toLowerCase()
  return (
    p.sku.toLowerCase().includes(s) ||
    p.name.toLowerCase().includes(s) ||
    p.brand.toLowerCase().includes(s)
  )
}

type VehicleFormModalProps = {
  open: boolean
  onClose: () => void
  editing: VehicleRecord | null
  pickerProducts: PickerProduct[]
  /** Current fitment list for this vehicle (seed + overrides resolved in parent) */
  initialCatalogParts: CatalogPart[]
  /** All vehicles in the library (used to pick a copy source) */
  otherVehicles: VehicleRecord[]
  /** Resolved catalog for any vehicle id (seed + overlays) */
  getCatalogForVehicle: (vehicleId: string) => CatalogPart[]
  onSave: (payload: {
    brand: string
    series: string
    chassis: string
    yearRange: string
    catalogParts: CatalogPart[]
  }) => void
}

export function VehicleFormModal({
  open,
  onClose,
  editing,
  pickerProducts,
  initialCatalogParts,
  otherVehicles,
  getCatalogForVehicle,
  onSave,
}: VehicleFormModalProps) {
  const dialogId = useId()
  const [brand, setBrand] = useState('')
  const [series, setSeries] = useState('')
  const [chassis, setChassis] = useState('')
  const [yearRange, setYearRange] = useState('')
  const [linkedParts, setLinkedParts] = useState<CatalogPart[]>([])
  const [productQuery, setProductQuery] = useState('')
  const [copySourceId, setCopySourceId] = useState('')
  const [copyQuery, setCopyQuery] = useState('')
  const [copyPickerOpen, setCopyPickerOpen] = useState(false)
  const copyComboRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    if (editing) {
      setBrand(editing.brand)
      setSeries(editing.series)
      setChassis(editing.chassis)
      setYearRange(editing.yearRange)
    } else {
      setBrand('')
      setSeries('')
      setChassis('')
      setYearRange('')
    }
    setLinkedParts(open ? [...initialCatalogParts] : [])
    setProductQuery('')
    setCopySourceId('')
    setCopyQuery('')
    setCopyPickerOpen(false)
  }, [open, editing, initialCatalogParts])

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

  useEffect(() => {
    if (!copyPickerOpen) return
    function handleMouseDown(e: MouseEvent) {
      if (!copyComboRef.current?.contains(e.target as Node)) {
        setCopyPickerOpen(false)
      }
    }
    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [copyPickerOpen])

  const linkedSkus = useMemo(
    () => new Set(linkedParts.map((p) => p.sku)),
    [linkedParts],
  )

  const suggestions = useMemo(() => {
    return pickerProducts
      .filter((p) => !linkedSkus.has(p.sku) && matchesPicker(p, productQuery))
      .slice(0, 10)
  }, [pickerProducts, linkedSkus, productQuery])

  const copySourceOptions = useMemo(() => {
    return otherVehicles.filter((v) => v.id !== editing?.id)
  }, [otherVehicles, editing])

  const copyFilteredVehicles = useMemo(() => {
    return copySourceOptions
      .filter((v) => matchesVehicleForCopy(v, copyQuery))
      .slice(0, 25)
  }, [copySourceOptions, copyQuery])

  const copyFitmentFromVehicle = () => {
    if (!copySourceId) return
    const incoming = getCatalogForVehicle(copySourceId)
    if (incoming.length === 0) return
    setLinkedParts((prev) => {
      const skus = new Set(prev.map((p) => p.sku))
      const next = [...prev]
      for (const part of incoming) {
        if (skus.has(part.sku)) continue
        skus.add(part.sku)
        const safeSku = part.sku.replace(/[^a-zA-Z0-9]/g, '')
        next.push({
          ...part,
          id: `fit-${copySourceId}-${safeSku}`,
        })
      }
      return next
    })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!brand.trim() || !series.trim() || !chassis.trim()) return
    onSave({
      brand: brand.trim(),
      series: series.trim(),
      chassis: chassis.trim().toUpperCase(),
      yearRange: yearRange.trim() || '—',
      catalogParts: linkedParts,
    })
    onClose()
  }

  const addProduct = (p: PickerProduct) => {
    if (linkedSkus.has(p.sku)) return
    setLinkedParts((prev) => [...prev, pickerToCatalogPart(p)])
    setProductQuery('')
  }

  const removePart = (id: string) => {
    setLinkedParts((prev) => prev.filter((x) => x.id !== id))
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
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
        className={`${adminModalShell} max-h-[min(92vh,800px)] min-h-0 w-full max-w-lg flex-col overflow-hidden`}
      >
        <div className={adminModalHeader}>
          <h2 id={`${dialogId}-title`} className={adminModalTitle}>
            {editing ? 'Edit vehicle' : 'Add vehicle'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800"
            aria-label="Close"
          >
            <X className="size-4" strokeWidth={2} />
          </button>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
        >
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3">
            <div className="space-y-2">
            <div>
              <label htmlFor={`${dialogId}-brand`} className={adminFieldLabel}>
                Brand
              </label>
              <input
                id={`${dialogId}-brand`}
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className={adminField}
                dir="auto"
                placeholder="e.g. BMW"
                autoComplete="off"
              />
            </div>
            <div>
              <label htmlFor={`${dialogId}-series`} className={adminFieldLabel}>
                Series
              </label>
              <input
                id={`${dialogId}-series`}
                value={series}
                onChange={(e) => setSeries(e.target.value)}
                className={adminField}
                dir="auto"
                placeholder="e.g. 3 Series (F3x)"
                autoComplete="off"
              />
            </div>
            <div>
              <label htmlFor={`${dialogId}-chassis`} className={adminFieldLabel}>
                Chassis code
              </label>
              <input
                id={`${dialogId}-chassis`}
                value={chassis}
                onChange={(e) => setChassis(e.target.value)}
                className={adminField}
                dir="ltr"
                placeholder="F30 · W205 · 5G"
                autoComplete="off"
              />
            </div>
            <div>
              <label htmlFor={`${dialogId}-years`} className={adminFieldLabel}>
                Year range
              </label>
              <input
                id={`${dialogId}-years`}
                value={yearRange}
                onChange={(e) => setYearRange(e.target.value)}
                className={adminField}
                dir="ltr"
                placeholder="2012–2019"
                autoComplete="off"
              />
            </div>
          </div>

          <div className="space-y-2 border-t border-zinc-100 pt-3">
            <div>
              <p className="text-[11px] font-semibold text-admin-navy">
                Products that fit this vehicle
              </p>
              <p className="text-[10px] leading-snug text-zinc-500">
                Search inventory and add SKUs. Shown in the parts catalog for
                this chassis.
              </p>
            </div>

            <div className="rounded-md border border-zinc-200 bg-zinc-50/80 p-2">
              <label
                htmlFor={`${dialogId}-copy-combo`}
                className={adminFieldLabel}
              >
                Copy fitment from another vehicle
              </label>
              <p className="mb-1.5 text-[10px] text-zinc-500">
                Import every product linked to a chassis you already maintain.
                Existing SKUs in this list are skipped.
              </p>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                <div
                  ref={copyComboRef}
                  className="relative min-w-0 flex-1"
                >
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute top-1/2 size-3.5 -translate-y-1/2 text-zinc-400 start-2"
                      strokeWidth={2}
                      aria-hidden
                    />
                    <input
                      id={`${dialogId}-copy-combo`}
                      type="text"
                      value={copyQuery}
                      onChange={(e) => {
                        setCopyQuery(e.target.value)
                        setCopyPickerOpen(true)
                        setCopySourceId('')
                      }}
                      onFocus={() => setCopyPickerOpen(true)}
                      placeholder={
                        copySourceOptions.length === 0
                          ? 'No other vehicles yet'
                          : 'Type to filter by brand, series, or chassis…'
                      }
                      disabled={copySourceOptions.length === 0}
                      dir="auto"
                      autoComplete="off"
                      className={adminField + ' ps-8'}
                      aria-expanded={copyPickerOpen}
                      aria-controls={`${dialogId}-copy-listbox`}
                      role="combobox"
                    />
                  </div>
                  {copyPickerOpen &&
                  copySourceOptions.length > 0 &&
                  copyFilteredVehicles.length > 0 ? (
                    <ul
                      id={`${dialogId}-copy-listbox`}
                      role="listbox"
                      className="absolute z-50 mt-1 max-h-48 w-full overflow-y-auto rounded-md border border-zinc-200 bg-white py-1 text-[12px] shadow-lg"
                    >
                      {copyFilteredVehicles.map((v) => (
                        <li key={v.id} role="option">
                          <button
                            type="button"
                            className="flex w-full flex-col items-start gap-0.5 px-2 py-1.5 text-start hover:bg-zinc-50"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setCopySourceId(v.id)
                              setCopyQuery(vehicleCopyLabel(v))
                              setCopyPickerOpen(false)
                            }}
                          >
                            <span className="font-medium text-zinc-900">
                              {vehicleCopyLabel(v)}
                            </span>
                            <span className="text-[10px] tabular-nums text-zinc-500">
                              {v.yearRange}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {copyPickerOpen &&
                  copyQuery.trim() &&
                  copyFilteredVehicles.length === 0 ? (
                    <p className="absolute z-50 mt-1 w-full rounded-md border border-zinc-200 bg-white px-2 py-2 text-[11px] text-zinc-500 shadow">
                      No vehicles match.
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  disabled={!copySourceId}
                  onClick={copyFitmentFromVehicle}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-admin-navy bg-white px-3 py-1.5 text-[12px] font-semibold text-admin-navy shadow-sm transition hover:bg-admin-navy hover:text-white disabled:cursor-not-allowed disabled:border-zinc-200 disabled:text-zinc-400 disabled:hover:bg-white"
                >
                  <Copy className="size-3.5" strokeWidth={2} aria-hidden />
                  Merge catalog
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor={`${dialogId}-prod-search`}
                className={adminFieldLabel}
              >
                Add from inventory
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 size-3.5 -translate-y-1/2 text-zinc-400 start-2"
                  strokeWidth={2}
                  aria-hidden
                />
                <input
                  id={`${dialogId}-prod-search`}
                  type="search"
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                  placeholder="SKU, name, or brand…"
                  dir="auto"
                  className={adminField + ' ps-8'}
                  autoComplete="off"
                />
              </div>
              {suggestions.length > 0 ? (
                <ul
                  className="mt-1 max-h-32 overflow-y-auto rounded-md border border-zinc-200 bg-zinc-50/80 text-[12px]"
                  role="listbox"
                >
                  {suggestions.map((p) => (
                    <li key={p.sku} role="option">
                      <button
                        type="button"
                        className="flex w-full gap-2 px-2 py-1.5 text-start hover:bg-white"
                        onClick={() => addProduct(p)}
                      >
                        <span className="font-mono text-[11px] text-zinc-800">
                          {p.sku}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-zinc-700">
                          {p.name}
                        </span>
                        <span className="shrink-0 text-[10px] text-admin-secondary">
                          {p.brand}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : productQuery.trim() ? (
                <p className="mt-1 text-[11px] text-zinc-500">
                  No matches or all listed products are already linked.
                </p>
              ) : null}
            </div>

            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-zinc-500">
                Linked products ({linkedParts.length})
              </p>
              {linkedParts.length === 0 ? (
                <p className="rounded border border-dashed border-zinc-200 bg-zinc-50 px-2 py-2 text-[11px] text-zinc-500">
                  None yet — add from inventory above.
                </p>
              ) : (
                <ul className="max-h-36 space-y-1 overflow-y-auto">
                  {linkedParts.map((p) => (
                    <li
                      key={p.id}
                      className="flex items-center gap-2 rounded border border-zinc-100 bg-white px-2 py-1 text-[11px]"
                    >
                      <span className="font-mono font-medium text-zinc-800">
                        {p.sku}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-zinc-700">
                        {p.name}
                      </span>
                      <span className="shrink-0 text-[10px] text-admin-secondary">
                        {p.brand}
                      </span>
                      <span className="shrink-0 tabular-nums text-zinc-500">
                        stk {p.stock}
                      </span>
                      <button
                        type="button"
                        className="shrink-0 rounded p-0.5 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                        onClick={() => removePart(p.id)}
                        aria-label={`Remove ${p.sku}`}
                      >
                        <X className="size-3.5" strokeWidth={2} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2 border-t border-zinc-200 bg-white px-3 py-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-admin-navy px-4 py-2 text-[13px] font-semibold text-white shadow-sm hover:bg-admin-navy/90"
            >
              <Plus className="size-3.5" strokeWidth={2} aria-hidden />
              {editing ? 'Save changes' : 'Add vehicle'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-[13px] font-medium text-zinc-700 shadow-sm hover:bg-zinc-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
