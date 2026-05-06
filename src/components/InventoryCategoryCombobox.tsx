import { ChevronDown, Search } from 'lucide-react'
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import {
  type CategoryFilterScope,
  breadcrumbDisplay,
  filterCategoryTree,
  getLeaf,
  INVENTORY_CATEGORY_TREE,
} from '../data/inventoryCategories'

type InventoryCategoryComboboxProps = {
  value: CategoryFilterScope
  onChange: (next: CategoryFilterScope) => void
  /** Classes for the trigger (height, border, radius) */
  triggerClassName: string
}

function triggerLabel(scope: CategoryFilterScope): string {
  if (scope.kind === 'all') return 'All categories'
  if (scope.kind === 'group') {
    const b = INVENTORY_CATEGORY_TREE.find((x) => x.id === scope.groupId)
    return b ? b.label : 'All categories'
  }
  const leaf = getLeaf(scope.leafId)
  return leaf ? breadcrumbDisplay(leaf.pathLabels) : 'All categories'
}

/** Parent trail only (below the leaf title line) */
function parentTrail(pathLabels: readonly string[]): string {
  if (pathLabels.length <= 1) return ''
  return pathLabels.slice(0, -1).join(' › ')
}

export function InventoryCategoryCombobox({
  value,
  onChange,
  triggerClassName,
}: InventoryCategoryComboboxProps) {
  const uid = useId()
  const btnId = `${uid}-cat-trigger`
  const listId = `${uid}-cat-list`
  const rootRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const visible = filterCategoryTree(query)

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [])

  useEffect(() => {
    if (open) {
      searchRef.current?.focus()
      setQuery('')
    }
  }, [open])

  const pickAll = useCallback(() => {
    onChange({ kind: 'all' })
    setOpen(false)
  }, [onChange])

  const pickGroup = useCallback(
    (groupId: string) => {
      onChange({ kind: 'group', groupId })
      setOpen(false)
    },
    [onChange],
  )

  const pickLeaf = useCallback(
    (leafId: string) => {
      onChange({ kind: 'leaf', leafId })
      setOpen(false)
    },
    [onChange],
  )

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div ref={rootRef} className="relative min-w-0 md:min-w-[18rem]">
      <button
        type="button"
        id={btnId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className={`flex ${triggerClassName} w-full cursor-pointer items-center gap-2 ps-3 pe-2 text-start`}
      >
        <span className="min-w-0 flex-1 truncate">{triggerLabel(value)}</span>
        <ChevronDown
          className={`size-4 shrink-0 text-zinc-400 transition ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>

      {open ? (
        <div
          id={listId}
          role="listbox"
          aria-labelledby={btnId}
          className="absolute top-full z-50 mt-1 w-[min(100vw-2rem,22rem)] max-w-none rounded-xl border border-zinc-200 bg-white py-2 shadow-xl"
        >
          <div className="border-b border-zinc-100 px-2 pb-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-zinc-400 start-2"
                aria-hidden
                strokeWidth={2}
              />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search categories…"
                className="h-10 w-full rounded-lg border border-zinc-200 bg-white py-1.5 ps-9 pe-2 text-[13px] text-zinc-900 outline-none ring-0 placeholder:text-zinc-400 focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/25"
                autoComplete="off"
                dir="auto"
              />
            </div>
          </div>

          <ul className="max-h-72 overflow-y-auto px-1 py-1">
            <li role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={value.kind === 'all'}
                onMouseDown={(e) => e.preventDefault()}
                onClick={pickAll}
                className={`flex w-full items-center rounded-md px-3 py-2 text-start text-[13px] transition hover:bg-zinc-50 ${value.kind === 'all' ? 'bg-admin-accent/12 font-semibold text-admin-accent' : 'font-medium text-zinc-900'}`}
              >
                All categories
              </button>
            </li>

            {visible.map(({ branch, leaves }) => (
              <li key={branch.id} className="py-1" role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={
                    value.kind === 'group' && value.groupId === branch.id
                  }
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pickGroup(branch.id)}
                  className="flex w-full items-center rounded-md px-3 py-1.5 text-start text-[12px] font-bold text-[#111827] transition hover:bg-zinc-100/80"
                >
                  {branch.label}
                </button>
                {leaves.length > 0 ? (
                  <ul className="mt-0.5 space-y-0.5">
                    {leaves.map((leaf) => {
                      const selected =
                        value.kind === 'leaf' && value.leafId === leaf.id
                      const lastSeg =
                        leaf.pathLabels[leaf.pathLabels.length - 1] ??
                        leaf.id
                      return (
                        <li key={leaf.id} role="presentation">
                          <button
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => pickLeaf(leaf.id)}
                            className={`flex w-full items-start gap-2 rounded-md py-2 ps-2 pe-3 text-start text-[13px] transition hover:bg-zinc-50 ${selected ? 'bg-admin-accent/15 font-semibold text-admin-accent' : 'font-medium text-zinc-900'}`}
                          >
                            <span
                              className="mt-px shrink-0 font-normal text-zinc-400 tabular-nums"
                              aria-hidden
                            >
                              ↳
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block leading-snug">
                                {lastSeg}
                              </span>
                              <span className="mt-0.5 block text-[11px] font-normal leading-snug text-zinc-500">
                                {parentTrail(leaf.pathLabels)}
                              </span>
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                ) : null}
              </li>
            ))}

            {visible.length === 0 ? (
              <li className="px-3 py-4 text-center text-[12px] text-zinc-500">
                No categories match “{query.trim()}”.
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
