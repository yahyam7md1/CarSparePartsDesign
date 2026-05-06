import { Car, ImageIcon, Plus, Search, X } from 'lucide-react'
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react'
import { ChassisBadge } from './ChassisBadge'
import {
  type FitmentOption,
  FITMENT_CATALOG,
  fitmentLabel,
} from '../data/vehicleFitment'

const PRODUCT_CATEGORIES = [
  'Brakes',
  'Engine',
  'Electrical',
  'Filters',
  'Body',
  'Interior',
] as const

const BRANDS = [
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'VW',
  'Porsche',
  'Land Rover',
  'Other',
] as const

type LocalImage = { id: string; file: File; url: string }

const labelClass =
  'mb-0.5 block text-[10px] font-semibold uppercase tracking-wide text-admin-navy'

const fieldClass =
  'w-full min-w-0 rounded-md border border-zinc-200 bg-white px-2 py-1.5 text-[13px] text-zinc-900 shadow-sm outline-none transition focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/25'

const textareaClass = `${fieldClass} min-h-[72px] resize-y leading-snug`

type AddProductModalProps = {
  open: boolean
  onClose: () => void
}

export function AddProductModal({ open, onClose }: AddProductModalProps) {
  const dialogId = useId()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imagesRef = useRef<LocalImage[]>([])

  const [sku, setSku] = useState('')
  const [oem, setOem] = useState('')
  const [brand, setBrand] = useState<string>(BRANDS[0])
  const [category, setCategory] = useState<string>(PRODUCT_CATEGORIES[0])
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')

  const [nameEn, setNameEn] = useState('')
  const [nameAr, setNameAr] = useState('')
  const [descEn, setDescEn] = useState('')
  const [descAr, setDescAr] = useState('')

  const [fitmentQuery, setFitmentQuery] = useState('')
  const [fitmentOpen, setFitmentOpen] = useState(false)
  const [fitmentTags, setFitmentTags] = useState<FitmentOption[]>([])

  const [images, setImages] = useState<LocalImage[]>([])
  imagesRef.current = images

  const [dragOver, setDragOver] = useState(false)

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((i) => URL.revokeObjectURL(i.url))
    }
  }, [])

  const revokeAndClearImages = useCallback(() => {
    setImages((prev) => {
      prev.forEach((i) => URL.revokeObjectURL(i.url))
      return []
    })
  }, [])

  const addFiles = useCallback((list: FileList | File[]) => {
    const next = Array.from(list).filter((f) => f.type.startsWith('image/'))
    if (next.length === 0) return
    setImages((prev) => [
      ...prev,
      ...next.map((file) => ({
        id: crypto.randomUUID(),
        file,
        url: URL.createObjectURL(file),
      })),
    ])
  }, [])

  const removeImage = useCallback((id: string) => {
    setImages((prev) => {
      const hit = prev.find((i) => i.id === id)
      if (hit) URL.revokeObjectURL(hit.url)
      return prev.filter((i) => i.id !== id)
    })
  }, [])

  const fitmentSuggestions = useMemo(() => {
    const q = fitmentQuery.trim().toLowerCase()
    const taken = new Set(fitmentTags.map((t) => t.id))
    return FITMENT_CATALOG.filter((o) => {
      if (taken.has(o.id)) return false
      if (!q) return true
      return fitmentLabel(o).toLowerCase().includes(q)
    }).slice(0, 12)
  }, [fitmentQuery, fitmentTags])

  const addFitment = useCallback((opt: FitmentOption) => {
    setFitmentTags((t) => [...t, opt])
    setFitmentQuery('')
    setFitmentOpen(false)
  }, [])

  const removeFitment = useCallback((id: string) => {
    setFitmentTags((t) => t.filter((x) => x.id !== id))
  }, [])

  const resetForm = useCallback(() => {
    setSku('')
    setOem('')
    setBrand(BRANDS[0])
    setCategory(PRODUCT_CATEGORIES[0])
    setPrice('')
    setStock('')
    setNameEn('')
    setNameAr('')
    setDescEn('')
    setDescAr('')
    setFitmentQuery('')
    setFitmentTags([])
    revokeAndClearImages()
  }, [revokeAndClearImages])

  const handleClose = useCallback(() => {
    resetForm()
    onClose()
  }, [onClose, resetForm])

  const fitmentBoxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function closeFit(e: MouseEvent) {
      if (!fitmentBoxRef.current?.contains(e.target as Node)) {
        setFitmentOpen(false)
      }
    }
    document.addEventListener('mousedown', closeFit)
    return () => document.removeEventListener('mousedown', closeFit)
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    handleClose()
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4"
      aria-labelledby={`${dialogId}-title`}
      role="presentation"
    >
      <button
        type="button"
        tabIndex={-1}
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        aria-label="Close dialog"
        onClick={handleClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative flex max-h-[min(92vh,900px)] w-full max-w-5xl flex-col overflow-hidden rounded-t-xl border border-zinc-200 bg-admin-canvas shadow-2xl sm:rounded-xl"
      >
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-zinc-200 bg-white px-3 py-2">
          <div className="min-w-0">
            <h2
              id={`${dialogId}-title`}
              className="truncate text-sm font-semibold text-admin-navy"
            >
              Add new product
            </h2>
            <p className="truncate text-[10px] text-zinc-500">
              General · bilingual · fitment · media
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800"
            aria-label="Close"
          >
            <X className="size-4" strokeWidth={2} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto"
        >
          <div className="space-y-3 p-3">
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:items-start">
              {/* Left · general */}
              <section className="space-y-2 rounded-lg border border-zinc-200/90 bg-white p-2.5 shadow-sm">
                <h3 className="border-b border-zinc-100 pb-1 text-[10px] font-semibold uppercase tracking-wide text-admin-navy">
                  General
                </h3>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor={`${dialogId}-sku`} className={labelClass}>
                      SKU
                    </label>
                    <input
                      id={`${dialogId}-sku`}
                      value={sku}
                      onChange={(e) => setSku(e.target.value)}
                      className={fieldClass}
                      dir="ltr"
                      autoComplete="off"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor={`${dialogId}-oem`} className={labelClass}>
                      OEM number
                    </label>
                    <input
                      id={`${dialogId}-oem`}
                      value={oem}
                      onChange={(e) => setOem(e.target.value)}
                      className={fieldClass}
                      dir="ltr"
                      autoComplete="off"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${dialogId}-brand`} className={labelClass}>
                      Brand
                    </label>
                    <select
                      id={`${dialogId}-brand`}
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className={fieldClass}
                    >
                      {BRANDS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`${dialogId}-cat`} className={labelClass}>
                      Category
                    </label>
                    <select
                      id={`${dialogId}-cat`}
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className={fieldClass}
                    >
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`${dialogId}-price`} className={labelClass}>
                      Price (EUR)
                    </label>
                    <input
                      id={`${dialogId}-price`}
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className={fieldClass}
                      inputMode="decimal"
                      dir="ltr"
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${dialogId}-stock`} className={labelClass}>
                      Stock
                    </label>
                    <input
                      id={`${dialogId}-stock`}
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      className={fieldClass}
                      inputMode="numeric"
                      dir="ltr"
                      placeholder="0"
                    />
                  </div>
                </div>
              </section>

              {/* Right · bilingual */}
              <section className="space-y-2 rounded-lg border border-zinc-200/90 bg-white p-2.5 shadow-sm">
                <h3 className="border-b border-zinc-100 pb-1 text-[10px] font-semibold uppercase tracking-wide text-admin-navy">
                  Bilingual content
                </h3>

                <div className="grid gap-2 lg:grid-cols-2">
                  <div className="rounded-md border border-zinc-100 bg-zinc-50/60 p-2">
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-zinc-500">
                      English
                    </p>
                    <label
                      htmlFor={`${dialogId}-name-en`}
                      className="sr-only"
                    >
                      Product name (English)
                    </label>
                    <input
                      id={`${dialogId}-name-en`}
                      value={nameEn}
                      onChange={(e) => setNameEn(e.target.value)}
                      placeholder="Product name"
                      className={`${fieldClass} bg-white`}
                      dir="auto"
                    />
                  </div>
                  <div className="rounded-md border border-zinc-100 bg-zinc-50/60 p-2">
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-zinc-500">
                      العربية
                    </p>
                    <label
                      htmlFor={`${dialogId}-name-ar`}
                      className="sr-only"
                    >
                      اسم المنتج
                    </label>
                    <input
                      id={`${dialogId}-name-ar`}
                      value={nameAr}
                      onChange={(e) => setNameAr(e.target.value)}
                      placeholder="اسم المنتج"
                      className={`${fieldClass} bg-white`}
                      dir="rtl"
                    />
                  </div>
                </div>

                <div className="grid gap-2 lg:grid-cols-2">
                  <div className="rounded-md border border-zinc-100 bg-zinc-50/60 p-2">
                    <label
                      htmlFor={`${dialogId}-desc-en`}
                      className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-zinc-500"
                    >
                      Description
                    </label>
                    <textarea
                      id={`${dialogId}-desc-en`}
                      value={descEn}
                      onChange={(e) => setDescEn(e.target.value)}
                      placeholder="Long description (EN)"
                      className={`${textareaClass} bg-white`}
                      dir="auto"
                    />
                  </div>
                  <div className="rounded-md border border-zinc-100 bg-zinc-50/60 p-2">
                    <label
                      htmlFor={`${dialogId}-desc-ar`}
                      className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-zinc-500"
                    >
                      الوصف
                    </label>
                    <textarea
                      id={`${dialogId}-desc-ar`}
                      value={descAr}
                      onChange={(e) => setDescAr(e.target.value)}
                      placeholder="الوصف الكامل"
                      className={`${textareaClass} bg-white`}
                      dir="rtl"
                    />
                  </div>
                </div>

                <p className="text-[10px] leading-snug text-zinc-500">
                  English and Arabic fields are aligned in pairs for translation
                  QA — layout uses logical spacing for RTL.
                </p>
              </section>
            </div>

            {/* Vehicle fitment */}
            <section className="space-y-2 rounded-lg border border-zinc-200/90 bg-white p-2.5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-1">
                <h3 className="text-[10px] font-semibold uppercase tracking-wide text-admin-navy">
                  Vehicle fitment
                </h3>
                <span className="text-[10px] text-zinc-500">
                  Brand › Series › Chassis
                </span>
              </div>
              <div className="relative" ref={fitmentBoxRef}>
                <label htmlFor={`${dialogId}-fitment`} className={labelClass}>
                  Search vehicles
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 size-3.5 -translate-y-1/2 text-zinc-400 start-2"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <input
                    id={`${dialogId}-fitment`}
                    type="text"
                    value={fitmentQuery}
                    onChange={(e) => {
                      setFitmentQuery(e.target.value)
                      setFitmentOpen(true)
                    }}
                    onFocus={() => setFitmentOpen(true)}
                    placeholder="Type brand, series, or chassis (e.g. F30, BMW)…"
                    className={`${fieldClass} ps-8`}
                    dir="ltr"
                    autoComplete="off"
                  />
                </div>
                {fitmentOpen && fitmentSuggestions.length > 0 ? (
                  <ul
                    className="absolute z-20 mt-1 max-h-48 w-full overflow-auto rounded-md border border-zinc-200 bg-white py-1 text-[12px] shadow-lg"
                    role="listbox"
                  >
                    {fitmentSuggestions.map((opt) => (
                      <li key={opt.id} role="option">
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => addFitment(opt)}
                          className="flex w-full items-center gap-2 px-2 py-1.5 text-start hover:bg-zinc-50"
                        >
                          <Car
                            className="size-3.5 shrink-0 text-zinc-400"
                            strokeWidth={2}
                            aria-hidden
                          />
                          <span className="min-w-0 flex-1 truncate text-zinc-800">
                            {fitmentLabel(opt)}
                          </span>
                          <ChassisBadge code={opt.chassis} />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="flex min-h-[2rem] flex-wrap gap-1">
                {fitmentTags.length === 0 ? (
                  <span className="text-[11px] text-zinc-400">
                    No vehicles selected.
                  </span>
                ) : (
                  fitmentTags.map((tag) => (
                    <span
                      key={tag.id}
                      className="inline-flex max-w-full items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 py-0.5 ps-2 pe-1 text-[11px] text-zinc-800"
                    >
                      <span className="min-w-0 truncate">
                        <span className="font-medium text-zinc-900">
                          {tag.brand}
                        </span>
                        <span className="text-zinc-500"> › </span>
                        <span className="text-zinc-700">{tag.series}</span>
                        <span className="text-zinc-500"> › </span>
                        <ChassisBadge code={tag.chassis} />
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFitment(tag.id)}
                        className="shrink-0 rounded-full p-0.5 text-zinc-500 hover:bg-red-50 hover:text-red-600"
                        aria-label={`Remove ${fitmentLabel(tag)}`}
                      >
                        <X className="size-3" strokeWidth={2} />
                      </button>
                    </span>
                  ))
                )}
              </div>
            </section>

            {/* Images */}
            <section className="space-y-2 rounded-lg border border-zinc-200/90 bg-white p-2.5 shadow-sm">
              <h3 className="border-b border-zinc-100 pb-1 text-[10px] font-semibold uppercase tracking-wide text-admin-navy">
                Product images
              </h3>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => {
                  if (e.target.files?.length) addFiles(e.target.files)
                  e.target.value = ''
                }}
              />
              <button
                type="button"
                onDragOver={(e) => {
                  e.preventDefault()
                  setDragOver(true)
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setDragOver(false)
                  if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files)
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`flex w-full flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed px-3 py-6 text-center transition ${
                  dragOver
                    ? 'border-admin-accent bg-admin-accent/10'
                    : 'border-zinc-200 bg-zinc-50/50 hover:border-zinc-300'
                } `}
              >
                <ImageIcon
                  className="size-7 text-zinc-400"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <span className="text-[12px] font-medium text-zinc-700">
                  Drag & drop images here
                </span>
                <span className="text-[11px] text-zinc-500">
                  or click to browse · multiple files · first image is catalog
                  main
                </span>
              </button>

              {images.length > 0 ? (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                  {images.map((img, index) => (
                    <div
                      key={img.id}
                      className="group relative aspect-square overflow-hidden rounded-md bg-zinc-100 ring-1 ring-zinc-200"
                    >
                      <img
                        src={img.url}
                        alt=""
                        className="size-full object-cover"
                      />
                      {index === 0 ? (
                        <span className="absolute start-1 top-1 rounded bg-admin-accent px-1 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white shadow">
                          Main image
                        </span>
                      ) : null}
                      <div className="absolute inset-x-0 bottom-0 flex justify-end bg-gradient-to-t from-black/50 to-transparent p-1 opacity-0 transition group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            removeImage(img.id)
                          }}
                          className="rounded bg-white/95 px-1.5 py-0.5 text-[10px] font-semibold text-red-600 shadow hover:bg-red-50"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          </div>

          <div className="sticky bottom-0 flex shrink-0 justify-end gap-2 border-t border-zinc-200 bg-white px-3 py-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-[13px] font-medium text-zinc-700 shadow-sm hover:bg-zinc-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md bg-admin-navy px-3 py-1.5 text-[13px] font-semibold text-white shadow-sm hover:bg-admin-navy/90"
            >
              <Plus className="size-3.5" strokeWidth={2} />
              Save product
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
