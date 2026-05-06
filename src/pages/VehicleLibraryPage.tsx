import { useMemo, useState } from 'react'
import { Filter, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import {
  adminHeaderRow,
  adminPageWrap,
  adminPrimaryAddButton,
  adminPrimaryChipLink,
} from '../adminUi'
import { ChassisBadge } from '../components/ChassisBadge'
import { VehicleFormModal } from '../components/VehicleFormModal'
import { VehiclePartsCatalogModal } from '../components/VehiclePartsCatalogModal'
import { INVENTORY_PICKER_PRODUCTS } from '../data/inventoryProductPicker'
import type { CatalogPart } from '../data/vehiclePartsCatalog'
import { getVehicleCatalog } from '../data/vehiclePartsCatalog'

export type VehicleRecord = {
  id: string
  brand: string
  series: string
  chassis: string
  yearRange: string
}

const INITIAL_VEHICLES: VehicleRecord[] = [
  {
    id: '1',
    brand: 'BMW',
    series: '3 Series (F3x)',
    chassis: 'F30',
    yearRange: '2012–2019',
  },
  {
    id: '2',
    brand: 'BMW',
    series: '5 Series (G3x)',
    chassis: 'G30',
    yearRange: '2017–2023',
  },
  {
    id: '3',
    brand: 'Mercedes-Benz',
    series: 'C-Class (W205)',
    chassis: 'W205',
    yearRange: '2014–2021',
  },
  {
    id: '4',
    brand: 'VW',
    series: 'Golf Mk7',
    chassis: '5G',
    yearRange: '2012–2019',
  },
]

/** Match Inventory filter fields: rounded-lg, same height as Inventory search */
const vlSearchField =
  'h-12 min-h-12 box-border w-full min-w-0 rounded-lg border border-zinc-200 bg-white py-1.5 ps-11 pe-10 text-[13px] text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/25'

const vlTable =
  'w-full min-w-0 border-collapse border-0 text-[11px] leading-tight [&_th]:border-0 [&_td]:border-0'

const vlTheadRow =
  'border-b border-gray-100 bg-transparent text-[10px] uppercase tracking-wider text-[#6B7280]'

const vlTh =
  'whitespace-nowrap border-0 px-4 py-2.5 text-start font-semibold'

const vlThEnd =
  'whitespace-nowrap border-0 px-4 py-2.5 text-end font-semibold'

const vlTbodyRow =
  'border-0 border-b border-gray-50 transition-colors last:border-b-0 hover:bg-gray-50/50'

const vlTd = 'border-0 py-2.5 ps-4 pe-3 align-middle'

const vlTdEnd = 'border-0 py-2.5 ps-4 pe-4 align-middle'

const vlActionBtnEdit =
  'rounded-md p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-[#1B365D]'

/** Delete stays neutral until hover — soft red on hover only */
const vlActionBtnDelete =
  'rounded-md p-1.5 text-zinc-400 transition hover:bg-red-50/80 hover:text-red-400'

function matchesVehicleQuery(v: VehicleRecord, q: string) {
  if (!q.trim()) return true
  const s = q.trim().toLowerCase()
  return (
    v.brand.toLowerCase().includes(s) ||
    v.series.toLowerCase().includes(s) ||
    v.chassis.toLowerCase().includes(s) ||
    v.yearRange.toLowerCase().includes(s)
  )
}

export function VehicleLibraryPage() {
  const [vehicles, setVehicles] = useState<VehicleRecord[]>(INITIAL_VEHICLES)
  const [search, setSearch] = useState('')
  const [partsModal, setPartsModal] = useState<VehicleRecord | null>(null)
  const [vehicleFormOpen, setVehicleFormOpen] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState<VehicleRecord | null>(
    null,
  )
  /** Overrides seed catalog per vehicle id (empty array = user cleared all) */
  const [catalogOverlay, setCatalogOverlay] = useState<
    Record<string, CatalogPart[]>
  >({})

  const resolveCatalog = (vehicleId: string): CatalogPart[] => {
    if (Object.prototype.hasOwnProperty.call(catalogOverlay, vehicleId)) {
      return catalogOverlay[vehicleId]
    }
    return getVehicleCatalog(vehicleId)
  }

  const initialCatalogForModal = useMemo(() => {
    if (!vehicleFormOpen || !editingVehicle) return []
    return resolveCatalog(editingVehicle.id)
  }, [vehicleFormOpen, editingVehicle, catalogOverlay])

  const filtered = useMemo(
    () => vehicles.filter((v) => matchesVehicleQuery(v, search)),
    [vehicles, search],
  )

  const remove = (id: string) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id))
    setCatalogOverlay((prev) => {
      if (!Object.prototype.hasOwnProperty.call(prev, id)) return prev
      const next = { ...prev }
      delete next[id]
      return next
    })
  }

  return (
    <div className={adminPageWrap}>
      <div className={adminHeaderRow}>
        <div className="min-w-0 space-y-1">
          <h1 className="text-lg font-bold leading-tight tracking-tight text-admin-navy">
            Vehicle Library
          </h1>
          <p className="text-[13px] leading-snug text-[#6B7280]">
            Manage the library of vehicles and their parts catalogs.
          </p>
          <p className="pt-0.5 text-[11px] tabular-nums text-zinc-500">
            {filtered.length} / {vehicles.length} rows
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingVehicle(null)
            setVehicleFormOpen(true)
          }}
          className={adminPrimaryAddButton}
        >
          <Plus className="size-4" strokeWidth={2} aria-hidden />
          Add vehicle
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm ring-1 ring-zinc-900/[0.04]">
        <div className="flex flex-col gap-2 border-b border-zinc-100 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-3">
          <label htmlFor="vl-search" className="sr-only">
            Search vehicles
          </label>
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-zinc-400 start-3"
              strokeWidth={2}
              aria-hidden
            />
            <input
              id="vl-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search brand, series, chassis, years…"
              dir="auto"
              autoComplete="off"
              className={vlSearchField}
            />
            <span
              className="pointer-events-none absolute top-1/2 end-3 -translate-y-1/2 text-zinc-400/80"
              title="Advanced filters"
              aria-hidden
            >
              <Filter className="size-4" strokeWidth={1.75} />
            </span>
          </div>
        </div>
        <div className="w-full overflow-x-auto">
          <table className={vlTable}>
            <thead className={vlTheadRow}>
              <tr>
                <th className={vlTh}>Brand / Series</th>
                <th className={vlTh}>Chassis</th>
                <th className={vlTh}>Years</th>
                <th className={vlTh}>Parts catalog</th>
                <th className={vlThEnd}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="border-0 px-4 py-10 text-center text-[12px] text-zinc-500"
                  >
                    No vehicles match.
                  </td>
                </tr>
              ) : (
                filtered.map((v) => {
                  const catalogCount = resolveCatalog(v.id).length
                  return (
                    <tr key={v.id} className={vlTbodyRow}>
                      <td className={`${vlTd} max-w-[14rem]`}>
                        <div className="font-bold text-[#111827]">{v.brand}</div>
                        <div
                          className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-[#6B7280]"
                          dir="auto"
                          title={v.series}
                        >
                          {v.series}
                        </div>
                      </td>
                      <td className={vlTd}>
                        <ChassisBadge code={v.chassis} variant="soft" />
                      </td>
                      <td
                        className={`${vlTd} whitespace-nowrap font-mono text-[12px] tabular-nums text-zinc-700`}
                      >
                        {v.yearRange}
                      </td>
                      <td className={vlTd}>
                        <button
                          type="button"
                          onClick={() => setPartsModal(v)}
                          className={adminPrimaryChipLink}
                        >
                          {catalogCount}{' '}
                          {catalogCount === 1 ? 'Item' : 'Items'}
                        </button>
                      </td>
                      <td className={vlTdEnd}>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingVehicle(v)
                              setVehicleFormOpen(true)
                            }}
                            className={vlActionBtnEdit}
                            aria-label={`Edit ${v.chassis}`}
                          >
                            <Pencil
                              className="size-3"
                              strokeWidth={1.5}
                              aria-hidden
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(v.id)}
                            className={vlActionBtnDelete}
                            aria-label={`Delete ${v.chassis}`}
                          >
                            <Trash2
                              className="size-3"
                              strokeWidth={1.5}
                              aria-hidden
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <VehicleFormModal
        open={vehicleFormOpen}
        onClose={() => {
          setVehicleFormOpen(false)
          setEditingVehicle(null)
        }}
        editing={editingVehicle}
        pickerProducts={INVENTORY_PICKER_PRODUCTS}
        initialCatalogParts={initialCatalogForModal}
        otherVehicles={vehicles}
        getCatalogForVehicle={resolveCatalog}
        onSave={({
          catalogParts,
          brand,
          series,
          chassis,
          yearRange,
        }) => {
          if (editingVehicle) {
            const id = editingVehicle.id
            setVehicles((prev) =>
              prev.map((x) =>
                x.id === id
                  ? { ...x, brand, series, chassis, yearRange }
                  : x,
              ),
            )
            setCatalogOverlay((prev) => ({ ...prev, [id]: catalogParts }))
          } else {
            const id = crypto.randomUUID()
            setVehicles((prev) => [
              { id, brand, series, chassis, yearRange },
              ...prev,
            ])
            setCatalogOverlay((prev) => ({ ...prev, [id]: catalogParts }))
          }
        }}
      />

      <VehiclePartsCatalogModal
        open={partsModal !== null}
        onClose={() => setPartsModal(null)}
        chassisCode={partsModal?.chassis ?? ''}
        parts={partsModal ? resolveCatalog(partsModal.id) : []}
      />
    </div>
  )
}
