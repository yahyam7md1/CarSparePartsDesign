import { ArrowUpDown, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { ShopFloatingWhatsApp } from '../components/ShopFloatingWhatsApp'
import { ShopFooter } from '../components/ShopFooter'
import { ShopProductFiltersSidebar } from '../components/ShopProductFiltersSidebar'
import { ShopProductCard } from '../components/ShopProductCard'
import { ShopStickyNav } from '../components/ShopStickyNav'
import { useShopLanguage } from '../context/ShopLanguageContext'
import {
  SHOP_DEMO_IMAGES,
  SHOP_DEMO_PRODUCT_LINES,
} from '../data/shopDemoProducts'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { shopNavStrings } from '../i18n/shopNavStrings'

const DEMO_LISTING_COUNT = 12

export function ShopProductsListingPage() {
  const { lang } = useShopLanguage()
  const t = shopNavStrings(lang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  const isLg = useMediaQuery('(min-width: 1024px)')
  const [listingQuery, setListingQuery] = useState('')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const rows = SHOP_DEMO_PRODUCT_LINES[lang]
  const listingItems = useMemo(() => {
    return Array.from({ length: DEMO_LISTING_COUNT }, (_, i) => {
      const line = rows[i % rows.length] ?? rows[0]
      const src = SHOP_DEMO_IMAGES[i % SHOP_DEMO_IMAGES.length]
      return { key: `p-${i}`, line, src }
    })
  }, [rows])

  const decreaseQtyLabel = lang === 'ar' ? 'تقليل الكمية' : 'Decrease quantity'
  const increaseQtyLabel = lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'

  useEffect(() => {
    if (isLg) setMobileFiltersOpen(false)
  }, [isLg])

  useEffect(() => {
    if (typeof document === 'undefined') return
    if (!isLg && mobileFiltersOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
    return undefined
  }, [isLg, mobileFiltersOpen])

  useEffect(() => {
    if (!mobileFiltersOpen) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileFiltersOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileFiltersOpen])

  const searchInputClass = (hasClear: boolean) =>
    `h-12 w-full min-h-12 rounded-xl border border-gray-200/95 bg-white py-2.5 ps-[2.75rem] text-[15px] leading-snug text-[#111827] shadow-sm outline-none transition-[color,box-shadow,border-color] duration-150 placeholder:text-[#9CA3AF] focus-visible:border-[#5f9bfe] focus-visible:shadow-[0_0_0_4px_rgba(95,155,254,0.18)] focus-visible:ring-2 focus-visible:ring-[#5f9bfe]/35 sm:h-14 sm:ps-14 sm:text-base ${hasClear ? 'pe-11 sm:pe-12' : 'pe-4 sm:pe-5'}`

  return (
    <div
      className="min-h-dvh bg-[#F9FAFB] text-[#111827]"
      dir={dir}
      lang={lang}
    >
      <ShopStickyNav />

      <main className="mx-auto w-full max-w-7xl px-4 pb-8 pt-4 sm:px-6 lg:py-10">
        <h1 className="sr-only">{t.listingTitle}</h1>

        <div className="flex flex-col gap-0 lg:flex-row lg:items-start lg:gap-8">
          {/* Desktop sidebar only */}
          {isLg ? (
            <aside className="w-full shrink-0 lg:sticky lg:top-24 lg:w-1/4 lg:self-start">
              <ShopProductFiltersSidebar />
            </aside>
          ) : null}

          {/* Main column */}
          <div className="flex min-w-0 flex-1 flex-col gap-3 lg:w-3/4 lg:gap-4">
            {/* Mobile: sticky search + filter (single row) */}
            <div className="lg:hidden">
              <div className="sticky top-14 z-40 -mx-4 border-b border-gray-200/70 bg-[#F9FAFB]/95 px-4 py-3 shadow-[0_1px_0_rgb(0_0_0_/0.04)] backdrop-blur-sm supports-[backdrop-filter]:bg-[#F9FAFB]/88">
                <div className="relative flex items-stretch gap-2">
                  <div className="min-w-0 flex-1" role="search" aria-label={t.listingSearchLabel}>
                    <label htmlFor="listing-search-mobile" className="sr-only">
                      {t.listingSearchLabel}
                    </label>
                    <div className="relative w-full">
                      <Search
                        className="pointer-events-none absolute start-3 top-1/2 z-[1] size-[18px] -translate-y-1/2 text-[#6B7280] sm:start-4 sm:size-5"
                        strokeWidth={2}
                        aria-hidden
                      />
                      <input
                        id="listing-search-mobile"
                        type="search"
                        value={listingQuery}
                        onChange={(e) => setListingQuery(e.target.value)}
                        placeholder={t.listingGridSearchPlaceholder}
                        autoComplete="off"
                        dir="auto"
                        className={searchInputClass(Boolean(listingQuery))}
                      />
                      {listingQuery ? (
                        <button
                          type="button"
                          className="absolute end-2 top-1/2 z-[1] flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#6B7280] transition hover:bg-gray-100 hover:text-[#374151] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f9bfe]"
                          onClick={() => setListingQuery('')}
                          aria-label={t.listingGridSearchClear}
                        >
                          <X className="size-4 shrink-0" strokeWidth={2} aria-hidden />
                        </button>
                      ) : null}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="relative flex h-12 shrink-0 items-center justify-center rounded-xl border border-gray-200/95 bg-white px-3.5 shadow-sm outline-none transition active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#5f9bfe]/40 sm:h-14"
                    onClick={() => setMobileFiltersOpen((o) => !o)}
                    aria-expanded={mobileFiltersOpen}
                    aria-controls="listing-filters-popover"
                    aria-label={t.listingFilters}
                  >
                    <SlidersHorizontal
                      className="size-5 text-[#1B365D]"
                      strokeWidth={2}
                      aria-hidden
                    />
                  </button>

                  {mobileFiltersOpen ? (
                    <>
                      <button
                        type="button"
                        className="fixed inset-0 z-[35] bg-zinc-900/30"
                        aria-hidden
                        tabIndex={-1}
                        onClick={() => setMobileFiltersOpen(false)}
                      />
                      <div
                        id="listing-filters-popover"
                        className="absolute end-0 top-[calc(100%+0.5rem)] z-[45] flex max-h-[min(90dvh,42rem)] w-[min(calc(100vw-2rem),24rem)] flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl ring-1 ring-black/5"
                        role="dialog"
                        aria-modal="true"
                        aria-label={t.listingFilters}
                      >
                        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-3 py-2.5">
                          <span className="text-sm font-semibold text-[#1B365D]">
                            {t.listingFilters}
                          </span>
                          <button
                            type="button"
                            onClick={() => setMobileFiltersOpen(false)}
                            className="flex size-9 items-center justify-center rounded-lg text-[#6B7280] transition hover:bg-gray-100 hover:text-[#111827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5f9bfe]"
                            aria-label={t.listingFilterSheetClose}
                          >
                            <X className="size-5" strokeWidth={2} aria-hidden />
                          </button>
                        </div>
                        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
                          <ShopProductFiltersSidebar
                            showListingTitle={false}
                            innerScroll={false}
                            className="border-0 p-0 shadow-none"
                          />
                        </div>
                      </div>
                    </>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Desktop: full-width search (non-sticky) */}
            <div className="hidden w-full lg:block" role="search" aria-label={t.listingSearchLabel}>
              <label htmlFor="listing-search-desktop" className="sr-only">
                {t.listingSearchLabel}
              </label>
              <div className="relative w-full">
                <Search
                  className="pointer-events-none absolute start-4 top-1/2 z-[1] size-5 -translate-y-1/2 text-[#6B7280]"
                  strokeWidth={2}
                  aria-hidden
                />
                <input
                  id="listing-search-desktop"
                  type="search"
                  value={listingQuery}
                  onChange={(e) => setListingQuery(e.target.value)}
                  placeholder={t.listingGridSearchPlaceholder}
                  autoComplete="off"
                  className={searchInputClass(Boolean(listingQuery))}
                  dir="auto"
                />
                {listingQuery ? (
                  <button
                    type="button"
                    className="absolute end-2.5 top-1/2 z-[1] flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#6B7280] transition hover:bg-gray-100 hover:text-[#374151] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f9bfe]"
                    onClick={() => setListingQuery('')}
                    aria-label={t.listingGridSearchClear}
                  >
                    <X className="size-4 shrink-0" strokeWidth={2} aria-hidden />
                  </button>
                ) : null}
              </div>
            </div>

            {/* Slim toolbar */}
            <div
              className="flex flex-col gap-2.5 border-0 bg-transparent py-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-2"
              aria-label={t.listingToolbarAria}
            >
              <p className="text-[13px] leading-snug text-[#6B7280] sm:text-sm">
                <span className="font-medium tabular-nums text-[#111827]">
                  {DEMO_LISTING_COUNT}
                </span>{' '}
                {t.listingResultsSuffix}
              </p>
              <div className="flex items-center gap-2 sm:justify-end">
                <ArrowUpDown
                  className="size-4 shrink-0 text-[#6B7280]"
                  strokeWidth={2}
                  aria-hidden
                />
                <label htmlFor="listing-sort" className="sr-only">
                  {t.listingSortBy}
                </label>
                <span className="text-[13px] text-[#6B7280] sm:text-sm">{t.listingSortBy}</span>
                <div className="relative min-w-0">
                  <select
                    id="listing-sort"
                    className="w-full min-w-0 max-w-[min(100%,16rem)] cursor-pointer appearance-none rounded-md border-0 bg-transparent py-0.5 pe-6 ps-0 text-[13px] font-medium text-[#374151] outline-none transition hover:text-[#111827] focus-visible:ring-2 focus-visible:ring-[#5f9bfe]/35 focus-visible:ring-offset-0 sm:text-sm"
                    defaultValue="relevance"
                  >
                    <option value="relevance">{t.listingSortRelevance}</option>
                    <option value="price-asc">{t.listingSortPriceLow}</option>
                    <option value="price-desc">{t.listingSortPriceHigh}</option>
                    <option value="newest">{t.listingSortNewest}</option>
                  </select>
                  <span
                    className="pointer-events-none absolute end-0 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
                    aria-hidden
                  >
                    <ChevronDown className="size-3.5" strokeWidth={2} />
                  </span>
                </div>
              </div>
            </div>

            {/* Product grid — 2 cols mobile, 3 cols lg */}
            <ul className="grid list-none grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
              {listingItems.map(({ key, line, src }) => (
                <li key={key} className="flex h-full min-h-0">
                  <ShopProductCard
                    src={src}
                    line={line}
                    productHref={`/shop/products/${key}`}
                    addToCartLabel={t.addToCart}
                    addToCartShort={t.addToCartShort}
                    decreaseQtyLabel={decreaseQtyLabel}
                    increaseQtyLabel={increaseQtyLabel}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <ShopFooter />
      <ShopFloatingWhatsApp />
    </div>
  )
}
