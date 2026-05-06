import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type ShopLang = 'en' | 'ar'

const STORAGE_KEY = 'carspare-shop-lang'

type ShopLanguageContextValue = {
  lang: ShopLang
  setLang: (next: ShopLang) => void
}

const ShopLanguageContext = createContext<ShopLanguageContextValue | null>(null)

export function ShopLanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<ShopLang>(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY)
      return s === 'ar' ? 'ar' : 'en'
    } catch {
      return 'en'
    }
  })

  const setLang = useCallback((next: ShopLang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* private mode / quota */
    }
  }, [])

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang])

  return (
    <ShopLanguageContext.Provider value={value}>
      {children}
    </ShopLanguageContext.Provider>
  )
}

export function useShopLanguage() {
  const ctx = useContext(ShopLanguageContext)
  if (!ctx) {
    throw new Error(
      'useShopLanguage must be used within ShopLanguageProvider',
    )
  }
  return ctx
}
