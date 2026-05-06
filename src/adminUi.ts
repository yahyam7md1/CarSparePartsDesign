/** Shared list/table layout — Inventory · Vehicle Library · Categories */
/** Horizontal gutter comes from AdminLayout main (p-8 lg:p-10). */
export const adminPageWrap =
  'mx-auto w-full min-w-0 max-w-[1600px] space-y-3 bg-admin-canvas'

export const adminHeaderRow =
  'flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200/80 pb-3'

export const adminPrimaryAddButton =
  'inline-flex shrink-0 items-center gap-2 rounded-lg bg-admin-navy px-4 py-2.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-admin-navy/90'

/** Primary pill (static) — same fill/type as chip links, no hover affordance */
export const adminPrimaryChip =
  'inline-flex whitespace-nowrap rounded-full bg-[#1B365D]/10 px-3 py-1 text-[11px] font-semibold text-[#1B365D]'

/** Pill links (fitment, parts catalog) — brand primary with hover darken + underline */
export const adminPrimaryChipLink =
  `${adminPrimaryChip} cursor-pointer underline-offset-2 transition hover:bg-[#1B365D]/22 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]/40`

export const adminTableCard =
  'w-full overflow-hidden rounded-lg border border-zinc-200/90 bg-white shadow-sm ring-1 ring-zinc-900/[0.04]'

export const adminTableToolbar =
  'border-b border-zinc-100 bg-zinc-50/80 px-3 py-1.5'

export const adminTableToolbarText =
  'text-[10px] font-semibold uppercase tracking-wider text-zinc-500'

export const adminTableScrollWrap = 'w-full overflow-x-auto'

/** Full-width table; min-w only for horizontal scroll on narrow viewports */
export const adminTable = 'w-full min-w-0 border-collapse text-[11px] leading-tight'

export const adminTheadRow =
  'border-b border-zinc-200 bg-zinc-50 text-[10px] uppercase tracking-wider text-admin-navy'

export const adminTh = 'whitespace-nowrap py-2 ps-3 pe-2 text-start font-semibold'

export const adminThEnd = 'whitespace-nowrap py-2 ps-3 pe-3 text-end font-semibold'

export const adminTbodyRow =
  'border-b border-zinc-100 odd:bg-zinc-50/50 hover:bg-zinc-100/60'

export const adminTd = 'py-2 ps-3 pe-2 align-middle'

export const adminTdEnd = 'py-2 ps-3 pe-3 align-middle'

export const adminActionBtn =
  'rounded p-1.5 text-zinc-500 transition hover:bg-admin-accent/15 hover:text-admin-navy'

export const adminActionBtnDanger =
  'rounded p-1.5 text-zinc-500 transition hover:bg-red-50 hover:text-red-600'

export const adminFilterCard =
  'w-full rounded-lg border border-zinc-200/90 bg-white p-3 shadow-sm'

export const adminFieldLabel =
  'mb-0.5 block text-[10px] font-semibold uppercase tracking-wide text-admin-navy'

export const adminField =
  'w-full min-w-0 rounded-md border border-zinc-200 bg-white px-2 py-1.5 text-[13px] text-zinc-900 shadow-sm outline-none transition focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/25'

export const adminModalShell =
  'relative flex max-h-[min(90vh,560px)] w-full flex-col overflow-hidden rounded-t-xl border border-zinc-200 bg-white shadow-2xl sm:rounded-xl'

export const adminModalHeader =
  'flex shrink-0 items-center justify-between gap-2 border-b border-zinc-200 px-3 py-2.5'

export const adminModalTitle = 'text-sm font-semibold text-admin-navy'

export const adminModalBody = 'min-h-0 flex-1 overflow-y-auto p-3'
