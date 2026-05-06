import type { CSSProperties } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { useShopLanguage } from '../context/ShopLanguageContext'
import { shopNavStrings } from '../i18n/shopNavStrings'
import { SHOP_WHATSAPP_MSISDN } from '../constants/whatsapp'

/** Layered blueprint-style mesh — very low contrast on navy */
function EngineeringPatternOverlay() {
  const grid: CSSProperties = {
    backgroundImage: [
      'linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px)',
      'linear-gradient(90deg, rgb(255 255 255 / 0.05) 1px, transparent 1px)',
    ].join(','),
    backgroundSize: '28px 28px',
  }
  const hatch: CSSProperties = {
    backgroundImage:
      'repeating-linear-gradient(-20deg, transparent, transparent 14px, rgb(255 255 255 / 0.04) 14px, rgb(255 255 255 / 0.04) 15px)',
  }
  const radial: CSSProperties = {
    background:
      'radial-gradient(ellipse 85% 65% at 90% 15%, rgb(95 155 254 / 0.07) 0%, transparent 50%), radial-gradient(circle at 12% 78%, rgb(255 255 255 / 0.04) 0%, transparent 42%)',
  }

  return (
    <>
      <div className="pointer-events-none absolute inset-0" style={radial} aria-hidden />
      <div className="pointer-events-none absolute inset-0 opacity-[0.45]" style={grid} aria-hidden />
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]" style={hatch} aria-hidden />
      {/* Light “technical” arc — suggests blueprint / dial */}
      <svg
        className="pointer-events-none absolute -end-[8%] -top-[20%] h-[min(120%,28rem)] w-[min(65%,24rem)] text-white opacity-[0.06] sm:-end-[4%]"
        viewBox="0 0 200 200"
        aria-hidden
      >
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <circle cx="100" cy="100" r="72" fill="none" stroke="currentColor" strokeWidth="0.35" />
        <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" strokeWidth="0.25" />
        <line x1="12" y1="100" x2="188" y2="100" stroke="currentColor" strokeWidth="0.25" />
        <line x1="100" y1="12" x2="100" y2="188" stroke="currentColor" strokeWidth="0.25" />
      </svg>
    </>
  )
}

export function ShopWhatsAppHelpBanner() {
  const { lang } = useShopLanguage()
  const t = shopNavStrings(lang)

  const prefilled =
    lang === 'ar'
      ? 'مرحباً، أبحث عن قطعة لسيارتي [الماركة] [الموديل]. هل يمكنكم مساعدتي في إيجادها؟'
      : 'Hello, I am looking for a part for my [Brand] [Model]. Can you help me find it?'

  const href = `https://wa.me/${SHOP_WHATSAPP_MSISDN}?text=${encodeURIComponent(prefilled)}`

  return (
    <section className="bg-white py-10 sm:py-14" aria-labelledby="whatsapp-help-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#1B365D] px-6 py-9 shadow-sm sm:px-8 sm:py-10 lg:px-11 lg:py-12">
          <EngineeringPatternOverlay />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl text-pretty">
              <h2
                id="whatsapp-help-heading"
                className="text-3xl font-semibold leading-tight tracking-tight text-white"
              >
                {t.whatsappHelpTitle}
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-[#a9bad4] sm:text-lg">
                {t.whatsappHelpSubtitle}
              </p>
            </div>

            <div className="flex w-full shrink-0 p-2 lg:max-w-md lg:justify-end">
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full min-w-0 items-center justify-center gap-3 rounded-xl bg-[#25D366] px-8 py-4 text-base font-semibold text-white transition-colors duration-200 hover:bg-[#20c95e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80 sm:min-w-[18rem]"
              >
                <FaWhatsapp className="size-7 shrink-0 text-white" aria-hidden />
                <span className="text-center leading-snug">{t.whatsappHelpCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
