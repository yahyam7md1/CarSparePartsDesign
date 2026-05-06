import { useMemo } from 'react'
import { Info, Phone } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { ShopFloatingWhatsApp } from '../components/ShopFloatingWhatsApp'
import { ShopFooter } from '../components/ShopFooter'
import { ShopStickyNav } from '../components/ShopStickyNav'
import { SHOP_CONTACT_PHONE_DISPLAY, SHOP_CONTACT_PHONE_HREF } from '../constants/contact'
import { SHOP_WHATSAPP_MSISDN } from '../constants/whatsapp'
import { useShopLanguage } from '../context/ShopLanguageContext'
import { shopNavStrings } from '../i18n/shopNavStrings'

export function ShopContactPage() {
  const { lang } = useShopLanguage()
  const t = useMemo(() => shopNavStrings(lang), [lang])
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  const expertChatHref = useMemo(() => {
    const pre =
      lang === 'ar'
        ? 'مرحباً، أحتاج مساعدة في القطعة أو التوافق. رقم الهيكل (إن وجد):'
        : 'Hello — I need help finding a part or verifying fitment. My VIN (if available):'
    return `https://wa.me/${SHOP_WHATSAPP_MSISDN}?text=${encodeURIComponent(pre)}`
  }, [lang])

  return (
    <div
      className="min-h-dvh bg-[#F9FAFB] text-[#111827]"
      dir={dir}
      lang={lang}
    >
      <ShopStickyNav />

      <main className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 lg:pb-16 lg:pt-16">
        <header className="mx-auto max-w-3xl pb-12 text-center sm:pb-14 lg:pb-16">
          <h1 className="text-3xl font-bold tracking-tight text-[#1B365D] sm:text-4xl">
            {t.contactPageTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
            {t.contactPageSubtitle}
          </p>
        </header>

        <section
          className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch md:gap-8"
          aria-label={t.contactPageCardsAria}
        >
          <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm md:min-h-[20rem] md:p-8">
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-[#25D366]/12 text-[#128C7E]">
              <FaWhatsapp className="size-7" aria-hidden />
            </span>
            <h2 className="mt-5 text-xl font-semibold text-[#1B365D]">{t.contactPageWaTitle}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
              {t.contactPageWaDesc}
            </p>
            <a
              href={expertChatHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#3AD47A] via-[#25D366] to-[#1EBE5A] px-5 text-[15px] font-semibold text-white shadow-[0_8px_28px_-12px_rgba(37,211,102,0.55),0_2px_8px_-2px_rgba(0,0,0,0.06)] outline-none transition hover:brightness-[1.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E] active:scale-[0.99]"
            >
              <FaWhatsapp className="size-5 shrink-0 text-white" aria-hidden />
              {t.contactPageWaCta}
            </a>
          </article>

          <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm md:p-8">
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-[#1B365D]/08 text-[#1B365D]">
              <Phone className="size-6" strokeWidth={2} aria-hidden />
            </span>
            <h2 className="mt-5 text-xl font-semibold text-[#1B365D]">{t.contactPagePhoneTitle}</h2>
            <a
              href={SHOP_CONTACT_PHONE_HREF}
              className="mt-2 text-lg font-semibold tabular-nums text-[#111827] underline-offset-2 transition hover:text-[#1B365D] hover:underline"
            >
              {SHOP_CONTACT_PHONE_DISPLAY}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
              {t.contactPagePhoneDesc}
            </p>
          </article>
        </section>

        <section
          className="mx-auto mt-12 max-w-4xl"
          aria-labelledby="contact-before-you-message"
        >
          <h2
            id="contact-before-you-message"
            className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.12em] text-[#1B365D]"
          >
            {t.contactPageBeforeMessageTitle}
          </h2>
          <div
            className="flex gap-4 rounded-2xl border border-[#5f9bfe]/25 bg-[#5f9bfe]/[0.10] px-4 py-4 shadow-sm backdrop-blur-sm sm:gap-5 sm:px-5 sm:py-5"
            role="note"
            aria-label={t.contactPageBeforeMessageAria}
          >
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#5f9bfe]/20 text-[#5f9bfe]"
              aria-hidden
            >
              <Info className="size-[1.125rem]" strokeWidth={2.25} />
            </span>
            <p className="text-sm leading-relaxed text-[#374151] sm:text-[15px]">
              {t.contactPageBeforeMessageBody}
            </p>
          </div>
        </section>

        <footer
          className="mx-auto mt-14 max-w-4xl border-t border-gray-200/90 pt-10 text-center md:mt-16 md:pt-12"
          aria-label={t.contactPageOperatingHoursTitle}
        >
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B7280]">
            {t.contactPageOperatingHoursTitle}
          </p>
          <p className="mt-2 text-base font-semibold text-[#1B365D] sm:text-[17px]">
            {t.contactPageOperatingHoursValue}
          </p>
          <p
            lang="mul"
            className="mx-auto mt-6 max-w-2xl text-[13px] leading-relaxed text-[#6B7280]"
            dir="ltr"
          >
            {t.contactPageSupportLanguagesNote}
          </p>
        </footer>
      </main>

      <ShopFooter />
      <ShopFloatingWhatsApp />
    </div>
  )
}
