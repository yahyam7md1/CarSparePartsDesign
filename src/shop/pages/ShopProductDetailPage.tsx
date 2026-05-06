import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
} from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { useParams } from 'react-router-dom'
import sparepart from '../assets/sparepart.jpg'
import sparepart2 from '../assets/sparepart2.webp'
import sparepart3 from '../assets/sparepart3.jpg'
import sparepart4 from '../assets/sparepart4.jpg'
import { ShopFloatingWhatsApp } from '../components/ShopFloatingWhatsApp'
import { ShopFooter } from '../components/ShopFooter'
import { ShopStickyNav } from '../components/ShopStickyNav'
import { SHOP_WHATSAPP_MSISDN } from '../constants/whatsapp'
import { useShopCart } from '../context/ShopCartContext'
import { useShopLanguage } from '../context/ShopLanguageContext'
import { SHOP_DEMO_PRODUCT_LINES } from '../data/shopDemoProducts'
import { shopNavStrings } from '../i18n/shopNavStrings'

const GALLERY_IMAGES = [sparepart, sparepart2, sparepart3, sparepart4] as const

const OEM_REFERENCE = '0 986 479 156'

/** Main table rows (OEM sits in a separate footer block below the list). */
const SPECS_EN: { label: string; breadcrumb?: readonly [string, string]; value?: string }[] = [
  { label: 'Manufacturer', value: 'BOSCH' },
  { label: 'Dimensions', value: '312 × 28 × 46 mm' },
  { label: 'Weight', value: '2.4 kg' },
  { label: 'Category', breadcrumb: ['Brakes', 'Pads'] },
]

const SPECS_AR: { label: string; breadcrumb?: readonly [string, string]; value?: string }[] = [
  { label: 'الشركة المصنعة', value: 'BOSCH' },
  { label: 'الأبعاد', value: '312 × 28 × 46 مم' },
  { label: 'الوزن', value: '2.4 كجم' },
  { label: 'الفئة', breadcrumb: ['فرامل', 'تيل فرامل'] },
]

