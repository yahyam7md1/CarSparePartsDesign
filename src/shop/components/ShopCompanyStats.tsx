import { motion, useInView } from 'framer-motion'
import { Award, Headphones, Package, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useCountUp } from 'react-countup'
import { shopNavStrings } from '../i18n/shopNavStrings'
import { useShopLanguage } from '../context/ShopLanguageContext'

type CountStat = {
  kind: 'count'
  end: number
  suffix?: string
  separator?: string
  decimals?: number
  duration?: number
}

type StaticStat = {
  kind: 'static'
  value: string
}

type StatConfig = {
  id: string
  icon: LucideIcon
  value: CountStat | StaticStat
  labelKey: 'companyStatParts' | 'companyStatClients' | 'companyStatSupport' | 'companyStatYears'
}

const STATS: StatConfig[] = [
  {
    id: 'parts',
    icon: Package,
    value: { kind: 'count', end: 5000, suffix: '+', separator: ',', duration: 2.4 },
    labelKey: 'companyStatParts',
  },
  {
    id: 'clients',
    icon: Users,
    value: { kind: 'count', end: 10, suffix: 'k+', duration: 2 },
    labelKey: 'companyStatClients',
  },
  {
    id: 'support',
    icon: Headphones,
    value: { kind: 'static', value: '24/7' },
    labelKey: 'companyStatSupport',
  },
  {
    id: 'years',
    icon: Award,
    value: { kind: 'count', end: 15, suffix: '+', duration: 1.8 },
    labelKey: 'companyStatYears',
  },
]

type CountFields = Omit<CountStat, 'kind'>

/**
 * Hook-based counter — avoids broken CJS default export of <CountUp /> under Vite (renders as object).
 */
function AnimatedStatNumber({
  end,
  suffix = '',
  separator,
  decimals = 0,
  duration = 2,
}: CountFields) {
  const ref = useRef<HTMLSpanElement>(null)
  const { reset, start } = useCountUp({
    ref,
    start: 0,
    end,
    duration,
    separator,
    suffix,
    decimals,
    useEasing: true,
    startOnMount: false,
  })

  useEffect(() => {
    reset()
    start()
  }, [])

  return (
    <span
      ref={ref}
      className="text-4xl font-bold tabular-nums text-[#1B365D] sm:text-5xl"
    />
  )
}

function StatValue({
  active,
  config,
}: {
  active: boolean
  config: CountStat | StaticStat
}) {
  if (config.kind === 'static') {
    return (
      <span className="text-4xl font-bold tabular-nums text-[#1B365D] sm:text-5xl">{config.value}</span>
    )
  }

  if (!active) {
    const { suffix = '' } = config
    return (
      <span
        className="text-4xl font-bold tabular-nums text-[#1B365D] sm:text-5xl"
        aria-hidden
      >
        0{suffix}
      </span>
    )
  }

  const { kind: _kind, ...countFields } = config
  return <AnimatedStatNumber {...countFields} />
}

export function ShopCompanyStats() {
  const { lang } = useShopLanguage()
  const t = shopNavStrings(lang)
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.35 })

  const labels: Record<StatConfig['labelKey'], string> = {
    companyStatParts: t.companyStatParts,
    companyStatClients: t.companyStatClients,
    companyStatSupport: t.companyStatSupport,
    companyStatYears: t.companyStatYears,
  }

  return (
    <section
      ref={ref}
      className="border-y border-gray-100 bg-white"
      aria-label={lang === 'ar' ? 'أرقام الشركة' : 'Company statistics'}
    >
      <motion.div
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14"
        initial={{ opacity: 0, y: 28 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <ul className="grid list-none grid-cols-2 gap-x-6 gap-y-12 md:flex md:items-center md:justify-between md:gap-0">
          {STATS.map((stat) => {
            const Icon = stat.icon
            return (
              <li
                key={stat.id}
                className="relative flex flex-col items-center gap-2 text-center md:flex-1 md:px-6 md:not-last:after:pointer-events-none md:not-last:after:absolute md:not-last:after:top-1/2 md:not-last:after:h-12 md:not-last:after:w-px md:not-last:after:-translate-y-1/2 md:not-last:after:bg-gray-200 md:not-last:after:content-[''] md:not-last:after:end-0"
              >
                <Icon
                  className="size-8 text-[#5f9bfe] sm:size-9"
                  strokeWidth={1.25}
                  aria-hidden
                />
                <StatValue active={isInView} config={stat.value} />
                <p className="max-w-[12rem] text-[11px] font-medium uppercase leading-snug tracking-[0.14em] text-[#6B7280] md:max-w-none">
                  {labels[stat.labelKey]}
                </p>
              </li>
            )
          })}
        </ul>
      </motion.div>
    </section>
  )
}
