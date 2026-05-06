import { useShopLanguage } from '../context/ShopLanguageContext'
import { SHOP_DEMO_IMAGES, SHOP_DEMO_PRODUCT_LINES } from '../data/shopDemoProducts'
import { shopNavStrings } from '../i18n/shopNavStrings'
import { ShopProductCard } from './ShopProductCard'

export function ShopBestSellers() {
  const { lang } = useShopLanguage()
  const t = shopNavStrings(lang)
  const rows = SHOP_DEMO_PRODUCT_LINES[lang]

  const decreaseQtyLabel = lang === 'ar' ? 'تقليل الكمية' : 'Decrease quantity'
  const increaseQtyLabel = lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'

  return (
    <section
      id="best-sellers"
      className="border-t border-gray-100 bg-white py-12 sm:py-16"
      aria-labelledby="best-sellers-heading"
      aria-describedby="best-sellers-subtitle"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="best-sellers-heading"
            className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl"
          >
            {t.bestSellersTitle}
          </h2>
          <p
            id="best-sellers-subtitle"
            className="mx-auto mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-[#6B7280] sm:mt-4 sm:text-base"
          >
            {t.bestSellersSubtitle}
          </p>
        </header>

        <ul className="mt-12 grid list-none grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-4 lg:gap-8">
          {SHOP_DEMO_IMAGES.map((src, i) => (
            <li key={src} className="flex h-full">
              <ShopProductCard
                src={src}
                line={rows[i] ?? rows[0]}
                productHref={`/shop/products/p-${i}`}
                addToCartLabel={t.addToCart}
                addToCartShort={t.addToCartShort}
                decreaseQtyLabel={decreaseQtyLabel}
                increaseQtyLabel={increaseQtyLabel}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