export function ShopProductDetailPage() {
  const { productSlug } = useParams<{ productSlug: string }>()
  const { lang } = useShopLanguage()
  const { addToCart } = useShopCart()
  const t = shopNavStrings(lang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  const demoLine = SHOP_DEMO_PRODUCT_LINES[lang][0]
  const [activeImage, setActiveImage] = useState(0)
  const [qty, setQty] = useState(1)

  const decreaseQtyLabel = lang === 'ar' ? 'تقليل الكمية' : 'Decrease quantity'
  const increaseQtyLabel = lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'

  const descriptionText = useMemo(() => {
    if (lang === 'ar') {
      return 'قطعة أصلية بجودة OEM مصممة للتوافق مع مجموعات محددة من المنصات الألمانية. يُنصَح بالتركيب من قبل فني مؤهل. تتضمن العبوة جميع المشابك اللازمة حسب التطبيق.'
    }
    return 'Genuine-quality part engineered for OEM fitment on select German platforms. Professional installation recommended. Packaging includes all required mounting hardware where applicable.'
  }, [lang])

  const goPrev = useCallback(() => {
    setActiveImage((i) => (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)
  }, [])

  const goNext = useCallback(() => {
    setActiveImage((i) => (i + 1) % GALLERY_IMAGES.length)
  }, [])

  const specs = lang === 'ar' ? SPECS_AR : SPECS_EN

  const title = demoLine?.name ?? 'Product'
  const skuId =
    productSlug?.replaceAll('-', '').slice(0, 12).toUpperCase() || 'GG-PART-001'

  const productHref = useMemo(
    () => `/shop/products/${productSlug ?? 'view'}`,
    [productSlug],
  )
  const cartProductId = useMemo(
    () => `slug:${productSlug ?? 'view'}`,
    [productSlug],
  )

  const whatsappPdpHref = useMemo(() => {
    const text =
      lang === 'ar'
        ? `مرحباً، لدي سؤال تقني بخصوص: ${title} (${t.productDetailSku}: ${skuId})`
        : `Hello, I have a technical question about: ${title} (${t.productDetailSku}: ${skuId})`
    return `https://wa.me/${SHOP_WHATSAPP_MSISDN}?text=${encodeURIComponent(text)}`
  }, [lang, skuId, t, title])

  const handleAddToCart = useCallback(() => {
    const line = demoLine
    if (!line) return
    addToCart({
      id: cartProductId,
      productHref,
      image: GALLERY_IMAGES[activeImage],
      brand: line.brand,
      name: line.name,
      descriptionSnapshot: line.description || descriptionText,
      priceDisplay: line.price,
      qty,
    })
    setQty(1)
  }, [addToCart, cartProductId, productHref, demoLine, activeImage, qty, descriptionText])

  return (
    <div
      className="min-h-dvh bg-[#F9FAFB] text-[#111827]"
      dir={dir}
      lang={lang}
    >
      <ShopStickyNav />

      <main className="pt-12 pb-24 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 lg:gap-y-8">
            {/* Mobile: gallery → price/buy → description → specs. Desktop: gallery (left) | price, description, specs (right column) */}
            <section
              aria-label={t.productDetailGalleryAria}
              className="order-1 self-start lg:col-span-7 lg:col-start-1 lg:row-span-3 lg:row-start-2"
            >
                <div className="group/main relative">
                  <div className="aspect-square overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex size-full items-center justify-center bg-white p-4 sm:p-8">
                      <img
                        src={GALLERY_IMAGES[activeImage]}
                        alt={demoLine?.alt ?? ''}
                        className="max-h-full max-w-full object-contain object-center"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={goPrev}
                    className="absolute start-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200/90 bg-white/95 text-[#1B365D] opacity-0 shadow-md backdrop-blur-sm transition-opacity duration-200 hover:bg-gray-50 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5f9bfe] group-hover/main:opacity-100"
                    aria-label={t.productDetailPrevImage}
                  >
                    <ChevronLeft className="size-6" strokeWidth={1.75} aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="absolute end-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200/90 bg-white/95 text-[#1B365D] opacity-0 shadow-md backdrop-blur-sm transition-opacity duration-200 hover:bg-gray-50 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5f9bfe] group-hover/main:opacity-100"
                    aria-label={t.productDetailNextImage}
                  >
                    <ChevronRight className="size-6" strokeWidth={1.75} aria-hidden />
                  </button>
                </div>

                <div className="mt-4 -mx-1 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent]">
                  <div className="flex w-max min-w-full gap-2.5 px-1">
                    {GALLERY_IMAGES.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setActiveImage(i)}
                        className={`relative size-[4.25rem] shrink-0 overflow-hidden rounded-xl border-2 bg-white transition sm:size-[4.75rem] ${
                          activeImage === i
                            ? 'border-[#1B365D]'
                            : 'border-gray-200/90 opacity-60 hover:opacity-90'
                        }`}
                        aria-label={`${lang === 'ar' ? 'صورة' : 'Image'} ${i + 1}`}
                        aria-pressed={activeImage === i}
                      >
                        <img
                          src={src}
                          alt=""
                          className="size-full object-contain p-1.5"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              <section
                id="product-buy-box"
                className="order-2 self-start rounded-2xl border border-gray-200 bg-white p-8 shadow-[0_4px_24px_-4px_rgb(0_0_0_/0.08)] lg:col-span-5 lg:col-start-8 lg:row-start-2"
                aria-label={t.productDetailBuyBoxAria}
              >
                <div className="border-b border-gray-100 pb-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                    {demoLine?.brand ?? '—'}
                  </p>
                  <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl">
                    {title}
                  </h1>
                  <p className="mt-2 text-sm text-[#6B7280]">
                    <span className="text-emerald-700">{t.productDetailInStock}</span>
                  </p>
                </div>

                <div className="pt-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                    {t.productDetailPriceLabel}
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="text-4xl font-bold tabular-nums tracking-tight text-[#1B365D] sm:text-5xl">
                      {demoLine?.price ?? '—'}
                    </p>
                    {demoLine?.compareAt ? (
                      <span className="text-base font-medium tabular-nums text-[#9CA3AF] line-through sm:text-lg">
                        {demoLine.compareAt}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-xs text-[#6B7280]">{t.productDetailVatNote}</p>
                </div>

                <div className="mt-8 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-stretch">
                  <div
                    className="flex h-14 min-h-[3.5rem] w-full min-w-0 max-w-[11.5rem] items-stretch overflow-hidden rounded-xl border-2 border-gray-200 bg-[#F9FAFB] text-[#1B365D] shadow-inner sm:shrink-0"
                    aria-label={title}
                  >
                    <button
                      type="button"
                      className="flex w-12 shrink-0 items-center justify-center text-[#1B365D] transition hover:bg-gray-200/80 active:bg-gray-200 disabled:pointer-events-none disabled:opacity-35"
                      aria-label={decreaseQtyLabel}
                      disabled={qty <= 1}
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                    >
                      <Minus className="size-5" strokeWidth={2} aria-hidden />
                    </button>
                    <span className="flex min-w-0 flex-1 select-none items-center justify-center px-2 text-base font-bold tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      className="flex w-12 shrink-0 items-center justify-center text-[#1B365D] transition hover:bg-gray-200/80 active:bg-gray-200"
                      aria-label={increaseQtyLabel}
                      onClick={() => setQty((q) => Math.min(99, q + 1))}
                    >
                      <Plus className="size-5" strokeWidth={2} aria-hidden />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="flex h-14 min-h-[3.5rem] min-w-0 flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#1B365D] px-6 text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#152a4a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] active:scale-[0.99]"
                    onClick={handleAddToCart}
                  >
                    <ShoppingCart className="size-5 shrink-0 opacity-95" strokeWidth={2} aria-hidden />
                    {t.addToCart}
                  </button>
                </div>

                <div className="mt-6 border-t border-gray-100 pt-6">
                  <a
                    href={whatsappPdpHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex w-full items-center justify-center gap-2.5 rounded-xl border border-gray-100 bg-[#F9FAFB]/80 px-4 py-3.5 text-center text-[13px] font-medium leading-snug text-[#4B5563] transition hover:border-gray-200 hover:bg-white hover:text-[#1B365D]"
                  >
                    <FaWhatsapp
                      className="size-[18px] shrink-0 text-[#25D366]"
                      aria-hidden
                    />
                    <span>{t.productDetailAskSpecialist}</span>
                  </a>
                </div>
              </section>

              <section className="order-3 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5 lg:col-start-8 lg:row-start-3 lg:self-start">
                <h2 className="text-lg font-semibold text-[#1B365D]">{t.productDetailDescription}</h2>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-[#374151] sm:text-[15px]">
                  {demoLine?.description ?? descriptionText}
                </p>
              </section>

              <section className="order-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5 lg:col-start-8 lg:row-start-4 lg:self-start">
                <h2 className="text-lg font-semibold text-[#1B365D]">{t.productDetailTechnicalSpecs}</h2>
                <dl className="mt-5 divide-y divide-gray-100">
                  {specs.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-0.5 py-3 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="text-[13px] font-medium text-[#6B7280]">{row.label}</dt>
                      <dd className="text-sm font-semibold text-[#111827] sm:text-end">
                        {row.breadcrumb ? (
                          <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 sm:justify-end">
                            <span>{row.breadcrumb[0]}</span>
                            <span className="font-normal text-[#9CA3AF]" aria-hidden>
                              ›
                            </span>
                            <span>{row.breadcrumb[1]}</span>
                          </span>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 border-t border-gray-100 pt-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                    {t.heroOemLabel}
                  </p>
                  <p className="mt-1.5 font-mono text-sm font-medium text-[#374151]">{OEM_REFERENCE}</p>
                </div>
              </section>
          </div>
        </div>
      </main>

      <ShopFooter />

      {/* Mobile quick-buy bar — desktop uses full buy box in-column */}
      <section
        className="fixed inset-x-0 bottom-0 z-[45] border-t border-gray-200 bg-white/95 shadow-[0_-8px_30px_-8px_rgb(0_0_0_/0.12)] backdrop-blur-md lg:hidden"
        aria-label={t.productDetailStickyBuyAria}
        style={{
          paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 pt-3">
          <div className="size-12 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white">
            <img
              src={GALLERY_IMAGES[activeImage]}
              alt=""
              className="size-full object-contain p-1"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-lg font-bold tabular-nums leading-tight text-[#1B365D]">
              {demoLine?.price ?? '—'}
            </p>
            {demoLine?.compareAt ? (
              <p className="text-[11px] font-medium tabular-nums text-[#9CA3AF] line-through">
                {demoLine.compareAt}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="shrink-0 rounded-xl bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#152a4a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] active:scale-[0.98]"
            aria-label={t.addToCartShort}
          >
            {t.addToCartShort}
          </button>
        </div>
      </section>

      <div className="hidden lg:block">
        <ShopFloatingWhatsApp />
      </div>
    </div>
  )
}
