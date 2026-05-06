import { Link } from 'react-router-dom'
import { shopNavStrings } from '../i18n/shopNavStrings'
import { useShopLanguage } from '../context/ShopLanguageContext'
import { SHOP_WHATSAPP_MSISDN } from '../constants/whatsapp'
import type { ShopLang } from '../context/ShopLanguageContext'

const linkClass =
  'text-sm text-gray-300 transition-colors duration-200 hover:text-[#5f9bfe] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f9bfe] focus-visible:rounded-sm'

export function ShopFooter() {
  const { lang, setLang } = useShopLanguage()
  const t = shopNavStrings(lang)

  const waHref = `https://wa.me/${SHOP_WHATSAPP_MSISDN}`

  const setLanguage = (next: ShopLang) => {
    setLang(next)
  }

  return (
    <footer className="bg-[#1B365D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-8 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4 text-start">
            <Link
              to="/shop"
              className="inline-flex max-w-sm items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
            >
              <span
                className="h-10 w-1 shrink-0 rounded-full bg-[#5f9bfe]"
                aria-hidden
              />
              <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {t.brand}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-gray-300">{t.footerTagline}</p>
          </div>

          {/* Shop */}
          <nav className="flex flex-col gap-4 text-start" aria-labelledby="footer-shop-heading">
            <h2
              id="footer-shop-heading"
              className="text-sm font-bold uppercase tracking-wide text-white"
            >
              {t.footerHeadingShop}
            </h2>
            <ul className="flex flex-col gap-3">
              <li>
                <Link to="/shop/products" className={linkClass}>
                  {t.footerLinkAllProducts}
                </Link>
              </li>
              <li>
                <Link to="/shop#best-sellers" className={linkClass}>
                  {t.footerLinkBestSellers}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Help */}
          <nav
            id="contact"
            className="flex flex-col gap-4 text-start"
            aria-labelledby="footer-help-heading"
          >
            <h2
              id="footer-help-heading"
              className="text-sm font-bold uppercase tracking-wide text-white"
            >
              {t.footerHeadingHelp}
            </h2>
            <ul className="flex flex-col gap-3">
              <li>
                <Link to="/shop/contact" className={linkClass}>
                  {t.footerLinkContact}
                </Link>
              </li>
              <li>
                <a href={waHref} target="_blank" rel="noreferrer" className={linkClass}>
                  {t.footerLinkWhatsapp}
                </a>
              </li>
            </ul>
          </nav>

          {/* Legal */}
          <nav className="flex flex-col gap-4 text-start" aria-labelledby="footer-legal-heading">
            <h2
              id="footer-legal-heading"
              className="text-sm font-bold uppercase tracking-wide text-white"
            >
              {t.footerHeadingLegal}
            </h2>
            <ul className="flex flex-col gap-3">
              <li>
                <Link to="/privacy" className={linkClass}>
                  {t.footerLinkPrivacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className={linkClass}>
                  {t.footerLinkTerms}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex items-center gap-1 text-xs font-medium tracking-wide text-gray-400"
              role="group"
              aria-label={t.language}
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`rounded px-2 py-1 transition-colors duration-200 ${
                  lang === 'en'
                    ? 'bg-white/15 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <span className="text-white/25" aria-hidden>
                /
              </span>
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                className={`rounded px-2 py-1 transition-colors duration-200 ${
                  lang === 'ar'
                    ? 'bg-white/15 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                AR
              </button>
            </div>

            <div className="flex flex-col gap-2 sm:items-end sm:text-end">
              <p className="text-xs leading-relaxed text-gray-400">{t.footerCopyright}</p>
              <Link
                to="/"
                className="text-xs text-gray-500 transition-colors duration-200 hover:text-[#5f9bfe] sm:self-end"
              >
                {t.adminConsole}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
