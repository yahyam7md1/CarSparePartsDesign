import {
  AlertTriangle,
  Package,
  PackageX,
  Star,
} from 'lucide-react'
import { Fragment, type ReactNode, useState } from 'react'
import { ChassisBadge } from '../components/ChassisBadge'
import { InlineStockClickEdit } from '../components/InlineStockClickEdit'
import { adminPageWrap } from '../adminUi'

/** Same rule as dashboard copy: qty below this stays in Low Stock. */
const LOW_STOCK_THRESHOLD = 5

const totalsStats = [
  {
    key: 'products',
    label: 'Total Products',
    value: 2_847,
    icon: Package,
  },
  {
    key: 'oos',
    label: 'Out of Stock',
    value: 34,
    icon: PackageX,
  },
  {
    key: 'featured',
    label: 'Featured Items',
    value: 42,
    icon: Star,
  },
] as const

const initialLowStock = [
  { sku: '11-12-7-567-890', name: 'Ölfilter Housing B47', qty: 3 },
  { sku: '51-51-7-161-234', name: 'Water pump N20 / N26', qty: 1 },
  { sku: 'LR-88210', name: 'Front brake pad set — ceramic', qty: 2 },
  { sku: '272-090-09-47', name: 'MAF sensor M274', qty: 4 },
  { sku: 'A0009056200', name: 'Oxygen sensor upstream', qty: 0 },
] satisfies { sku: string; name: string; qty: number }[]

const recentVehicles = [
  { brand: 'BMW', series: '3 Series (F3x)', chassis: 'F30' },
  { brand: 'Mercedes-Benz', series: 'C-Class (W205)', chassis: 'W205' },
  { brand: 'BMW', series: '5 Series (G30)', chassis: 'G30' },
  { brand: 'VW', series: 'Golf Mk7', chassis: '5G' },
  { brand: 'Audi', series: 'A4 B9', chassis: 'B9' },
] as const

const recentProducts = [
  {
    sku: 'SKU-101',
    name: 'Brake disc front vented',
    category: 'Brakes',
  },
  {
    sku: '06K-115-408',
    name: 'Oil filter cartridge',
    category: 'Filters',
  },
  {
    sku: 'LR-88210',
    name: 'Front brake pad set — ceramic',
    category: 'Brakes',
  },
  {
    sku: 'A0009056200',
    name: 'Oxygen sensor upstream',
    category: 'Electrical',
  },
  {
    sku: '272-090-09-47',
    name: 'MAF sensor M274',
    category: 'Electrical',
  },
] as const

const activityLog = [
  {
    at: '2026-05-04 14:32',
    summary: 'Admin changed price of SKU-101',
  },
  {
    at: '2026-05-04 13:45',
    summary:
      'Admin updated stock for SKU-11-12-7-567-890 from 3 to 12',
  },
  {
    at: '2026-05-04 11:02',
    summary: 'Admin merged duplicate listing for SKU-272-090-09-47',
  },
  {
    at: '2026-05-03 17:18',
    summary: 'Admin changed price of SKU-LR-88210',
  },
  {
    at: '2026-05-03 09:41',
    summary:
      'Admin set featured flag on SKU-A0009056200 (featured = true)',
  },
] as const

/** Activity log SKU: accent text only — no pill; still opens inventory when clicked */
const SKU_TEXT_LINK =
  'inline cursor-pointer border-0 bg-transparent p-0 align-baseline font-mono text-[13px] font-extrabold text-admin-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-admin-accent/40'

function timeFromActivityAt(at: string) {
  const time = at.trim().split(/\s+/)[1]
  return time ?? at
}

function splitActivityDateTime(at: string) {
  const parts = at.trim().split(/\s+/)
  return { datePart: parts[0] ?? '', timePart: parts[1] ?? '' }
}

function formatActivityDisplayDate(datePart: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datePart)) return datePart
  const [y, m, d] = datePart.split('-').map(Number)
  const date = new Date(y, (m ?? 1) - 1, d ?? 1)
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function activityDotKind(summary: string): 'price' | 'stock' {
  const s = summary.toLowerCase()
  if (s.includes('price')) return 'price'
  if (s.includes('stock')) return 'stock'
  return 'stock'
}

function renderSummaryWithSkus(
  summary: string,
  onSkuNavigate?: (token: string) => void,
): ReactNode[] {
  const re = /\b(SKU(?:-[A-Za-z0-9]+)+)\b/g
  const nodes: ReactNode[] = []
  let last = 0
  for (let m = re.exec(summary); m !== null; m = re.exec(summary)) {
    if (m.index > last) {
      nodes.push(
        <Fragment key={`t-${last}`}>{summary.slice(last, m.index)}</Fragment>,
      )
    }
    nodes.push(
      <button
        key={`sku-${m.index}`}
        type="button"
        className={SKU_TEXT_LINK}
        aria-label={`Open ${m[1]} in inventory`}
        onClick={() => onSkuNavigate?.(m[1])}
      >
        {m[1]}
      </button>,
    )
    last = m.index + m[0].length
  }
  if (last < summary.length) {
    nodes.push(
      <Fragment key={`t-${last}`}>{summary.slice(last)}</Fragment>,
    )
  }
  return nodes.length > 0 ? nodes : [<Fragment key="full">{summary}</Fragment>]
}

