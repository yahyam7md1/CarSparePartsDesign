import { FaWhatsapp } from 'react-icons/fa'
import { useShopLanguage } from '../context/ShopLanguageContext'
import { shopNavStrings } from '../i18n/shopNavStrings'
import { SHOP_WHATSAPP_MSISDN } from '../constants/whatsapp'

export function ShopFloatingWhatsApp() {
  const { lang } = useShopLanguage()
  const t = shopNavStrings(lang)

  const prefilled =
    lang === 'ar'
      ? 'مرحباً، لدي سؤال عن قطع غيار السيارات الألمانية.'
      : 'Hello, I have a question about German car parts.'

  const href = `https://wa.me/${SHOP_WHATSAPP_MSISDN}?text=${encodeURIComponent(prefilled)}`

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center">
      <div className="group relative">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t.whatsapp}: ${t.contactExpertFloat}`}
          className="animate-whatsapp-fab hover:whatsapp-fab-hover relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgb(37,211,102,0.4)] transition-transform duration-200 ease-out hover:scale-110"
        >
          <FaWhatsapp className="size-8" aria-hidden />
        </a>
        <span
          className="pointer-events-none absolute right-full top-1/2 mr-3 min-w-[10rem] max-w-[calc(100vw-6rem)] -translate-y-1/2 translate-x-2 rounded-lg bg-white px-3 py-2 text-center text-[13px] font-medium text-zinc-800 shadow-md opacity-0 ring-1 ring-black/5 transition duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          {t.contactExpertFloat}
        </span>
      </div>
    </div>
  )
}
