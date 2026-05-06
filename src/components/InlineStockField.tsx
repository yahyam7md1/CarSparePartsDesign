import { useCallback, useRef, useState } from 'react'
import { SavedFlash } from './SavedFlash'

type InlineStockFieldProps = {
  id: string
  initialValue: number
  className?: string
}

export function InlineStockField({
  id,
  initialValue,
  className = '',
}: InlineStockFieldProps) {
  const [committed, setCommitted] = useState(initialValue)
  const [value, setValue] = useState(String(initialValue))
  const [saved, setSaved] = useState(false)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const flashSaved = useCallback(() => {
    setSaved(true)
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setSaved(false), 1600)
  }, [])

  const commit = useCallback(() => {
    const trimmed = value.trim()
    if (trimmed === '' || Number.isNaN(Number(trimmed))) {
      setValue(String(committed))
      return
    }
    const next = Math.max(0, Math.round(Number(trimmed)))
    setValue(String(next))
    if (next !== committed) {
      setCommitted(next)
      flashSaved()
    }
  }, [value, committed, flashSaved])

  return (
    <div
      className={`flex min-w-0 items-center justify-end gap-1.5 sm:justify-start ${className}`.trim()}
    >
      <label htmlFor={id} className="sr-only">
        Stock quantity
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        dir="ltr"
        autoComplete="off"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.currentTarget.blur()
          }
        }}
        className="w-14 min-w-0 rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-end text-xs font-medium tabular-nums text-zinc-900 outline-none transition focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/35 sm:w-16 sm:text-start"
      />
      <SavedFlash show={saved} />
    </div>
  )
}
