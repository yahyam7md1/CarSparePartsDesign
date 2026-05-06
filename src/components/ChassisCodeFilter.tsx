import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Car } from 'lucide-react'
import { ChassisBadge } from './ChassisBadge'

const CHASSIS_OPTIONS = [
  'F30',
  'F31',
  'G30',
  'G31',
  'W204',
  'W205',
  'W212',
  '5G',
  'B9',
  'L405',
  'L494',
] as const

const filterInputClasses =
  'h-12 min-h-12 box-border w-full min-w-0 rounded-lg border border-zinc-200 bg-white ps-11 pe-3 text-[13px] text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/25'

type ChassisCodeFilterProps = {
  value: string
  onChange: (next: string) => void
  id?: string
}

/** Searchable list + free text filter for chassis codes */
export function ChassisCodeFilter({
  value,
  onChange,
  id: idProp,
}: ChassisCodeFilterProps) {
  const uid = useId()
  const inputId = idProp ?? `${uid}-chassis`
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  const q = value.trim().toLowerCase()
  const suggestions = CHASSIS_OPTIONS.filter((c) =>
    c.toLowerCase().includes(q),
  ).slice(0, 8)

  useEffect(() => {
    function close(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const pick = useCallback(
    (code: string) => {
      onChange(code)
      setOpen(false)
    },
    [onChange],
  )

  return (
    <div ref={rootRef} className="relative min-w-0 w-full">
      <label htmlFor={inputId} className="sr-only">
        Chassis code
      </label>
      <div className="relative">
        <Car
          className="pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-zinc-400 start-3"
          strokeWidth={2}
          aria-hidden
        />
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          placeholder="Chassis code…"
          autoComplete="off"
          className={filterInputClasses}
          dir="ltr"
        />
      </div>
      {open && suggestions.length > 0 ? (
        <ul
          className="absolute z-30 mt-1 max-h-56 w-full overflow-auto rounded-lg border border-zinc-200 bg-white py-1 text-[13px] shadow-lg"
          role="listbox"
        >
          {suggestions.map((code) => (
            <li key={code} role="option">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(code)}
                className="flex w-full items-center gap-2 px-2 py-1.5 text-start hover:bg-zinc-50"
              >
                <ChassisBadge code={code} />
                <span className="font-mono text-xs text-zinc-600">{code}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
