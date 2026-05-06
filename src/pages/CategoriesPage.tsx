import { useMemo, useState } from 'react'
import {
  type LucideIcon,
  CarFront,
  Cog,
  CornerDownRight,
  Disc,
  Pencil,
  Plus,
  Search,
  Trash2,
  Zap,
} from 'lucide-react'
import {
  adminActionBtn,
  adminActionBtnDanger,
  adminHeaderRow,
  adminPageWrap,
  adminPrimaryAddButton,
  adminPrimaryChip,
  adminTable,
  adminTd,
  adminTdEnd,
  adminTh,
  adminThEnd,
  adminTheadRow,
} from '../adminUi'
import {
  CategoryFormModal,
  type CategoryFormSavePayload,
} from '../components/CategoryFormModal'

/** Row style without zebra striping (stripes confuse rowspan groups) */
const catTableRow =
  'border-b border-zinc-100 bg-white transition-colors hover:bg-zinc-50/80'

const catSearchField =
  'h-9 min-h-9 box-border w-full min-w-0 rounded-lg border border-zinc-200 bg-white py-1.5 ps-9 pe-3 text-[13px] leading-normal text-zinc-900 outline-none shadow-sm transition placeholder:text-zinc-400 focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/25'

export type CategoryPair = {
  id: string
  parentEn: string
  parentAr: string
  subEn: string
  subAr: string
  /** Products assigned to this sub-category (demo seed; wire to API later) */
  productCount: number
}

const INITIAL_CATEGORIES: CategoryPair[] = [
  {
    id: '1',
    parentEn: 'Brakes',
    parentAr: 'الفرامل',
    subEn: 'Discs & drums',
    subAr: 'الأقراص والأسطوانات',
    productCount: 124,
  },
  {
    id: '2',
    parentEn: 'Brakes',
    parentAr: 'الفرامل',
    subEn: 'Pads & wear',
    subAr: 'التيل والاستهلاك',
    productCount: 89,
  },
  {
    id: '3',
    parentEn: 'Engine',
    parentAr: 'المحرك',
    subEn: 'Cooling & thermostats',
    subAr: 'التبريد والمنظمات الحرارية',
    productCount: 56,
  },
  {
    id: '4',
    parentEn: 'Engine',
    parentAr: 'المحرك',
    subEn: 'Oil & filtration',
    subAr: 'الزيت والترشيح',
    productCount: 203,
  },
  {
    id: '5',
    parentEn: 'Electrical',
    parentAr: 'الكهرباء',
    subEn: 'Sensors',
    subAr: 'الحساسات',
    productCount: 72,
  },
  {
    id: '6',
    parentEn: 'Body',
    parentAr: 'الهيكل',
    subEn: 'Bumpers & trim',
    subAr: 'الصدامات والزخرفة',
    productCount: 41,
  },
]

function matchesCategoryQuery(c: CategoryPair, q: string) {
  const raw = q.trim()
  if (!raw) return true
  const s = raw.toLowerCase()
  if (
    c.parentEn.toLowerCase().includes(s) ||
    c.parentAr.includes(raw)
  ) {
    return true
  }
  if (c.subEn.trim() === '') return false
  return c.subEn.toLowerCase().includes(s) || c.subAr.includes(raw)
}

function isParentOnlyRow(c: CategoryPair) {
  return !c.subEn.trim()
}

/** Semantic icon per parent domain — omit when unknown */
const PARENT_TYPE_ICON: Partial<Record<string, LucideIcon>> = {
  Brakes: Disc,
  Engine: Cog,
  Electrical: Zap,
  Body: CarFront,
}

function ParentHeadingCell({
  parentEn,
  parentAr,
}: {
  parentEn: string
  parentAr: string
}) {
  const Icon = PARENT_TYPE_ICON[parentEn]
  return (
    <div className="flex min-w-0 items-start gap-2 pt-0.5">
      {Icon ? (
        <Icon
          className="mt-0.5 size-4 shrink-0 text-[#1B365D]"
          strokeWidth={2}
          aria-hidden
        />
      ) : null}
      <div className="min-w-0 flex flex-col gap-0.5">
        <span className="font-bold leading-snug text-[#1B365D]" dir="ltr">
          {parentEn}
        </span>
        <span className="text-[12px] leading-snug text-[#6B7280]" dir="rtl">
          {parentAr}
        </span>
      </div>
    </div>
  )
}

function ProductCountBadge({ count }: { count: number }) {
  const label = count === 1 ? 'Part' : 'Parts'
  return (
    <span className={`${adminPrimaryChip} tabular-nums`}>
      {count} {label}
    </span>
  )
}

