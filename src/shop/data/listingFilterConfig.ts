import type { IconType } from 'react-icons'
import { SiAudi, SiBmw, SiVolkswagen } from 'react-icons/si'
import { TbBrandMercedes } from 'react-icons/tb'
import type { ShopLang } from '../context/ShopLanguageContext'

export type BrandChipDef = {
  id: string
  name: Record<ShopLang, string>
  Icon: IconType
}

/** Compact icons for filter chips (monochrome via currentColor). */
export const LISTING_BRAND_CHIPS: BrandChipDef[] = [
  { id: 'bmw', name: { en: 'BMW', ar: 'BMW' }, Icon: SiBmw },
  { id: 'mercedes', name: { en: 'Mercedes', ar: 'مرسيدس' }, Icon: TbBrandMercedes },
  { id: 'audi', name: { en: 'Audi', ar: 'أودي' }, Icon: SiAudi },
  { id: 'vw', name: { en: 'Volkswagen', ar: 'فولكس فاجن' }, Icon: SiVolkswagen },
]

export type ListingCategoryChild = {
  id: string
  label: Record<ShopLang, string>
}

export type ListingCategoryParent = {
  id: string
  label: Record<ShopLang, string>
  children: ListingCategoryChild[]
}

export const LISTING_CATEGORY_TREE: ListingCategoryParent[] = [
  {
    id: 'engine',
    label: { en: 'Engine', ar: 'المحرك' },
    children: [
      { id: 'engine-filters', label: { en: 'Filters', ar: 'الفلترات' } },
      { id: 'engine-oil', label: { en: 'Oil & lubricants', ar: 'الزيوت والتشحيم' } },
    ],
  },
  {
    id: 'brakes',
    label: { en: 'Brakes', ar: 'الفرامل' },
    children: [
      { id: 'brake-pads', label: { en: 'Pads', ar: 'اللوحات' } },
      { id: 'brake-discs', label: { en: 'Discs', ar: 'الأقراص' } },
    ],
  },
  {
    id: 'suspension',
    label: { en: 'Suspension', ar: 'المعلّق' },
    children: [
      { id: 'susp-struts', label: { en: 'Struts & shocks', ar: 'المساعدات' } },
      { id: 'susp-springs', label: { en: 'Springs', ar: 'النوابض' } },
    ],
  },
]
