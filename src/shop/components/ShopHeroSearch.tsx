import {
  ArrowRight,
  ChevronDown,
  Fingerprint,
  Layers,
  Search,
  Shield,
} from 'lucide-react'
import {
  type FormEvent,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useShopLanguage } from '../context/ShopLanguageContext'
import { shopNavStrings } from '../i18n/shopNavStrings'
import { createPortal } from 'react-dom'
import type { CategoryFilterScope } from '../../data/inventoryCategories'
import { InventoryCategoryCombobox } from '../../components/InventoryCategoryCombobox'
import {
  type HeroMake,
  getHeroMakesForLang,
  HERO_CHASSIS_BY_MAKE,
  HERO_SERIES_BY_MAKE,
} from '../data/vehicleHeroFitment'

type SearchMode = 'vehicle' | 'part'

type MakeValue = '' | HeroMake

const fieldLabel =
  'mb-3 block text-[11px] font-bold uppercase tracking-[0.18em] text-white/70'

const heroInput =
  'h-12 w-full rounded-lg border border-zinc-200/90 bg-[#F9FAFB] px-3.5 text-[13px] text-zinc-900 shadow-sm outline-none transition placeholder:font-normal placeholder:text-zinc-400 focus:border-[#5f9bfe] focus:ring-2 focus:ring-[#5f9bfe]/35 focus:ring-offset-0'

const comboboxTrigger =
  'min-h-12 w-full rounded-lg border border-zinc-200/90 bg-[#F9FAFB] px-3.5 text-[13px] font-medium text-zinc-900 shadow-sm outline-none transition focus-visible:border-[#5f9bfe] focus-visible:ring-2 focus-visible:ring-[#5f9bfe]/35 focus-visible:ring-offset-0'

const selectTriggerBase =
  'flex h-12 min-h-12 w-full items-center justify-between gap-2 rounded-lg border border-zinc-200/90 bg-white px-3 text-[13px] font-medium shadow-sm outline-none transition hover:border-zinc-300 focus-visible:border-[#5f9bfe] focus-visible:ring-2 focus-visible:ring-[#5f9bfe]/35 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-400 disabled:opacity-[0.85] disabled:hover:border-zinc-200'

const vehicleLabelClass =
  'mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70'

function FindPartsButton({ className = '', label }: { className?: string; label: string }) {
  return (
    <button
      type="submit"
      className={`group flex h-12 min-h-12 items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-5 text-[13px] font-semibold text-white shadow-sm outline-none transition hover:bg-[#152a4a] focus-visible:ring-2 focus-visible:ring-[#5f9bfe] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:bg-[#142844] ${className}`}
    >
      <span>{label}</span>
      <ArrowRight
        className="size-4 shrink-0 text-white transition group-hover:translate-x-px"
        strokeWidth={2}
        aria-hidden
      />
    </button>
  )
}