export function CategoriesPage() {
  const [rows, setRows] = useState<CategoryPair[]>(INITIAL_CATEGORIES)
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<CategoryPair | null>(null)

  const parentOptions = useMemo(() => {
    const set = new Set(rows.map((r) => r.parentEn))
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [rows])

  const filtered = useMemo(
    () => rows.filter((r) => matchesCategoryQuery(r, search)),
    [rows, search],
  )

  /** Group filtered rows by parent (English key); subs sorted within each group */
  const groupedFiltered = useMemo(() => {
    const map = new Map<string, CategoryPair[]>()
    for (const r of filtered) {
      const arr = map.get(r.parentEn)
      if (arr) arr.push(r)
      else map.set(r.parentEn, [r])
    }
    for (const arr of map.values()) {
      arr.sort((a, b) => {
        const aOnly = isParentOnlyRow(a)
        const bOnly = isParentOnlyRow(b)
        if (aOnly !== bOnly) return aOnly ? -1 : 1
        return a.subEn.localeCompare(b.subEn, undefined, {
          sensitivity: 'base',
        })
      })
    }
    return Array.from(map.entries()).sort((a, b) =>
      a[0].localeCompare(b[0], undefined, { sensitivity: 'base' }),
    )
  }, [filtered])

  const remove = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id))
  }

  const applySave = (payload: CategoryFormSavePayload) => {
    if (editing) {
      setRows((prev) =>
        prev.map((x) =>
          x.id === editing.id
            ? { ...x, ...payload, productCount: x.productCount }
            : x,
        ),
      )
    } else {
      setRows((prev) => [
        {
          id: crypto.randomUUID(),
          ...payload,
          productCount: 0,
        },
        ...prev,
      ])
    }
  }

  return (
    <div className={adminPageWrap}>
      <div className={adminHeaderRow}>
        <div className="min-w-0">
          <h1 className="text-lg font-bold leading-tight text-admin-navy">
            Categories
          </h1>
          <p className="text-sm text-[#6B7280]">
            Manage the categories & sub-categories of products.
          </p>
          <p className="mt-0.5 text-[12px] tabular-nums text-zinc-500">
            {filtered.length} / {rows.length} rows · {groupedFiltered.length}{' '}
            {groupedFiltered.length === 1 ? 'parent' : 'parents'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null)
            setFormOpen(true)
          }}
          className={adminPrimaryAddButton}
        >
          <Plus className="size-4" strokeWidth={2} aria-hidden />
          Add category
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm ring-1 ring-zinc-900/[0.04]">
        <div className="border-b border-zinc-100 px-4 py-2.5">
          <label htmlFor="cat-search" className="sr-only">
            Search categories
          </label>
          <div className="relative max-w-xl">
            <Search
              className="pointer-events-none absolute top-1/2 size-3.5 -translate-y-1/2 text-zinc-400 start-2.5"
              strokeWidth={2}
              aria-hidden
            />
            <input
              id="cat-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search English or Arabic…"
              dir="auto"
              autoComplete="off"
              className={catSearchField}
            />
          </div>
        </div>
        <div className="w-full overflow-x-auto">
          <table className={adminTable}>
            <thead className={adminTheadRow}>
              <tr>
                <th className={adminTh}>Parent</th>
                <th className={adminTh}>Sub-category</th>
                <th className={adminTh}>Products</th>
                <th className={adminThEnd}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-10 text-center text-[12px] text-zinc-500"
                  >
                    No categories match.
                  </td>
                </tr>
              ) : (
                groupedFiltered.flatMap(([parentEn, items], groupIdx) =>
                  items.map((r, idxInGroup) => {
                    const isFirstInGroup = idxInGroup === 0
                    const heading = items[0]
                    return (
                      <tr
                        key={r.id}
                        className={`${catTableRow} ${groupIdx > 0 && isFirstInGroup ? 'border-t border-zinc-200' : ''}`}
                      >
                        {isFirstInGroup ? (
                          <td
                            rowSpan={items.length}
                            className={`${adminTd} align-top`}
                          >
                            <ParentHeadingCell
                              parentEn={parentEn}
                              parentAr={heading.parentAr}
                            />
                          </td>
                        ) : null}
                        <td className={adminTd}>
                          {isParentOnlyRow(r) ? (
                            <span className="text-[12px] text-zinc-400">
                              —
                            </span>
                          ) : (
                            <div className="flex min-w-0 items-start gap-2">
                              <CornerDownRight
                                className="mt-0.5 size-4 shrink-0 text-admin-accent"
                                strokeWidth={2}
                                aria-hidden
                              />
                              <div className="min-w-0 flex flex-col gap-0.5">
                                <span
                                  className="font-bold leading-snug text-[#111827]"
                                  dir="ltr"
                                >
                                  {r.subEn}
                                </span>
                                <span
                                  className="text-[12px] leading-snug text-[#6B7280]"
                                  dir="rtl"
                                >
                                  {r.subAr}
                                </span>
                              </div>
                            </div>
                          )}
                        </td>
                        <td className={`${adminTd} align-middle`}>
                          <ProductCountBadge count={r.productCount} />
                        </td>
                        <td className={adminTdEnd}>
                          <div className="flex items-center justify-end gap-0.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditing(r)
                                setFormOpen(true)
                              }}
                              className={adminActionBtn}
                              aria-label={
                                isParentOnlyRow(r)
                                  ? `Edit ${r.parentEn} (parent only)`
                                  : `Edit ${r.parentEn} → ${r.subEn}`
                              }
                            >
                              <Pencil className="size-3.5" strokeWidth={2} />
                            </button>
                            <button
                              type="button"
                              onClick={() => remove(r.id)}
                              className={adminActionBtnDanger}
                              aria-label={
                                isParentOnlyRow(r)
                                  ? `Delete ${r.parentEn} (parent only)`
                                  : `Delete ${r.parentEn} → ${r.subEn}`
                              }
                            >
                              <Trash2 className="size-3.5" strokeWidth={2} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  }),
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CategoryFormModal
        open={formOpen}
        onClose={() => {
          setFormOpen(false)
          setEditing(null)
        }}
        editing={editing}
        parentOptions={parentOptions}
        onSave={applySave}
      />
    </div>
  )
}
