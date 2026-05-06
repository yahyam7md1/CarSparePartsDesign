import { ChevronDown } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { useShopLanguage } from '../context/ShopLanguageContext'
import {
  LISTING_BRAND_CHIPS,
  LISTING_CATEGORY_TREE,
} from '../data/listingFilterConfig'
import { shopNavStrings } from '../i18n/shopNavStrings'

const MIN_PRICE_BOUND = 0
const MAX_PRICE_BOUND = 2000
const PRICE_STEP = 10

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n))
}

export function ShopProductFiltersSidebar({
  showListingTitle = true,
  className = '',
  /** When true (desktop column): scroll inside the card; left scrollbar; max height. */
  innerScroll = true,
}: {
  showListingTitle?: boolean
  className?: string
  innerScroll?: boolean
}) {
  const { lang } = useShopLanguage()
  const t = shopNavStrings(lang)
  const contentDir = lang === 'ar' ? 'rtl' : 'ltr'

  const [activeBrands, setActiveBrands] = useState<Set<string>>(() => new Set())
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    for (const c of LISTING_CATEGORY_TREE) {
      init[c.id] = true
    }
    return init
  })
  const [selectedSubs, setSelectedSubs] = useState<Set<string>>(() => new Set())
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(800)

  const toggleBrand = useCallback((id: string) => {
    setActiveBrands((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const toggleExpanded = useCallback((id: string) => {
    setExpandedCats((p) => ({ ...p, [id]: !p[id] }))
  }, [])

  const toggleSub = useCallback((id: string) => {
    setSelectedSubs((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const onMinSlider = useCallback(
    (v: number) => {
      const c = clamp(v, MIN_PRICE_BOUND, maxPrice - PRICE_STEP)
      setMinPrice(c)
    },
    [maxPrice],
  )

  const onMaxSlider = useCallback(
    (v: number) => {
      const c = clamp(v, minPrice + PRICE_STEP, MAX_PRICE_BOUND)
      setMaxPrice(c)
    },
    [minPrice],
  )

  const fillStyle = useMemo(() => {
    const start = (minPrice / MAX_PRICE_BOUND) * 100
    const width = ((maxPrice - minPrice) / MAX_PRICE_BOUND) * 100
    return { insetInlineStart: `${start}%`, width: `${width}%` }
  }, [minPrice, maxPrice])

  const minInputId = 'listing-price-min'
  const maxInputId = 'listing-price-max'

  const filterBody = (
    <>
      {/* Car manufacturer — brand chips */}
      <div className={`border-b border-gray-100 pb-5 ${showListingTitle ? 'mt-5' : 'mt-0'}`}>
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
          {t.listingManufacturerHeading}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {LISTING_BRAND_CHIPS.map(({ id, name, Icon }) => {
            const active = activeBrands.has(id)
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleBrand(id)}
                className={`flex min-h-[3.25rem] flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-center transition ${
                  active
                    ? 'border-[#1B365D] bg-[#1B365D]/[0.08] shadow-[inset_0_0_0_1px_rgb(27_54_93_/0.12)]'
                    : 'border-gray-200/90 bg-white hover:border-gray-300 hover:bg-gray-50/80'
                }`}
              >
                <Icon
                  aria-hidden
                  className={`h-5 w-auto shrink-0 max-w-[4rem] ${
                    active ? 'text-[#1B365D]' : 'text-[#6B7280]'
                  }`}
                />
                <span
                  className={`text-[11px] font-semibold leading-tight sm:text-xs ${
                    active ? 'text-[#1B365D]' : 'text-[#374151]'
                  }`}
                >
                  {name[lang]}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Hierarchical part categories */}
      <div className="mt-5 border-b border-gray-100 pb-5">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
          {t.listingPartCategoryHeading}
        </p>
        <ul className="flex flex-col gap-0 text-sm" role="tree">
          {LISTING_CATEGORY_TREE.map((cat) => {
            const expanded = expandedCats[cat.id] ?? true
            return (
              <li key={cat.id} className="border-b border-gray-50 last:border-b-0" role="none">
                <button
                  type="button"
                  role="treeitem"
                  aria-expanded={expanded}
                  onClick={() => toggleExpanded(cat.id)}
                  className="flex w-full items-center gap-2 rounded-lg px-1 py-2.5 text-start transition hover:bg-gray-50/90 -mx-1"
                >
                  <ChevronDown
                    className={`size-4 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                      expanded ? 'rotate-0' : '-rotate-90 rtl:rotate-90'
                    }`}
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="font-bold text-[#1B365D]">{cat.label[lang]}</span>
                </button>
                {expanded ? (
                  <ul
                    className="ms-1 border-s border-gray-200/90 ps-3 pb-2 pt-0.5"
                    role="group"
                  >
                    {cat.children.map((sub) => {
                      const checked = selectedSubs.has(sub.id)
                      return (
                        <li key={sub.id}>
                          <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-[13px] text-[#374151]">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleSub(sub.id)}
                              className="size-4 shrink-0 rounded border-gray-300 text-[#5f9bfe] focus:ring-[#5f9bfe]"
                            />
                            <span>{sub.label[lang]}</span>
                          </label>
                        </li>
                      )
                    })}
                  </ul>
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>

      {/* Price range */}
      <div className="mt-5">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
          {t.listingPriceRangeHeading}
        </p>

        <div className="shop-dual-range px-0.5">
          <div className="shop-dual-range__track" aria-hidden />
          <div className="shop-dual-range__fill" style={fillStyle} aria-hidden />
          <input
            type="range"
            className="shop-dual-range-min"
            min={MIN_PRICE_BOUND}
            max={maxPrice - PRICE_STEP}
            step={PRICE_STEP}
            value={minPrice}
            aria-label={t.listingPriceMinLabel}
            onChange={(e) => onMinSlider(Number(e.target.value))}
          />
          <input
            type="range"
            className="shop-dual-range-max"
            min={minPrice + PRICE_STEP}
            max={MAX_PRICE_BOUND}
            step={PRICE_STEP}
            value={maxPrice}
            aria-label={t.listingPriceMaxLabel}
            onChange={(e) => onMaxSlider(Number(e.target.value))}
          />
        </div>

        <div className="mt-4 flex gap-3">
          <div className="min-w-0 flex-1">
            <label htmlFor={minInputId} className="mb-1 block text-[11px] font-medium text-[#6B7280]">
              {t.listingPriceMinLabel}
            </label>
            <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-[#F9FAFB] px-2 py-1.5 shadow-inner">
              <span className="text-xs font-medium text-[#6B7280]" aria-hidden>
                €
              </span>
              <input
                id={minInputId}
                type="number"
                inputMode="numeric"
                min={MIN_PRICE_BOUND}
                max={maxPrice - PRICE_STEP}
                step={PRICE_STEP}
                value={minPrice}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  if (Number.isNaN(v)) return
                  onMinSlider(v)
                }}
                className="w-full min-w-0 border-0 bg-transparent py-0.5 text-sm font-semibold tabular-nums text-[#111827] outline-none focus:ring-0"
              />
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <label htmlFor={maxInputId} className="mb-1 block text-[11px] font-medium text-[#6B7280]">
              {t.listingPriceMaxLabel}
            </label>
            <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-[#F9FAFB] px-2 py-1.5 shadow-inner">
              <span className="text-xs font-medium text-[#6B7280]" aria-hidden>
                €
              </span>
              <input
                id={maxInputId}
                type="number"
                inputMode="numeric"
                min={minPrice + PRICE_STEP}
                max={MAX_PRICE_BOUND}
                step={PRICE_STEP}
                value={maxPrice}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  if (Number.isNaN(v)) return
                  onMaxSlider(v)
                }}
                className="w-full min-w-0 border-0 bg-transparent py-0.5 text-sm font-semibold tabular-nums text-[#111827] outline-none focus:ring-0"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )

  if (innerScroll) {
    return (
      <div
        className={`flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm lg:max-h-[calc(100dvh-6.5rem)] ${className}`.trim()}
      >
        {showListingTitle ? (
          <h2 className="shrink-0 border-b border-gray-100 px-4 pb-3 pt-4 text-base font-semibold text-[#1B365D] sm:px-5 sm:pt-5">
            {t.listingFilters}
          </h2>
        ) : null}
        {/*
          direction:rtl on the scrollport moves the vertical scrollbar to the inner-start edge
          (left in LTR). Inner wrapper restores text direction for EN/AR content.
        */}
        <div className="shop-filters-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain [direction:rtl]">
          <div
            className={`px-4 pb-4 sm:px-5 sm:pb-5 ${showListingTitle ? 'pt-0' : 'pt-4'}`}
            dir={contentDir}
          >
            {filterBody}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5 ${className}`.trim()}
    >
      {showListingTitle ? (
        <h2 className="text-base font-semibold text-[#1B365D]">{t.listingFilters}</h2>
      ) : null}
      {filterBody}
    </div>
  )
}
