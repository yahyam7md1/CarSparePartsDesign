/** Makes and fitment lists for the hero vehicle search UI (demo / design data). */

export type HeroMake = 'BMW' | 'Mini-Cooper' | 'Audi' | 'Volkswagen'

export const HERO_MAKES: { value: HeroMake; label: string }[] = [
  { value: 'BMW', label: 'BMW' },
  { value: 'Mini-Cooper', label: 'Mini Cooper' },
  { value: 'Audi', label: 'Audi' },
  { value: 'Volkswagen', label: 'Volkswagen' },
]

/** Arabic display names for make dropdown only (values stay English for fitment maps). */
export const HERO_MAKE_LABEL_AR: Record<HeroMake, string> = {
  BMW: 'بي إم دبليو',
  'Mini-Cooper': 'ميني كوبر',
  Audi: 'أودي',
  Volkswagen: 'فولكس فاجن',
}

export function getHeroMakesForLang(lang: 'en' | 'ar'): { value: HeroMake; label: string }[] {
  if (lang === 'en') return HERO_MAKES
  return HERO_MAKES.map((m) => ({
    value: m.value,
    label: HERO_MAKE_LABEL_AR[m.value],
  }))
}

export const HERO_SERIES_BY_MAKE: Record<
  HeroMake,
  readonly { value: string; label: string }[]
> = {
  BMW: [
    { value: '1-series', label: '1 Series' },
    { value: '2-series', label: '2 Series' },
    { value: '3-series', label: '3 Series' },
    { value: '4-series', label: '4 Series' },
    { value: '5-series', label: '5 Series' },
    { value: 'x3', label: 'X3' },
    { value: 'x5', label: 'X5' },
  ],
  'Mini-Cooper': [
    { value: 'hatch', label: 'Hatch' },
    { value: 'convertible', label: 'Convertible' },
    { value: 'clubman', label: 'Clubman' },
    { value: 'countryman', label: 'Countryman' },
    { value: 'electric', label: 'Electric' },
  ],
  Audi: [
    { value: 'a3', label: 'A3' },
    { value: 'a4', label: 'A4' },
    { value: 'a5', label: 'A5' },
    { value: 'a6', label: 'A6' },
    { value: 'q3', label: 'Q3' },
    { value: 'q5', label: 'Q5' },
  ],
  Volkswagen: [
    { value: 'golf', label: 'Golf' },
    { value: 'jetta', label: 'Jetta' },
    { value: 'passat', label: 'Passat' },
    { value: 'tiguan', label: 'Tiguan' },
    { value: 'atlas', label: 'Atlas' },
    { value: 'id4', label: 'ID.4' },
  ],
}

export const HERO_CHASSIS_BY_MAKE: Record<
  HeroMake,
  readonly { value: string; label: string }[]
> = {
  BMW: [
    { value: 'e46', label: 'E46' },
    { value: 'e90', label: 'E90' },
    { value: 'f30', label: 'F30' },
    { value: 'g20', label: 'G20' },
    { value: 'f10', label: 'F10' },
    { value: 'g30', label: 'G30' },
  ],
  'Mini-Cooper': [
    { value: 'r56', label: 'R56' },
    { value: 'f56', label: 'F56' },
    { value: 'r60', label: 'R60' },
    { value: 'f60', label: 'F60' },
    { value: 'f55', label: 'F55' },
    { value: 'j01', label: 'J01' },
  ],
  Audi: [
    { value: '8p', label: '8P' },
    { value: 'b8', label: 'B8' },
    { value: '8v', label: '8V' },
    { value: 'fy', label: 'FY' },
    { value: '8y', label: '8Y' },
  ],
  Volkswagen: [
    { value: 'mk6', label: 'MK6' },
    { value: 'mk7', label: 'MK7' },
    { value: 'mk8', label: 'MK8' },
    { value: 'pq35', label: 'PQ35' },
    { value: 'mqb-a1', label: 'MQB A1' },
  ],
}
