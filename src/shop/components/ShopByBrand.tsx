import { Link } from 'react-router-dom'
import type { IconType } from 'react-icons'
import { SiAudi, SiBmw, SiMini, SiVolkswagen } from 'react-icons/si'
import { shopNavStrings } from '../i18n/shopNavStrings'
import { useShopLanguage } from '../context/ShopLanguageContext'

/** Tuned heights/max-widths so marks read similar visual weight (Simple Icons vary in bbox). */
const BRANDS: { slug: string; label: string; Icon: IconType; iconClass: string }[] = [
  {
    slug: 'bmw',
    label: 'BMW',
    Icon: SiBmw,
    iconClass: 'h-[50px] w-auto max-h-[50px] max-w-[4.25rem]',
  },
  {
    slug: 'audi',
    label: 'Audi',
    Icon: SiAudi,
    iconClass: 'h-[62px] w-auto max-h-[62px] max-w-[6.75rem]',
  },
  {
    slug: 'volkswagen',
    label: 'Volkswagen',
    Icon: SiVolkswagen,
    iconClass: 'h-[40px] w-auto max-h-10 max-w-[3.5rem]',
  },
  {
    slug: 'mini',
    label: 'Mini',
    Icon: SiMini,
    iconClass: 'h-[64px] w-auto max-h-[64px] max-w-[6.75rem]',
  },
]

export function ShopByBrand() {
  const { lang } = useShopLanguage()
  const t = shopNavStrings(lang)

  return (
    <section className="bg-white py-12 sm:py-16" aria-labelledby="shop-by-brand-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="shop-by-brand-heading"
            className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl"
          >
            {t.shopByBrandTitle}
          </h2>
          <p className="mt-2 text-sm text-[#111827] sm:text-base">{t.shopByBrandSubtitle}</p>
        </div>

        <ul
          className="mt-14 grid grid-cols-2 gap-4 sm:mt-16 sm:gap-5 md:grid-cols-4 md:gap-6"
        >
          {BRANDS.map(({ slug, label, Icon, iconClass }) => (
            <li key={slug}>
              <Link
                to={`/shop?make=${slug}`}
                className="group flex flex-col items-center rounded-2xl border border-gray-100 bg-white px-5 py-8 shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] sm:px-7"
              >
                <span className="flex h-16 w-full min-w-0 items-center justify-center">
                  <Icon
                    aria-hidden
                    className={`${iconClass} shrink-0 text-[#6B7280] transition-colors duration-200 group-hover:text-[#1B365D]`}
                  />
                </span>
                <span className="mt-3 text-center text-lg font-semibold text-[#111827]">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
