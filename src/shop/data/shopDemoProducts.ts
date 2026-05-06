import type { ShopLang } from '../context/ShopLanguageContext'
import sparepart from '../assets/sparepart.jpg'
import sparepart2 from '../assets/sparepart2.webp'
import sparepart3 from '../assets/sparepart3.jpg'
import sparepart4 from '../assets/sparepart4.jpg'

export const SHOP_DEMO_IMAGES = [sparepart, sparepart2, sparepart3, sparepart4] as const

/** Demo PDP route — product cards link here until real slugs exist. */
export const SHOP_PRODUCT_DETAIL_DEMO_HREF = '/shop/products/view' as const

export type ShopProductLine = {
  brand: string
  name: string
  description: string
  alt: string
  price: string
  compareAt?: string
}

export const SHOP_DEMO_PRODUCT_LINES: Record<ShopLang, ShopProductLine[]> = {
  en: [
    {
      brand: 'BREMBO',
      name: 'Brake disc — front axle',
      description: 'Ventilated OE-grade rotor, coated for corrosion resistance. Fits select BMW F-series.',
      alt: 'Brembo brake disc for German cars',
      price: '€124.99',
      compareAt: '€149.99',
    },
    {
      brand: 'BOSCH',
      name: 'Engine air filter kit',
      description: 'High-flow paper element with OEM-style sealing. Recommended every 20k km.',
      alt: 'Bosch air filter kit',
      price: '€34.50',
    },
    {
      brand: 'SACHS',
      name: 'Suspension strut assembly',
      description: 'Gas-charged twin-tube damper; restores factory ride height and damping curves.',
      alt: 'Sachs suspension strut',
      price: '€189.00',
      compareAt: '€219.00',
    },
    {
      brand: 'MAHLE',
      name: 'OEM cooling module',
      description: 'Aluminum core with plastic end tanks. Meets thermal specs for VW Group MQB.',
      alt: 'Mahle cooling spare part',
      price: '€278.00',
    },
  ],
  ar: [
    {
      brand: 'بريمبو',
      name: 'قرص فرامل — أمامي',
      description: 'قرص مهواة بمعايير OE، بطلاء مقاوم للتآكل. يتوافق مع مجموعات BMW من سلسلة F.',
      alt: 'قرص فرامل بريمبو',
      price: '€124.99',
      compareAt: '€149.99',
    },
    {
      brand: 'بوش',
      name: 'طقم فلتر هواء المحرك',
      description: 'عنصر ورقي عالي التدفق مع إحكام OEM. يُنصَح بالاستبدال كل 20 ألف كم.',
      alt: 'فلتر هواء بوش',
      price: '€34.50',
    },
    {
      brand: 'زاكس',
      name: 'مجمّع ممتصّ الصدمات',
      description: 'ممتص غازي ثنائي الأنبوب؛ يعيد ارتفاع الرحلة ومخمدات المصنع.',
      alt: 'ممتص صدمات زاكس',
      price: '€189.00',
      compareAt: '€219.00',
    },
    {
      brand: 'ماهله',
      name: 'وحدة تبريد OEM',
      description: 'نواة ألمنيوم مع خزانات بلاستيكية. تلبي مواصفات الحرارة لمنصة VW MQB.',
      alt: 'قطعة تبريد ماهله',
      price: '€278.00',
    },
  ],
}
