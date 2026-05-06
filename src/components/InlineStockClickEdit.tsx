import { Pencil } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { SavedFlash } from './SavedFlash'

type InlineStockClickEditProps = {
  initialValue: number
  className?: string
  /** Called when the user commits a new value (after blur/Enter). */
  onCommittedChange?: (next: number) => void
}

/** Plain-text look; hover shows soft fill + pencil. */
export function InlineStockClickEdit({
  initialValue,
  className = '',
  onCommittedChange,
}: InlineStockClickEditProps) {
  const uid = useId()
  const inputId = `${uid}-stock`
  const [committed, setCommitted] = useState(initialValue)
  const [value, setValue] = useState(String(initialValue))
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const flashSaved = useCallback(() => {
    setSaved(true)
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setSaved(false), 1600)
  }, [])

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const commit = useCallback(() => {
    const trimmed = value.trim()
    if (trimmed === '' || Number.isNaN(Number(trimmed))) {
      setValue(String(committed))
      setEditing(false)
      return
    }
    const next = Math.max(0, Math.round(Number(trimmed)))
    setValue(String(next))
    if (next !== committed) {
      setCommitted(next)
      flashSaved()
      onCommittedChange?.(next)
    }
    setEditing(false)
  }, [value, committed, flashSaved, onCommittedChange])

  if (!editing) {
    return (
      <div
        className={`group inline-flex min-w-0 items-center gap-1 justify-end sm:justify-start ${className}`.trim()}
      >
        <button
          type="button"
          id={inputId}
          onClick={() => setEditing(true)}
          className="rounded-md border-0 bg-transparent px-2 py-0.5 text-end text-xs font-medium tabular-nums text-zinc-900 outline-none ring-0 transition group-hover:bg-zinc-100/90 sm:text-start"
        >
          {committed}
        </button>
        <Pencil
          className="size-3 shrink-0 opacity-0 text-zinc-400 transition group-hover:opacity-100"
          aria-hidden
          strokeWidth={1.75}
        />
        <SavedFlash show={saved} />
      </div>
    )
  }

  return (
    <div
      className={`flex min-w-0 items-center justify-end gap-1.5 sm:justify-start ${className}`.trim()}
    >
      <label htmlFor={inputId} className="sr-only">
        Stock quantity
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="text"
        inputMode="numeric"
        dir="ltr"
        autoComplete="off"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur()
          if (e.key === 'Escape') {
            setValue(String(committed))
            setEditing(false)
          }
        }}
        className="w-14 min-w-0 rounded-md border border-zinc-200 bg-white px-1.5 py-0.5 text-end text-xs font-semibold tabular-nums text-zinc-900 outline-none transition focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/35 sm:w-16 sm:text-start"
      />
      <SavedFlash show={saved} />
    </div>
  )
}
