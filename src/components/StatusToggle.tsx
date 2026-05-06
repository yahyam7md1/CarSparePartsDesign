type StatusToggleProps = {
  id: string
  active: boolean
  onChange: (next: boolean) => void
}

/** Compact switch + status dot (“Active” / “Hidden”). */
export function StatusToggle({
  id,
  active,
  onChange,
}: StatusToggleProps) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={active}
        aria-label={
          active
            ? 'Active — visible in catalog. Click to hide.'
            : 'Hidden — not visible in catalog. Click to activate.'
        }
        onClick={() => onChange(!active)}
        className={`relative flex h-4 w-8 shrink-0 items-center rounded-full p-px transition-colors ${
          active ? 'justify-end bg-emerald-500/90' : 'justify-start bg-zinc-300/90'
        }`}
      >
        <span
          className="pointer-events-none size-3 rounded-full bg-white shadow-sm ring-1 ring-black/[0.06]"
          aria-hidden
        />
      </button>
      <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-medium">
        <span
          className={`size-[5px] shrink-0 rounded-full ${
            active ? 'bg-emerald-500' : 'bg-zinc-400'
          }`}
          aria-hidden
        />
        <span
          className={active ? 'text-zinc-800' : 'text-zinc-500'}
        >
          {active ? 'Active' : 'Hidden'}
        </span>
      </span>
    </div>
  )
}