/** Custom select: list is portaled to `document.body` so it isn’t clipped by glass / hero overflow. */
function HeroPortalSelect({
  id,
  labelledBy,
  value,
  onChange,
  options,
  placeholder,
  disabled,
  className = '',
}: {
  id: string
  labelledBy?: string
  value: string
  onChange: (v: string) => void
  options: readonly { value: string; label: string }[]
  placeholder: string
  disabled?: boolean
  className?: string
}) {
  const listUid = useId()
  const listId = `${listUid}-hero-list`
  const rootRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 })

  const sel = options.find((o) => o.value === value)

  const updatePosition = useCallback(() => {
    const el = btnRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setPos({ top: r.bottom + 4, left: r.left, width: r.width })
  }, [])

  useEffect(() => {
    if (!open) return
    updatePosition()

    function onScrollOrResize() {
      updatePosition()
    }

    window.addEventListener('scroll', onScrollOrResize, true)
    window.addEventListener('resize', onScrollOrResize)
    return () => {
      window.removeEventListener('scroll', onScrollOrResize, true)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [open, updatePosition])

  useEffect(() => {
    if (!open) return
    function onDocPointerDown(e: MouseEvent) {
      const t = e.target as Node
      if (rootRef.current?.contains(t) || menuRef.current?.contains(t)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onDocPointerDown)
    return () => document.removeEventListener('mousedown', onDocPointerDown)
  }, [open])

  function pick(next: string) {
    if (disabled) return
    onChange(next)
    setOpen(false)
  }

  const textTone = disabled ? '' : value ? 'text-zinc-900' : 'text-zinc-400'

  const dropdown = open &&
    typeof document !== 'undefined' &&
    createPortal(
      <ul
        ref={menuRef}
        id={listId}
        role="listbox"
        aria-labelledby={labelledBy}
        style={{
          position: 'fixed',
          top: pos.top,
          left: pos.left,
          width: Math.max(pos.width, 200),
          zIndex: 99999,
        }}
        className="max-h-64 overflow-auto rounded-lg border border-zinc-200/95 bg-white py-1 shadow-xl shadow-black/15 outline-none"
      >
        {options.map((opt) => {
          const active = value === opt.value
          return (
            <li key={opt.value} role="presentation">
              <button
                id={`${id}-${opt.value}`}
                type="button"
                role="option"
                aria-selected={active}
                className={`w-full px-3 py-2.5 text-start text-[13px] text-zinc-900 transition hover:bg-zinc-50 ${active ? 'bg-zinc-100 font-medium' : ''}`}
                onClick={() => pick(opt.value)}
              >
                {opt.label}
              </button>
            </li>
          )
        })}
      </ul>,
      document.body,
    )

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        ref={btnRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelledBy}
        disabled={disabled}
        className={`${selectTriggerBase} ${textTone}`}
        onClick={() => {
          if (!disabled) {
            updatePosition()
            setOpen((o) => !o)
          }
        }}
      >
        <span className="min-w-0 flex-1 truncate text-start font-medium">
          {sel ? sel.label : placeholder}
        </span>
        <ChevronDown
          className={`size-4 shrink-0 opacity-70 transition ${open ? 'rotate-180' : ''}`}
          strokeWidth={1.75}
          aria-hidden
        />
      </button>
      {dropdown}
    </div>
  )
}

function HeroPortalCombobox({
  id,
  labelledBy,
  value,
  onChange,
  options,
  placeholder,
  disabled,
  className = '',
}: {
  id: string
  labelledBy?: string
  value: string
  onChange: (v: string) => void
  options: readonly { value: string; label: string }[]
  placeholder: string
  disabled?: boolean
  className?: string
}) {
  const listUid = useId()
  const listId = `${listUid}-combo-list`
  const rootRef = useRef<HTMLDivElement>(null)
  const anchorRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 })

  const selected = options.find((o) => o.value === value)

  const filtered = useMemo(() => {
    const q = draft.trim().toLowerCase().replace(/\s+/g, ' ')
    if (!q) return [...options]
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.value.toLowerCase().includes(q.replace(/\s/g, '')),
    )
  }, [draft, options])

  const updatePosition = useCallback(() => {
    const el = anchorRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setPos({ top: r.bottom + 4, left: r.left, width: r.width })
  }, [])

  useEffect(() => {
    if (open) return
    setDraft(selected?.label ?? '')
  }, [open, selected?.label, selected, value])

  useEffect(() => {
    if (disabled) {
      setOpen(false)
      setDraft('')
    }
  }, [disabled])

  useEffect(() => {
    if (!open) return
    updatePosition()
    function onSr() {
      updatePosition()
    }
    window.addEventListener('scroll', onSr, true)
    window.addEventListener('resize', onSr)
    return () => {
      window.removeEventListener('scroll', onSr, true)
      window.removeEventListener('resize', onSr)
    }
  }, [open, updatePosition])

  useEffect(() => {
    if (!open) return
    function onDocPointerDown(e: MouseEvent) {
      const t = e.target as Node
      if (rootRef.current?.contains(t) || menuRef.current?.contains(t)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onDocPointerDown)
    return () => document.removeEventListener('mousedown', onDocPointerDown)
  }, [open])

  function pick(next: string) {
    if (disabled) return
    onChange(next)
    const opt = options.find((o) => o.value === next)
    setDraft(opt?.label ?? '')
    setOpen(false)
  }

  const displayValue =
    disabled ? '' : open ? draft : selected?.label ?? ''

  function openSheet() {
    if (disabled) return
    setDraft(selected?.label ?? '')
    setOpen(true)
    updatePosition()
    queueMicrotask(() => inputRef.current?.focus({ preventScroll: true }))
  }

  const dropdown =
    open &&
    !disabled &&
    typeof document !== 'undefined' &&
    createPortal(
      <ul
        ref={menuRef}
        id={listId}
        role="listbox"
        aria-labelledby={labelledBy}
        style={{
          position: 'fixed',
          top: pos.top,
          left: pos.left,
          width: Math.max(pos.width, 200),
          zIndex: 99999,
        }}
        className="max-h-64 overflow-auto rounded-lg border border-zinc-200/95 bg-white py-1 shadow-xl shadow-black/15 outline-none"
        onMouseDown={(e) => {
          e.preventDefault()
        }}
      >
        {filtered.length === 0 ? (
          <li role="presentation" className="px-3 py-2.5 text-[13px] text-zinc-400">
            No matches
          </li>
        ) : (
          filtered.map((opt) => {
            const active = value === opt.value
            return (
              <li key={opt.value} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`w-full px-3 py-2.5 text-start text-[13px] text-zinc-900 transition hover:bg-zinc-50 ${active ? 'bg-zinc-100 font-medium' : ''}`}
                  onClick={() => pick(opt.value)}
                >
                  {opt.label}
                </button>
              </li>
            )
          })
        )}
      </ul>,
      document.body,
    )

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <div
        ref={anchorRef}
        className={`flex h-12 min-h-12 w-full items-center gap-2 rounded-lg border border-zinc-200/90 bg-white px-2.5 text-[13px] shadow-sm outline-none transition focus-within:border-[#5f9bfe] focus-within:ring-2 focus-within:ring-[#5f9bfe]/35 focus-within:ring-offset-0 ${disabled ? 'pointer-events-none cursor-not-allowed border-zinc-200/70 bg-zinc-100 opacity-[0.88]' : ''}`}
      >
        <Search
          className="pointer-events-none size-4 shrink-0 text-zinc-400"
          strokeWidth={1.75}
          aria-hidden
        />
        <input
          ref={inputRef}
          id={id}
          type="text"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={labelledBy}
          autoComplete="off"
          spellCheck={false}
          disabled={disabled}
          placeholder={placeholder}
          value={displayValue}
          className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-zinc-900 outline-none placeholder:font-normal placeholder:text-zinc-400 disabled:bg-transparent disabled:text-zinc-400"
          onChange={(e) => {
            const next = e.target.value
            setDraft(next)
            if (!disabled) {
              setOpen(true)
              updatePosition()
            }
          }}
          onFocus={() => {
            if (disabled) return
            setOpen(true)
            setDraft(selected?.label ?? '')
          }}
          onKeyDown={(e) => {
            if (disabled) return
            if (e.key === 'Escape') {
              e.preventDefault()
              setDraft(selected?.label ?? '')
              setOpen(false)
            }
            if (e.key === 'Enter') {
              e.preventDefault()
              const first = filtered[0]
              if (first) pick(first.value)
            }
          }}
        />
        <button
          type="button"
          disabled={disabled}
          tabIndex={-1}
          className="flex shrink-0 items-center justify-center rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 disabled:pointer-events-none"
          aria-hidden
          onClick={() => {
            if (!open) {
              openSheet()
            } else {
              inputRef.current?.blur()
              setOpen(false)
            }
          }}
        >
          <ChevronDown
            className={`size-4 transition ${open ? 'rotate-180' : ''}`}
            strokeWidth={1.75}
          />
        </button>
      </div>
      {dropdown}
    </div>
  )
}

