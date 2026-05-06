import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronUp } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { ShopCartLineRow } from '../components/ShopCartLineRow'
import { ShopFooter } from '../components/ShopFooter'
import { ShopStickyNav } from '../components/ShopStickyNav'
import {
  buildDemoCartLines,
  formatEuro,
  useShopCart,
} from '../context/ShopCartContext'
import type { ShopLang } from '../context/ShopLanguageContext'
import { useShopLanguage } from '../context/ShopLanguageContext'
import { SHOP_WHATSAPP_MSISDN } from '../constants/whatsapp'
import { shopNavStrings } from '../i18n/shopNavStrings'

function cartCountParen(n: number, t: ReturnType<typeof shopNavStrings>) {
  if (n === 1) return t.cartCountParenOne
  return t.cartCountParenMany.replace('{{n}}', String(n))
}

function CartOrderSummaryCard({
  t,
  lang,
  subtotal,
  confirmOrderWhatsappHref,
  cardClassName = '',
}: {
  t: ReturnType<typeof shopNavStrings>
  lang: ShopLang
  subtotal: number
  confirmOrderWhatsappHref: string
  cardClassName?: string
}) {
  return (
    <div
      className={
        cardClassName
          ? `rounded-2xl border border-gray-200 bg-white p-6 shadow-sm ${cardClassName}`
          : 'rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'
      }
    >
      <h2 className="text-lg font-semibold text-[#1B365D]">{t.cartOrderSummary}</h2>
      <dl className="mt-5 space-y-0 text-sm">
        <div className="flex items-center justify-between gap-4 py-2.5">
          <dt className="text-[#6B7280]">{t.cartSubtotal}</dt>
          <dd className="font-semibold tabular-nums text-[#111827]">{formatEuro(subtotal)}</dd>
        </div>
        <div className="flex items-start justify-between gap-4 border-t border-gray-900/[0.06] py-3">
          <dt className="pt-0.5 text-[#6B7280]">{t.cartShipping}</dt>
          <dd className="max-w-[13rem] text-end text-[13px] font-medium leading-snug text-[#4B5563]">
            {t.cartShippingNote}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-gray-900/[0.06] py-3">
          <dt className="text-base font-semibold text-[#111827]">{t.cartEstimatedTotal}</dt>
          <dd className="text-lg font-bold tabular-nums text-[#1B365D]">{formatEuro(subtotal)}</dd>
        </div>
      </dl>

      <a
        href={confirmOrderWhatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        lang={lang}
        className="mt-6 flex w-full min-h-[3.5rem] items-center justify-center rounded-xl bg-gradient-to-b from-[#3AD47A] via-[#25D366] to-[#1EBE5A] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_8px_28px_-12px_rgba(37,211,102,0.65),0_2px_8px_-2px_rgba(0,0,0,0.08)] outline-none transition [text-align:center] hover:brightness-[1.05] hover:shadow-[0_10px_32px_-12px_rgba(37,211,102,0.72),0_3px_10px_-2px_rgba(0,0,0,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E] active:scale-[0.99] lg:min-h-14"
      >
        <span
          dir={lang === 'en' ? 'ltr' : 'rtl'}
          className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 lg:flex-nowrap"
        >
          <FaWhatsapp className="size-[1.375rem] shrink-0 text-white" aria-hidden />
          <span lang={lang} dir="auto" className="block text-balance text-center leading-snug lg:text-start">
            {t.cartConfirmOrderWhatsapp}
          </span>
        </span>
      </a>
      <p className="mx-auto mt-2.5 max-w-[18rem] px-1 text-center text-[11px] leading-relaxed text-[#6B7280]">
        {t.cartConfirmOrderWhatsappNote}
      </p>

      <Link
        to="/shop/products"
        className="mt-5 flex h-11 w-full items-center justify-center rounded-xl border border-gray-200 bg-white text-[13px] font-semibold text-[#1B365D] transition hover:border-gray-300 hover:bg-gray-50"
      >
        {t.cartContinueShopping}
      </Link>
    </div>
  )
}

function CartEmptyIllustration() {
  return (
    <svg
      className="mx-auto mb-8 w-full max-w-[14rem] text-[#1B365D]/20"
      viewBox="0 0 240 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M72 148h136c11 0 20-9 18-19l-12-74c-2-8-10-13-17-13H118l-10-42c-1-7-10-13-17-13H74c-7 0-14 9-17 21l-19 117c-2 9 9 21 34 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="100" cy="172" r="10" stroke="currentColor" strokeWidth="2" />
      <circle cx="174" cy="172" r="10" stroke="currentColor" strokeWidth="2" />
      <path
        d="M120 64h92M120 92h92M120 120h76"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="198" cy="44" r="28" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      <path
        d="m186 42 24 24m0-24-24 24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  )
}

export function ShopCartPage() {
  const { lang } = useShopLanguage()
  const t = useMemo(() => shopNavStrings(lang), [lang])
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  const [searchParams] = useSearchParams()
  const { lines, itemCount, subtotal, setLineQty, removeLine, replaceAll } = useShopCart()
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false)

  useEffect(() => {
    if (searchParams.get('demo') !== '1') return
    replaceAll(buildDemoCartLines(lang))
  }, [searchParams, lang, replaceAll])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (mq.matches) setMobileSummaryOpen(false)
    }
    mq.addEventListener('change', onChange)
    onChange()
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!mobileSummaryOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileSummaryOpen])

  const decreaseLabel = lang === 'ar' ? 'تقليل الكمية' : 'Decrease quantity'
  const increaseLabel = lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'

  const paren = cartCountParen(itemCount, t)

  const confirmOrderWhatsappHref = useMemo(() => {
    if (lines.length === 0) return `https://wa.me/${SHOP_WHATSAPP_MSISDN}`
    const header =
      lang === 'ar'
        ? 'مرحباً، أرغب في تأكيد هذا الطلب:'
        : 'Hello, I would like to confirm this order:'
    const rowText = lines
      .map(
        (l) =>
          `• ${l.brand} — ${l.name} × ${l.qty} (${formatEuro(l.unitPrice * l.qty)})`,
      )
      .join('\n')
    const totals =
      lang === 'ar'
        ? `\nالمجموع الفرعي (تقريبي): ${formatEuro(subtotal)}`
        : `\nSubtotal (estimate): ${formatEuro(subtotal)}`
    const body = `${header}\n\n${rowText}${totals}`
    return `https://wa.me/${SHOP_WHATSAPP_MSISDN}?text=${encodeURIComponent(body)}`
  }, [lang, lines, subtotal])

  return (
    <div
      className="min-h-dvh bg-[#F9FAFB] text-[#111827]"
      dir={dir}
      lang={lang}
    >
      <ShopStickyNav />

      <main className={lines.length > 0 ? 'pb-12 pt-12 lg:pb-16' : 'pb-16 pt-12'}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            <span>{t.cartPageHeading}</span>{' '}
            <span className="font-semibold text-[#6B7280]">{paren}</span>
          </h1>

          {lines.length === 0 ? (
            <div className="mx-auto mt-16 flex max-w-md flex-col items-center text-center">
              <CartEmptyIllustration />
              <p className="text-lg font-semibold text-[#374151]">{t.cartEmptyTitle}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{t.cartEmptySubtitle}</p>
              <Link
                to="/shop/products"
                className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-[#1B365D] px-8 text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#152a4a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
              >
                {t.cartContinueShopping}
              </Link>
            </div>
          ) : (
            <div className="mt-10 flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start">
              <section
                className="order-1 lg:col-span-9"
                aria-label={t.cartItemsListAria}
              >
                <ul className="list-none rounded-2xl border border-gray-200 bg-white px-5 pb-32 shadow-sm sm:px-6 lg:pb-0 [&>li+li]:border-t [&>li+li]:border-gray-950/[0.065]">
                  {lines.map((line) => (
                    <ShopCartLineRow
                      key={line.id}
                      line={line}
                      decreaseQtyLabel={decreaseLabel}
                      increaseQtyLabel={increaseLabel}
                      removeAriaLabel={t.cartRemoveLine}
                      onDecrease={() => setLineQty(line.id, line.qty - 1)}
                      onIncrease={() => setLineQty(line.id, line.qty + 1)}
                      onRemove={() => removeLine(line.id)}
                    />
                  ))}
                </ul>
              </section>

              <aside className="order-2 hidden lg:col-span-3 lg:block lg:sticky lg:top-24 lg:self-start">
                <CartOrderSummaryCard
                  t={t}
                  lang={lang}
                  subtotal={subtotal}
                  confirmOrderWhatsappHref={confirmOrderWhatsappHref}
                />
              </aside>
            </div>
          )}
        </div>
      </main>

      <ShopFooter />

      {lines.length > 0 ? (
        <>
          {mobileSummaryOpen ? (
            <button
              type="button"
              className="fixed inset-0 z-[43] bg-black/40 backdrop-blur-[1px] lg:hidden"
              aria-label={t.cartMobileCloseSummaryAria}
              onClick={() => setMobileSummaryOpen(false)}
            />
          ) : null}

          <section
            className="fixed inset-x-0 bottom-0 z-[45] lg:hidden"
            aria-label={t.cartStickyBarAria}
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-0 sm:px-6">
              {mobileSummaryOpen ? (
                <div className="max-h-[min(55vh,26rem)] overflow-y-auto overscroll-contain rounded-2xl shadow-lg">
                  <CartOrderSummaryCard
                    t={t}
                    lang={lang}
                    subtotal={subtotal}
                    confirmOrderWhatsappHref={confirmOrderWhatsappHref}
                    cardClassName="border-gray-200 shadow-none max-h-none"
                  />
                </div>
              ) : null}

              <div className="rounded-t-xl border-t border-gray-200 bg-white/95 shadow-[0_-8px_32px_-10px_rgba(0,0,0,0.12)] backdrop-blur-md">
                <div className="flex items-center gap-3 px-2 py-2.5 sm:gap-4 sm:px-3 sm:py-3">
                  <button
                    type="button"
                    className="flex min-w-0 flex-1 items-center gap-2 rounded-lg py-1 outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-[#5f9bfe]"
                    aria-expanded={mobileSummaryOpen}
                    aria-label={
                      mobileSummaryOpen
                        ? t.cartMobileCloseSummaryAria
                        : t.cartMobileOpenSummaryAria
                    }
                    onClick={() => setMobileSummaryOpen((o) => !o)}
                  >
                    {/* Chevron first: LTR puts it left of totals, RTL puts it right (logical start). */}
                    <ChevronUp
                      className={`size-5 shrink-0 text-[#5f9bfe] transition-transform duration-200 ${
                        mobileSummaryOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden
                    />
                    <div className="min-w-0 flex-1 text-start">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7280]">
                        {t.cartMobileBarTotal}
                      </p>
                      <p className="text-lg font-bold tabular-nums leading-tight text-[#1B365D] sm:text-xl">
                        {formatEuro(subtotal)}
                      </p>
                    </div>
                  </button>

                  <a
                    href={confirmOrderWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.cartConfirmOrderWhatsapp}
                    lang={lang}
                    className="flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-[#3AD47A] via-[#25D366] to-[#1EBE5A] px-3.5 text-[13px] font-semibold text-white shadow-md shadow-emerald-900/15 outline-none transition hover:brightness-[1.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E] active:scale-[0.98] sm:px-4"
                  >
                    <FaWhatsapp className="size-5 shrink-0 text-white" aria-hidden />
                    <span>{t.cartMobileBarOrder}</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : null}
    </div>
  )
}
