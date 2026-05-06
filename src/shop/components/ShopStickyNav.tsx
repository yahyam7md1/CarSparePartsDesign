import { ChevronDown, Menu, Search, ShoppingCart, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useShopCart } from '../context/ShopCartContext'
import { useShopLanguage } from '../context/ShopLanguageContext'
import { shopNavStrings } from '../i18n/shopNavStrings'

function CartCountBadge({ count }: { count: number }) {
  if (count <= 0) return null
  return (
    <span className="absolute -end-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white">
      {count > 99 ? '99+' : count}
    </span>
  )
}

export function ShopStickyNav() {
  const { lang, setLang } = useShopLanguage()
  const t = shopNavStrings(lang)
  const [menuOpen, setMenuOpen] = useState(false)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const langMenuRef = useRef<HTMLDivElement>(null)
  const { itemCount: cartItemCount } = useShopCart()

  useEffect(() => {
    if (!langMenuOpen) return
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const el = langMenuRef.current
      const target = e.target as Node
      if (el && !el.contains(target)) setLangMenuOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
    }
  }, [langMenuOpen])

  const navLinks = useMemo(() => {
    const s = shopNavStrings(lang)
    return [
      { to: '/shop', label: s.home },
      { to: '/shop/products', label: s.products },
      { to: '/shop/contact', label: s.contact },
    ] as const
  }, [lang])

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF] shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:gap-4 sm:py-3 lg:px-6">
        <Link
          to="/shop"
          className="min-w-0 max-w-[min(52vw,11.5rem)] truncate text-base font-semibold tracking-tight text-[#1B365D] sm:max-w-[14rem] md:max-w-none md:overflow-visible md:whitespace-normal md:text-clip"
        >
          {t.brand}
        </Link>

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-6 text-[13px] font-medium md:flex"
          aria-label={t.storeNav}
        >
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="text-[#1B365D] transition hover:text-[#1B365D]/80"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="relative hidden max-w-[12.5rem] flex-1 lg:block lg:max-w-[15rem] xl:max-w-[17rem]">
            <Search
              className="pointer-events-none absolute top-1/2 size-3.5 -translate-y-1/2 text-[#6B7280] start-2"
              strokeWidth={2}
              aria-hidden
            />
            <input
              type="search"
              placeholder={t.searchPlaceholder}
              className="h-8 w-full rounded-md border-0 bg-[#F9FAFB] py-1 ps-8 pe-2 text-[12px] text-zinc-900 outline-none ring-0 placeholder:text-zinc-400 focus:ring-2 focus:ring-[#5f9bfe]/30"
              autoComplete="off"
              dir="auto"
            />
          </div>

          <div className="flex shrink-0 items-center gap-1 lg:hidden">
            <button
              type="button"
              className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#1B365D] transition hover:bg-[#F9FAFB]"
              aria-label={t.search}
            >
              <Search className="size-4" strokeWidth={2} aria-hidden />
            </button>
            <Link
              to="/shop/cart"
              className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#1B365D] transition hover:bg-[#F9FAFB]"
              aria-label={
                cartItemCount > 0
                  ? `${t.cart}, ${cartItemCount} items`
                  : t.cart
              }
            >
              <ShoppingCart className="size-[20px]" strokeWidth={2} aria-hidden />
              <CartCountBadge count={cartItemCount} />
            </Link>
          </div>

          <Link
            to="/shop/cart"
            className="relative hidden h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#1B365D] transition hover:bg-[#F9FAFB] lg:inline-flex"
            aria-label={
              cartItemCount > 0
                ? `${t.cart}, ${cartItemCount} items`
                : t.cart
            }
          >
            <ShoppingCart className="size-[22px]" strokeWidth={2} aria-hidden />
            <CartCountBadge count={cartItemCount} />
          </Link>

          <div ref={langMenuRef} className="relative shrink-0 lg:hidden" dir="ltr">
            <button
              type="button"
              className="flex min-w-0 items-center gap-1 rounded-md py-1 pe-1 ps-0.5 outline-none transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#5f9bfe]/40 focus-visible:ring-offset-2"
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label={t.language}
              onClick={() => {
                setLangMenuOpen((o) => !o)
              }}
            >
              <span className="inline-block min-w-[2.25rem] whitespace-nowrap text-center text-[13px] font-bold uppercase leading-none tracking-normal text-[#1B365D]">
                {lang === 'en' ? 'ENG' : 'ع'}
              </span>
              <ChevronDown
                className={`size-4 shrink-0 text-[#5f9bfe] transition-transform duration-200 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden
                strokeWidth={2}
              />
            </button>

            {langMenuOpen ? (
              <div
                className={`absolute top-full z-[60] mt-1 min-w-[6.75rem] overflow-hidden rounded-lg bg-white py-2 shadow-[0_8px_24px_-4px_rgb(0_0_0_/_0.12),0_4px_12px_-2px_rgb(0_0_0_/_0.08)] ring-1 ring-black/5 ${
                  lang === 'ar' ? 'start-0' : 'end-0'
                }`}
                role="listbox"
                aria-label={t.language}
              >
                <button
                  type="button"
                  role="option"
                  aria-selected={lang === 'en'}
                  className={`flex w-full items-center px-5 py-3 text-start text-[13px] font-bold uppercase tracking-wide transition hover:bg-[#F9FAFB] ${
                    lang === 'en' ? 'text-[#1B365D]' : 'text-[#374151]'
                  }`}
                  onClick={() => {
                    setLang('en')
                    setLangMenuOpen(false)
                  }}
                >
                  ENG
                </button>
                <button
                  type="button"
                  role="option"
                  aria-selected={lang === 'ar'}
                  className={`flex w-full items-center px-5 py-3 text-start text-[13px] font-bold uppercase tracking-wide transition hover:bg-[#F9FAFB] ${
                    lang === 'ar' ? 'text-[#1B365D]' : 'text-[#374151]'
                  }`}
                  onClick={() => {
                    setLang('ar')
                    setLangMenuOpen(false)
                  }}
                >
                  ع
                </button>
              </div>
            ) : null}
          </div>

          <div
            className="hidden h-8 shrink-0 items-stretch gap-0.5 rounded-lg border border-[#1B365D] bg-white p-0.5 lg:inline-flex"
            role="group"
            aria-label={t.language}
          >
            <button
              type="button"
              className={`flex min-w-[2.75rem] flex-1 items-center justify-center rounded-[6px] px-3 text-[12px] font-bold uppercase leading-none tracking-wide transition ${
                lang === 'en' ? 'bg-[#1B365D] text-white' : 'bg-white text-[#1B365D]'
              }`}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`flex min-w-[2.75rem] flex-1 items-center justify-center rounded-[6px] px-3 text-[12px] font-bold uppercase leading-none tracking-wide transition ${
                lang === 'ar' ? 'bg-[#1B365D] text-white' : 'bg-white text-[#1B365D]'
              }`}
              aria-pressed={lang === 'ar'}
              onClick={() => setLang('ar')}
            >
              عربي
            </button>
          </div>

          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-md text-[#1B365D] transition hover:bg-[#F9FAFB] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="shop-mobile-nav"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            onClick={() => {
              setMenuOpen((o) => !o)
              setLangMenuOpen(false)
            }}
          >
            {menuOpen ? (
              <X className="size-5" strokeWidth={2} />
            ) : (
              <Menu className="size-5" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="shop-mobile-nav"
          className="border-t border-zinc-100/80 bg-[#FFFFFF] px-4 py-3 md:hidden"
        >
          <nav
            className="flex flex-col gap-2 text-[13px] font-medium"
            aria-label={t.storeNavMobile}
          >
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="rounded-md py-2 text-[#1B365D] hover:text-[#1B365D]/80"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <label className="relative mt-2 block">
              <Search
                className="pointer-events-none absolute top-1/2 size-3.5 -translate-y-1/2 text-[#6B7280] start-2"
                strokeWidth={2}
                aria-hidden
              />
              <input
                type="search"
                placeholder={t.searchPlaceholder}
                className="h-8 w-full rounded-md border-0 bg-[#F9FAFB] py-1 ps-8 pe-2 text-[12px] text-zinc-900 outline-none focus:ring-2 focus:ring-[#5f9bfe]/30"
                autoComplete="off"
                dir="auto"
              />
            </label>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