function CardAccentTitle({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <div className="flex gap-3 items-stretch">
      <span
        className="w-1 shrink-0 self-stretch min-h-[1.25rem] rounded-full bg-admin-accent"
        aria-hidden
      />
      <div className="min-w-0 flex-1 border-b border-zinc-100 pb-4">
        <h2 className="text-sm font-bold leading-tight text-[#111827]">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-1 text-[11px] leading-snug text-zinc-500">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export type DashboardHomeProps = {
  onNavigateToInventorySku?: (skuToken: string) => void
}

export function DashboardHome({
  onNavigateToInventorySku,
}: DashboardHomeProps) {
  const [lowStockItems, setLowStockItems] = useState(initialLowStock)
  const lowCount = lowStockItems.length

  const stats = [
    ...totalsStats.slice(0, 2),
    {
      key: 'low' as const,
      label: 'Low Stock Alert (<5)',
      value: lowCount,
      icon: AlertTriangle,
    },
    totalsStats[2],
  ]

  return (
    <div className={adminPageWrap}>
      <div className="min-w-0">
        <h1 className="text-lg font-bold leading-tight text-admin-navy">
          Dashboard
        </h1>
        <p className="text-sm text-zinc-500">
          An overview of the inventory and activity.
        </p>
      </div>

      {/* Stat cards — 2×2 on narrow viewports; refined mobile layout */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 xl:grid-cols-4">
        {stats.map(({ key, label, value, icon: Icon }) => (
          <div
            key={key}
            className="flex h-full min-h-0 flex-col rounded-xl border border-zinc-100/95 bg-white p-3 shadow-sm ring-1 ring-zinc-900/[0.035] sm:border-zinc-100 sm:p-6 sm:shadow-md sm:ring-zinc-900/[0.04]"
          >
            {/* Mobile: compact row; text column max-h matches icon tile (size-14) */}
            <div className="flex flex-1 items-center gap-3 sm:hidden">
              <span
                className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#1B365D]/10 text-[#1B365D] ring-1 ring-[#1B365D]/10"
                aria-hidden
              >
                <Icon
                  className="size-7"
                  strokeWidth={1.35}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </span>
              <div className="flex min-h-0 max-h-14 min-w-0 flex-1 flex-col justify-center gap-0.5 overflow-hidden py-px">
                <p className="font-mono tabular-nums text-lg font-bold leading-none tracking-tight text-[#111827]">
                  {value.toLocaleString()}
                </p>
                <p className="line-clamp-2 text-left text-[10px] font-normal leading-tight text-[#6B7280]">
                  {label}
                </p>
              </div>
            </div>

            {/* sm+: horizontal card */}
            <div className="hidden min-h-0 flex-1 flex-row items-center gap-5 sm:flex">
              <span
                className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-admin-navy/[0.09] text-admin-navy shadow-sm ring-1 ring-admin-navy/[0.06]"
                aria-hidden
              >
                <Icon className="size-8" strokeWidth={1.85} />
              </span>
              <div className="min-w-0 flex flex-col gap-1">
                <p className="font-mono tabular-nums text-3xl font-bold leading-none tracking-tight text-[#111827]">
                  {value.toLocaleString()}
                </p>
                <p className="text-sm font-semibold leading-snug text-[#6B7280]">
                  {label}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Two columns: Low stock · Activity log */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:items-start">
        {/* Low stock */}
        <section className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-md">
          <div className="px-6 py-4">
            <CardAccentTitle
             title="Low Stock Items" 
             subtitle="Items with stock below 5 are highlighted, edit stock directly to update."
             />

            {lowStockItems.length === 0 ? (
              <p className="mt-4 py-8 text-center text-[12px] leading-relaxed text-zinc-500">
                Nothing below threshold — stock at or above{' '}
                {LOW_STOCK_THRESHOLD} is not shown here.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-zinc-100">
                {lowStockItems.map((item) => (
                  <li
                    key={item.sku}
                    className="flex min-w-0 items-center gap-2 py-3 first:pt-0 hover:bg-zinc-50/50"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-[11px] text-zinc-600">
                        {item.sku}
                      </p>
                      <p
                        className="truncate text-[12px] font-medium leading-tight text-zinc-900"
                        dir="auto"
                        title={item.name}
                      >
                        {item.name}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <InlineStockClickEdit
                        initialValue={item.qty}
                        key={item.sku}
                        className="justify-end"
                        onCommittedChange={(next) => {
                          setLowStockItems((prev) =>
                            prev
                              .map((row) =>
                                row.sku === item.sku
                                  ? { ...row, qty: next }
                                  : row,
                              )
                              .filter(
                                (row) =>
                                  row.qty < LOW_STOCK_THRESHOLD,
                              ),
                          )
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Activity log — timeline */}
        <section className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-md">
          <div className="px-6 py-4">
            <CardAccentTitle
              title="Activity log"
              subtitle="Audit trail for admin changes — catch pricing and data mistakes early."
            />

            <div className="relative mt-6">
              <div
                className="pointer-events-none absolute top-3 bottom-3 start-[15px] w-px bg-zinc-200"
                aria-hidden
              />

              <ul className="relative m-0 list-none space-y-8 p-0">
                {activityLog.map((entry) => {
                  const kind = activityDotKind(entry.summary)
                  const dotClass =
                    kind === 'price'
                      ? 'bg-admin-accent'
                      : 'bg-zinc-400'

                  return (
                    <li
                      key={`${entry.at}-${entry.summary}`}
                      className="relative flex gap-4"
                    >
                      <div className="relative z-[1] flex w-8 shrink-0 justify-center pt-0.5">
                        <span
                          className={`size-2.5 shrink-0 rounded-full ring-[5px] ring-white ${dotClass}`}
                          aria-hidden
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-start sm:gap-5">
                        <div className="flex shrink-0 flex-col gap-0.5 pt-px sm:w-[min(100%,7.25rem)]">
                          <span className="tabular-nums text-[10px] font-medium leading-snug text-zinc-400">
                            {formatActivityDisplayDate(
                              splitActivityDateTime(entry.at).datePart,
                            )}
                          </span>
                          <time
                            dateTime={entry.at.replace(' ', 'T')}
                            className="tabular-nums text-[11px] font-medium leading-snug text-zinc-500"
                          >
                            {timeFromActivityAt(entry.at)}
                          </time>
                        </div>
                        <p
                          className="min-w-0 flex-1 text-[13px] leading-relaxed text-[#111827]"
                          dir="auto"
                        >
                          {renderSummaryWithSkus(
                            entry.summary,
                            onNavigateToInventorySku,
                          )}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* Recently added vehicles & products */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:items-start">
        <section className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-md">
          <div className="px-6 py-4">
            <CardAccentTitle 
            title="Recently Added Vehicles"
            subtitle="Vehicles added to the system recently." />

            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse border-0 text-[13px] leading-snug">
                <thead>
                  <tr className="border-b border-zinc-200/80 bg-transparent">
                    <th className="py-2 pb-3 ps-0 pe-3 text-start text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                      Make
                    </th>
                    <th className="py-2 pb-3 ps-0 pe-3 text-start text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                      Series
                    </th>
                    <th className="py-2 pb-3 ps-0 pe-0 text-start text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                      Chassis
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentVehicles.map((v) => (
                    <tr
                      key={`${v.brand}-${v.series}-${v.chassis}`}
                      className="border-b border-zinc-100 last:border-0 hover:bg-zinc-50/60"
                    >
                      <td className="whitespace-nowrap py-3 pe-3 ps-0 align-middle font-bold text-[#111827]">
                        {v.brand}
                      </td>
                      <td className="max-w-[10rem] truncate py-3 pe-3 ps-0 align-middle text-zinc-600">
                        <span dir="auto" title={v.series}>
                          {v.series}
                        </span>
                      </td>
                      <td className="py-3 ps-0 pe-0 align-middle">
                        <ChassisBadge code={v.chassis} variant="soft" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-md">
          <div className="px-6 py-4">
            <CardAccentTitle 
            title="Recently Added Products"
            subtitle="Products added to the system recently." />

            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse border-0 text-[13px] leading-snug">
                <thead>
                  <tr className="border-b border-zinc-200/80 bg-transparent">
                    <th className="py-2 pb-3 ps-0 pe-3 text-start text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                      SKU
                    </th>
                    <th className="py-2 pb-3 ps-0 pe-3 text-start text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                      Product
                    </th>
                    <th className="py-2 pb-3 ps-0 pe-0 text-start text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                      Category
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentProducts.map((p) => (
                    <tr
                      key={p.sku}
                      className="border-b border-zinc-100 last:border-0 hover:bg-zinc-50/60"
                    >
                      <td className="py-3 pe-3 ps-0 align-middle font-mono text-[12px] font-bold text-[#111827]">
                        {p.sku}
                      </td>
                      <td className="max-w-[min(100%,14rem)] truncate py-3 pe-3 ps-0 align-middle text-zinc-600">
                        <span dir="auto" title={p.name}>
                          {p.name}
                        </span>
                      </td>
                      <td className="whitespace-nowrap py-3 ps-0 pe-0 align-middle text-zinc-700">
                        {p.category}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
