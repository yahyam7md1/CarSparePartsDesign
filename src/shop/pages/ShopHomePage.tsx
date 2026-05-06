import heroImage from '../assets/hero.jpg'
import { ShopCompanyStats } from '../components/ShopCompanyStats'
import { ShopFooter } from '../components/ShopFooter'
import { ShopWhatsAppHelpBanner } from '../components/ShopWhatsAppHelpBanner'
import { ShopBestSellers } from '../components/ShopBestSellers'
import { ShopByBrand } from '../components/ShopByBrand'
import { ShopFloatingWhatsApp } from '../components/ShopFloatingWhatsApp'
import { ShopHeroSearch } from '../components/ShopHeroSearch'
import { ShopStickyNav } from '../components/ShopStickyNav'
import { useShopLanguage } from '../context/ShopLanguageContext'
import { shopNavStrings } from '../i18n/shopNavStrings'

export function ShopHomePage() {
  const { lang } = useShopLanguage()
  const t = shopNavStrings(lang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  return (
    <div
      className="min-h-dvh bg-zinc-950 text-zinc-900"
      dir={dir}
      lang={lang}
    >
      <ShopStickyNav />

      <section className="relative isolate min-h-[min(100dvh-3.5rem,52rem)] overflow-hidden sm:min-h-[min(92dvh-3.5rem,56rem)]">
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        {/* Dark navy-blue vignette — darker, moody */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: [
              'radial-gradient(ellipse 120% 88% at 50% 32%, rgb(28 52 88 / 0.52) 0%, rgb(20 42 72 / 0.76) 50%, rgb(16 34 56 / 0.82) 100%)',
              'linear-gradient(to bottom, rgb(0 0 0 / 0.06) 0%, rgb(18 38 66 / 0.2) 55%, rgb(18 38 66 / 0.28) 100%)',
            ].join(', '),
          }}
          aria-hidden
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[min(90rem,100%)] flex-col justify-center gap-10 px-3 py-32 sm:gap-12 sm:px-4 lg:px-6">
          <div className="mx-auto w-full max-w-4xl">
            <div className="flex items-stretch justify-center gap-4 md:gap-5">
              <div
                className="w-[3px] shrink-0 rounded-full bg-[#5f9bfe] shadow-[0_0_14px_rgba(95,155,254,0.35)]"
                aria-hidden
              />
              <div className="min-w-0 text-center">
                <h1 className="text-balance text-3xl font-bold uppercase leading-[1.05] tracking-[0.08em] text-white drop-shadow-[0_2px_24px_rgb(0_0_0/0.35)] sm:text-4xl md:text-5xl lg:text-6xl">
                  {t.heroTitle}
                </h1>
              </div>
            </div>
            <p className="mt-5 text-center text-md font-medium leading-relaxed text-white/90 sm:text-lg">
              {t.heroSubtitle}
            </p>
          </div>

          <ShopHeroSearch />
        </div>
      </section>

      <ShopByBrand />

      <ShopBestSellers />

      <ShopWhatsAppHelpBanner />

      <ShopCompanyStats />

      <ShopFooter />

      <ShopFloatingWhatsApp />
    </div>
  )
}
