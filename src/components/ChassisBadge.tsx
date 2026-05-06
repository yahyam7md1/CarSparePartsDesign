type ChassisBadgeProps = {
  code: string
  className?: string
  /**
   * `default` — outlined, dense tables.
   * `soft` — pill with light accent fill (e.g. dashboard & vehicle library).
   */
  variant?: 'default' | 'soft'
}

const base =
  'inline-flex max-w-full shrink-0 items-center truncate font-semibold uppercase leading-none tracking-wide'

const variants = {
  default: `${base} rounded px-1.5 py-0.5 text-[10px] text-admin-navy ring-1 ring-admin-navy/15 bg-white`,
  soft: `${base} rounded-full px-2.5 py-1 text-[11px] text-admin-navy bg-admin-accent/20`,
}

/** Compact chassis code pill (F30, W204, …) — works on dense tables */
export function ChassisBadge({
  code,
  className = '',
  variant = 'default',
}: ChassisBadgeProps) {
  return (
    <span
      className={`${variants[variant]} ${className}`.trim()}
      title={code}
    >
      {code}
    </span>
  )
}
