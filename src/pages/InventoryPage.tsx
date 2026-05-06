import { useMemo, useEffect, useRef, useState } from 'react'
import {
  Package,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react'
import { AddProductModal } from '../components/AddProductModal'
import { ChassisCodeFilter } from '../components/ChassisCodeFilter'
import { InlinePriceField } from '../components/InlinePriceField'
import { InlineStockClickEdit } from '../components/InlineStockClickEdit'
import { InventoryCategoryCombobox } from '../components/InventoryCategoryCombobox'
import { StatusToggle } from '../components/StatusToggle'
import {
  CompatibleVehiclesModal,
  type FitmentVehicle,
} from '../components/CompatibleVehiclesModal'
import { FITMENT_BY_PRODUCT_ID } from '../data/inventoryFitment'
import {
  breadcrumbDisplay,
  countRowsInLeaf,
  type CategoryFilterScope,
  getLeaf,
  scopeMatchesRow,
} from '../data/inventoryCategories'
import {
  activitySkuMatchesRow,
  activitySkuToSearchQuery,
} from '../lib/inventorySkuDeepLink'
import {
  adminHeaderRow,
  adminPageWrap,
  adminPrimaryAddButton,
  adminPrimaryChipLink,
  adminTableScrollWrap,
  adminTableToolbarText,
} from '../adminUi'

/** Inventory-only: no outer border/rings; faint row rules; roomy cells */
const invTableShell =
  'w-full overflow-hidden rounded-xl bg-white shadow-sm'
const invTableToolbarStrip = 'px-4 py-2.5'
const invTableBase =
  'w-full min-w-0 border-collapse border-0 text-[12px] leading-snug'

const invTheadSticky = 'sticky top-0 z-20 bg-white'
const invTh =
  'whitespace-nowrap border-0 px-4 py-4 pb-3 text-start text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]'
const invThEnd =
  'whitespace-nowrap border-0 px-4 py-4 pb-3 text-end text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]'

const invHeadTr = 'border-b border-zinc-100 bg-transparent'

const invRow =
  'group border-b border-zinc-100 transition-colors last:border-b-0'

const invTd =
  'border-0 py-4 ps-4 pe-3 align-top transition-colors group-hover:bg-blue-50/30'
const invTdEnd =
  'border-0 py-4 ps-4 pe-4 align-top transition-colors group-hover:bg-blue-50/30'

export type InventoryRow = {
  id: string
  image: string | null
  sku: string
  oem: string
  nameEn: string
  nameAr: string
  /** Leaf id from inventory category tree */
  subCategoryId: string
  chassis: readonly string[]
  fitment: readonly FitmentVehicle[]
  price: number
  stock: number
  active: boolean
}



const INITIAL_ROWS_SEED: Omit<InventoryRow, 'fitment' | 'chassis'>[] = [
  {
    id: '1',
    image: null,
    sku: 'SKU-101',
    oem: '11-51-7-586-123',
    nameEn: 'Brake disc front vented',
    nameAr: 'قرص فرامل أمامي مبط',
    subCategoryId: 'brakes.discs',
    price: 89.9,
    stock: 14,
    active: true,
  },
  {
    id: '2',
    image: null,
    sku: '11-12-7-567-890',
    oem: '6420903152',
    nameEn: 'Oil filter housing B47',
    nameAr: 'غلاف فلتر زيت',
    subCategoryId: 'engine.filters.housing',
    price: 124.0,
    stock: 3,
    active: true,
  },
  {
    id: '3',
    image: null,
    sku: '272-090-09-47',
    oem: 'A2720900947',
    nameEn: 'MAF sensor M274',
    nameAr: 'حساس كتلة الهواء',
    subCategoryId: 'electrical.sensors.maf',
    price: 199.5,
    stock: 0,
    active: false,
  },
  {
    id: '4',
    image: null,
    sku: 'LR-88210',
    oem: 'LR098211',
    nameEn: 'Front brake pad set — ceramic',
    nameAr: 'طقم تيل فرامل أمامي',
    subCategoryId: 'brakes.pads',
    price: 156.75,
    stock: 2,
    active: true,
  },
  {
    id: '5',
    image: null,
    sku: '06K-115-408',
    oem: '06K115408',
    nameEn: 'Oil filter cartridge',
    nameAr: 'فلتر زيت كوب',
    subCategoryId: 'engine.filters.cartridge',
    price: 12.4,
    stock: 48,
    active: true,
  },
  {
    id: '6',
    image: null,
    sku: 'A0009056200',
    oem: '0009056200',
    nameEn: 'Oxygen sensor upstream',
    nameAr: 'حساس أكسجين علوي',
    subCategoryId: 'electrical.emissions.o2',
    price: 87.0,
    stock: 6,
    active: true,
  },
  {
    id: '7',
    image: null,
    sku: '51-16-7-269-456',
    oem: '51167269456',
    nameEn: 'Front bumper bracket L',
    nameAr: 'قوس صدام أمامي يسار',
    subCategoryId: 'body.structural',
    price: 34.2,
    stock: 11,
    active: true,
  },
  {
    id: '8',
    image: null,
    sku: '8W0-857-535',
    oem: '8W0857535',
    nameEn: 'Grille trim chrome',
    nameAr: 'زخرفة شبك كروم',
    subCategoryId: 'body.trim.chrome',
    price: 56.0,
    stock: 4,
    active: false,
  },
]

const INITIAL_ROWS: InventoryRow[] = INITIAL_ROWS_SEED.map((r) => {
  const fitment = FITMENT_BY_PRODUCT_ID[r.id] ?? []
  const chassis = [...new Set(fitment.map((v) => v.chassis))]
  return { ...r, fitment, chassis }
})

export type InventoryPageProps = {
  deepLink?: { skuToken: string; requestId: number } | null
  onDeepLinkConsumed?: () => void
}

function matchesSearch(row: InventoryRow, q: string) {
  if (!q.trim()) return true
  const s = q.trim().toLowerCase()
  return (
    row.sku.toLowerCase().includes(s) ||
    row.oem.toLowerCase().includes(s) ||
    row.nameEn.toLowerCase().includes(s) ||
    row.nameAr.includes(q.trim())
  )
}

function matchesChassis(row: InventoryRow, chassisQ: string) {
  if (!chassisQ.trim()) return true
  const s = chassisQ.trim().toLowerCase()
  return row.chassis.some((c) => c.toLowerCase().includes(s))
}

function rowCategoryBreadcrumb(row: InventoryRow): string {
  const leaf = getLeaf(row.subCategoryId)
  return leaf ? breadcrumbDisplay(leaf.pathLabels) : row.subCategoryId
}

const invFilterField =
  'h-12 min-h-12 box-border w-full min-w-0 rounded-lg border border-zinc-200 bg-white text-[13px] text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/25'

export function InventoryPage({
  deepLink = null,
  onDeepLinkConsumed,
}: InventoryPageProps) {
  const [search, setSearch] = useState('')
  const [categoryScope, setCategoryScope] = useState<CategoryFilterScope>({
    kind: 'all',
  })
  const [chassis, setChassis] = useState('')
  const [rows, setRows] = useState<InventoryRow[]>(INITIAL_ROWS)
  const [addOpen, setAddOpen] = useState(false)
  const [fitmentModal, setFitmentModal] = useState<InventoryRow | null>(null)
  const processedDeepLinkRef = useRef<number | null>(null)

  const filtered = useMemo(() => {
    return rows.filter((row) => {
      if (!matchesSearch(row, search)) return false
      if (!scopeMatchesRow(categoryScope, row.subCategoryId)) return false
      if (!matchesChassis(row, chassis)) return false
      return true
    })
  }, [rows, search, categoryScope, chassis])

  const emptyLeafNoInventory =
    categoryScope.kind === 'leaf' &&
    countRowsInLeaf(rows, categoryScope.leafId) === 0

  const emptyTableShowsSubcategoryNotice =
    filtered.length === 0 && emptyLeafNoInventory

  useEffect(() => {
    if (!deepLink) {
      processedDeepLinkRef.current = null
      return
    }
    processedDeepLinkRef.current = null
    setCategoryScope({ kind: 'all' })
    setChassis('')
    setSearch(activitySkuToSearchQuery(deepLink.skuToken))
  }, [deepLink])

  useEffect(() => {
    if (!deepLink) return

    const q = activitySkuToSearchQuery(deepLink.skuToken)
    if (search.trim().toLowerCase() !== q.toLowerCase()) return

    const req = deepLink.requestId
    if (processedDeepLinkRef.current === req) return

    const match =
      filtered.find((r) => activitySkuMatchesRow(deepLink.skuToken, r.sku)) ??
      rows.find((r) => activitySkuMatchesRow(deepLink.skuToken, r.sku))

    const id = requestAnimationFrame(() => {
      if (processedDeepLinkRef.current === req) return
      processedDeepLinkRef.current = req
      if (match) {
        document
          .getElementById(`inv-product-${match.id}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      onDeepLinkConsumed?.()
    })
    return () => cancelAnimationFrame(id)
  }, [deepLink, filtered, rows, search, onDeepLinkConsumed])

  return (
    <div className={adminPageWrap}>
      <div className={adminHeaderRow}>
        <div className="min-w-0">
          <h1 className="text-lg font-bold leading-tight text-admin-navy">
            Inventory
          </h1>
          <p className="text-sm text-[#6B7280]">
            Track the inventory of all products.
          </p>
          <p className="mt-0.5 text-[12px] tabular-nums text-zinc-500">
            {filtered.length} / {rows.length} rows
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className={adminPrimaryAddButton}
        >
          <Plus className="size-4" strokeWidth={2} aria-hidden />
          Add product
        </button>
      </div>

      {/* Filter bar */}
      <div className="rounded-xl border border-zinc-200 bg-white p-3 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-3">
          <div className="relative min-w-0 flex-1 md:min-w-0">
            <label htmlFor="inv-search" className="sr-only">
              Search
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-zinc-400 start-3"
              strokeWidth={2}
              aria-hidden
            />
            <input
              id="inv-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="SKU, OEM, or name…"
              dir="auto"
              autoComplete="off"
              className={`${invFilterField} ps-11 pe-3`}
            />
          </div>

          <div className="min-w-0 shrink-0 md:min-w-[18rem] md:max-w-[22rem]">
            <span className="sr-only">Category filter</span>
            <InventoryCategoryCombobox
              value={categoryScope}
              onChange={setCategoryScope}
              triggerClassName={`${invFilterField} justify-between`}
            />
          </div>

          <div className="min-w-0 flex-1 md:max-w-xs">
            <ChassisCodeFilter
              id="inv-chassis"
              value={chassis}
              onChange={setChassis}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className={invTableShell}>
        <div className={`${invTableToolbarStrip} border-b border-zinc-100`}>
          <p className={adminTableToolbarText}>
            Product Catalog
          </p>
        </div>
        <div className={adminTableScrollWrap}>
          <table className={`${invTableBase} min-w-[1240px]`}>
            <thead className={invTheadSticky}>
              <tr className={invHeadTr}>
                <th className={`${invTh} sticky start-0 z-30 w-12 bg-white pe-2`} scope="col">
                  Img
                </th>
                <th className={invTh} scope="col">
                  SKU / Ref
                </th>
                <th className={`${invTh} min-w-[12rem]`} scope="col">
                  Name
                </th>
                <th className={invTh} scope="col">
                  Category
                </th>
                <th className={invTh} scope="col">
                  Fitment
                </th>
                <th
                  className={`${invTh} text-end sm:text-start`}
                  scope="col"
                >
                  Price
                </th>
                <th
                  className={`${invTh} w-24 text-end sm:text-start`}
                  scope="col"
                >
                  Stock
                </th>
                <th className={invTh} scope="col">
                  Status
                </th>
                <th className={invThEnd} scope="col">
                  Quick actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr
                  key={row.id}
                  id={`inv-product-${row.id}`}
                  className={invRow}
                >
                  <td
                    className={`${invTd} sticky start-0 z-[1] w-12 bg-white pe-2`}
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded bg-zinc-100 ring-1 ring-zinc-200/80">
                      {row.image ? (
                        <img
                          src={row.image}
                          alt=""
                          className="size-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <Package
                          className="size-4 text-zinc-400"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      )}
                    </div>
                  </td>
                  <td className={`${invTd} align-top`}>
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="font-mono text-[11px] font-semibold leading-snug text-[#111827] tabular-nums">
                        {row.sku}
                      </span>
                      <span className="font-mono text-[11px] leading-snug text-[#6B7280]">
                        Ref:{' '}
                        <span className="tabular-nums">{row.oem}</span>
                      </span>
                    </div>
                  </td>
                  <td className={`${invTd} max-w-[18rem] align-top`}>
                    <div
                      className="flex min-w-0 flex-col gap-0.5 text-left"
                      dir="ltr"
                    >
                      <span
                        className="block w-full min-w-0 line-clamp-2 text-left text-sm font-semibold leading-snug text-[#111827]"
                        dir="ltr"
                      >
                        {row.nameEn}
                      </span>
                      <span
                        className="block w-full min-w-0 line-clamp-2 text-left text-sm font-normal leading-snug text-[#6B7280]"
                        dir="rtl"
                        title={row.nameAr}
                      >
                        {row.nameAr}
                      </span>
                    </div>
                  </td>
                  <td
                    className={`${invTd} whitespace-nowrap align-top text-zinc-700`}
                  >
                    {rowCategoryBreadcrumb(row)}
                  </td>
                  <td className={`${invTd} align-top`}>
                    <button
                      type="button"
                      onClick={() => setFitmentModal(row)}
                      className={adminPrimaryChipLink}
                    >
                      View {row.fitment.length}{' '}
                      {row.fitment.length === 1 ? 'Car' : 'Cars'}
                    </button>
                  </td>
                  <td className={`${invTd} align-top`}>
                    <InlinePriceField
                      initialValue={row.price}
                      key={`${row.id}-price`}
                    />
                  </td>
                  <td className={`${invTd} align-top`}>
                    <InlineStockClickEdit
                      initialValue={row.stock}
                      key={`${row.id}-stock`}
                    />
                  </td>
                  <td className={`${invTd} align-top`}>
                    <StatusToggle
                      id={`status-${row.id}`}
                      active={row.active}
                      onChange={(next: boolean) => {
                        setRows((prev) =>
                          prev.map((r) =>
                            r.id === row.id ? { ...r, active: next } : r,
                          ),
                        )
                      }}
                    />
                  </td>
                  <td className={`${invTdEnd} align-top`}>
                    <div className="flex items-center justify-end gap-0.5">
                      <button
                        type="button"
                        className="rounded-md p-1.5 text-zinc-400 transition hover:bg-admin-accent/10 hover:text-admin-navy"
                        aria-label={`Edit ${row.sku}`}
                      >
                        <Pencil className="size-3.5" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        className="rounded-md p-1.5 text-zinc-400 transition hover:bg-red-50 hover:text-red-600"
                        aria-label={`Delete ${row.sku}`}
                      >
                        <Trash2 className="size-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 ? (
          emptyTableShowsSubcategoryNotice ? (
            <p className="px-4 py-10 text-center text-[13px] leading-relaxed text-zinc-600">
              No parts found in this sub-category.
            </p>
          ) : (
            <p className="px-4 py-6 text-center text-[12px] text-zinc-500">
              No rows match filters. Adjust search, category, or chassis.
            </p>
          )
        ) : null}
      </div>

      <CompatibleVehiclesModal
        open={fitmentModal !== null}
        onClose={() => setFitmentModal(null)}
        sku={fitmentModal?.sku}
        vehicles={fitmentModal ? [...fitmentModal.fitment] : []}
      />
      <AddProductModal open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  )
}
