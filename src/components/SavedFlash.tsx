import { Check } from 'lucide-react'

type SavedFlashProps = {
  show: boolean
  label?: string
}

/** Tiny inline confirmation after edits — accent #5f9bfe */
export function SavedFlash({ show, label = 'Saved' }: SavedFlashProps) {
  if (!show) return null
  return (
    <span
      className="inline-flex items-center gap-0.5 text-[10px] font-medium text-admin-accent tabular-nums"
      aria-live="polite"
    >
      <Check className="size-3 shrink-0 stroke-[2.5]" stroke="currentColor" aria-hidden />
      {label}
    </span>
  )
}