function MakeSelectHero({
  value,
  onChange,
  id,
  labelledBy,
  options,
  placeholder,
  className = '',
}: {
  value: MakeValue
  onChange: (v: MakeValue) => void
  id: string
  labelledBy: string
  options: readonly { value: HeroMake; label: string }[]
  placeholder: string
  className?: string
}) {
  return (
    <HeroPortalSelect
      id={id}
      labelledBy={labelledBy}
      value={value}
      onChange={(v) => onChange(v as HeroMake)}
      options={options}
      placeholder={placeholder}
      className={className}
    />
  )
}

export function ShopHeroSearch() {
  const { lang } = useShopLanguage()
  const t = shopNavStrings(lang)
  const makeOptions = useMemo(() => getHeroMakesForLang(lang), [lang])
  const uid = useId()
  const makeLabelDesktopId = `${uid}-make-lbl-d`
  const makeControlDesktopId = `${uid}-make-dd-d`
  const makeLabelMobileId = `${uid}-make-lbl-m`
  const makeControlMobileId = `${uid}-make-dd-m`
  const seriesLabelDesktopId = `${uid}-series-lbl-d`
  const chassisLabelDesktopId = `${uid}-chassis-lbl-d`
  const seriesLabelMobileId = `${uid}-series-lbl-m`
  const chassisLabelMobileId = `${uid}-chassis-lbl-m`
  const [mode, setMode] = useState<SearchMode>('vehicle')
  const [make, setMake] = useState<MakeValue>('')
  const [series, setSeries] = useState('')
  const [chassis, setChassis] = useState('')
  const [categoryScope, setCategoryScope] = useState<CategoryFilterScope>({
    kind: 'all',
  })
  const [oem, setOem] = useState('')

  function setMakeAndClear(next: MakeValue) {
    setMake(next)
    setSeries('')
    setChassis('')
  }

  const seriesOptions = make ? HERO_SERIES_BY_MAKE[make] : []
  const chassisOptions = make ? HERO_CHASSIS_BY_MAKE[make] : []

  function onSubmit(e: FormEvent) {
    e.preventDefault()
  }

  return (
    <div className="relative z-10 mx-auto w-full max-w-[min(90rem,calc(100vw-1.5rem))]">
      <div className="rounded-2xl bg-gradient-to-b from-white/15 to-white/5 p-px shadow-2xl shadow-[0_28px_64px_-14px_rgb(27_54_93/0.42),0_12px_32px_-12px_rgb(0_0_0/0.35)]">
        <div className="relative overflow-visible rounded-[15px] border border-white/10 bg-white/[0.05] p-10 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.07)] backdrop-blur-2xl">
          <div className="mb-8 flex justify-center px-1">
            <div
              className="flex w-full max-w-md gap-0.5 rounded-full border border-white/15 bg-black/25 p-0.5 backdrop-blur-md sm:max-w-lg"
              role="tablist"
              aria-label={t.heroSearchModeAria}
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'vehicle'}
                className={`min-h-9 flex-1 rounded-full px-4 py-2 text-center text-[13px] font-medium transition sm:min-h-10 sm:text-sm ${
                  mode === 'vehicle'
                    ? 'bg-[#1B365D] text-white'
                    : 'bg-transparent text-white/50 hover:text-white/[0.65]'
                }`}
                onClick={() => setMode('vehicle')}
              >
                {t.heroModeVehicle}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'part'}
                className={`min-h-9 flex-1 rounded-full px-4 py-2 text-center text-[13px] font-medium transition sm:min-h-10 sm:text-sm ${
                  mode === 'part'
                    ? 'bg-[#1B365D] text-white'
                    : 'bg-transparent text-white/50 hover:text-white/[0.65]'
                }`}
                onClick={() => setMode('part')}
              >
                {t.heroModePart}
              </button>
            </div>
          </div>

          <form onSubmit={onSubmit}>
            {mode === 'vehicle' ? (
              <>
                <div className="hidden lg:grid lg:grid-cols-4 lg:gap-x-6 lg:gap-y-3">
                  <div>
                    <div id={makeLabelDesktopId} className={vehicleLabelClass}>
                      <Shield
                        className="size-3 shrink-0 text-white/80"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                      <span>{t.heroMake}</span>
                    </div>
                  </div>
                  <div id={seriesLabelDesktopId} className={vehicleLabelClass}>
                    <Layers
                      className="size-3 shrink-0 text-white/80"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                    <span>{t.heroSeries}</span>
                  </div>
                  <div id={chassisLabelDesktopId} className={vehicleLabelClass}>
                    <Fingerprint
                      className="size-3 shrink-0 text-white/80"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                    <span>{t.heroChassis}</span>
                  </div>
                  <div aria-hidden className="min-h-[1.25rem]" />

                  <MakeSelectHero
                    id={makeControlDesktopId}
                    labelledBy={makeLabelDesktopId}
                    value={make}
                    onChange={setMakeAndClear}
                    options={makeOptions}
                    placeholder={t.heroSelectMake}
                    className="self-end"
                  />
                  <HeroPortalCombobox
                    id="hero-series"
                    labelledBy={seriesLabelDesktopId}
                    value={series}
                    onChange={setSeries}
                    options={seriesOptions}
                    placeholder={make ? t.heroSeriesPh : t.heroSeriesPhNeedMake}
                    disabled={!make}
                    className="self-end"
                  />
                  <div className="self-end">
                    <HeroPortalCombobox
                      id="hero-chassis"
                      labelledBy={chassisLabelDesktopId}
                      value={chassis}
                      onChange={setChassis}
                      options={chassisOptions}
                      placeholder={make ? t.heroChassisPh : t.heroChassisPhNeedMake}
                      disabled={!make}
                    />
                  </div>
                  <div className="flex self-end">
                    <FindPartsButton className="w-full" label={t.heroFindParts} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:hidden">
                  <div>
                    <div id={makeLabelMobileId} className={vehicleLabelClass}>
                      <Shield
                        className="size-3 shrink-0 text-white/80"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                      <span>{t.heroMake}</span>
                    </div>
                    <MakeSelectHero
                      id={makeControlMobileId}
                      labelledBy={makeLabelMobileId}
                      value={make}
                      onChange={setMakeAndClear}
                      options={makeOptions}
                      placeholder={t.heroSelectMake}
                    />
                  </div>
                  <div>
                    <div id={seriesLabelMobileId} className={vehicleLabelClass}>
                      <Layers
                        className="size-3 shrink-0 text-white/80"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                      <span>{t.heroSeries}</span>
                    </div>
                    <HeroPortalCombobox
                      id="hero-series-m"
                      labelledBy={seriesLabelMobileId}
                      value={series}
                      onChange={setSeries}
                      options={seriesOptions}
                      placeholder={make ? t.heroSeriesPh : t.heroSeriesPhNeedMake}
                      disabled={!make}
                    />
                  </div>
                  <div>
                    <div id={chassisLabelMobileId} className={vehicleLabelClass}>
                      <Fingerprint
                        className="size-3 shrink-0 text-white/80"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                      <span>{t.heroChassis}</span>
                    </div>
                    <HeroPortalCombobox
                      id="hero-chassis-m"
                      labelledBy={chassisLabelMobileId}
                      value={chassis}
                      onChange={setChassis}
                      options={chassisOptions}
                      placeholder={make ? t.heroChassisPh : t.heroChassisPhNeedMake}
                      disabled={!make}
                    />
                  </div>
                  <FindPartsButton className="w-full" label={t.heroFindParts} />
                </div>
              </>
            ) : (
              <>
                <div className="hidden lg:grid lg:grid-cols-4 lg:gap-x-6 lg:gap-y-3">
                  <p id="hero-part-lbl-d" className={fieldLabel}>
                    {t.heroPartType}
                  </p>
                  <label htmlFor="hero-oem" className={fieldLabel}>
                    {t.heroOemLabel}
                  </label>
                  <div aria-hidden className="min-h-[1.25rem]" />
                  <div aria-hidden className="min-h-[1.25rem]" />

                  <div aria-labelledby="hero-part-lbl-d" className="self-end">
                    <InventoryCategoryCombobox
                      value={categoryScope}
                      onChange={setCategoryScope}
                      triggerClassName={comboboxTrigger}
                    />
                  </div>
                  <input
                    id="hero-oem"
                    value={oem}
                    onChange={(e) => setOem(e.target.value)}
                    placeholder={t.heroOemPlaceholder}
                    dir="auto"
                    autoComplete="off"
                    className={`${heroInput} self-end`}
                  />
                  <div aria-hidden className="self-end" />

                  <div className="flex self-end justify-end">
                    <FindPartsButton className="w-full lg:min-w-[10.75rem]" label={t.heroFindParts} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:hidden">
                  <div aria-labelledby="hero-part-m-lbl">
                    <p id="hero-part-m-lbl" className={fieldLabel}>
                      {t.heroPartType}
                    </p>
                    <InventoryCategoryCombobox
                      value={categoryScope}
                      onChange={setCategoryScope}
                      triggerClassName={comboboxTrigger}
                    />
                  </div>
                  <div>
                    <label htmlFor="hero-oem-m" className={fieldLabel}>
                      {t.heroOemLabel}
                    </label>
                    <input
                      id="hero-oem-m"
                      value={oem}
                      onChange={(e) => setOem(e.target.value)}
                      placeholder={t.heroOemPlaceholder}
                      dir="auto"
                      autoComplete="off"
                      className={heroInput}
                    />
                  </div>
                  <FindPartsButton className="w-full" label={t.heroFindParts} />
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
