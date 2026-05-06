import {
  BookOpen,
  Cog,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  SlidersHorizontal,
} from 'lucide-react'
import { type ReactNode } from 'react'

export type NavKey =
  | 'dashboard'
  | 'inventory'
  | 'vehicle-library'
  | 'categories'
  | 'settings'

const navItems: { key: NavKey; label: string; icon: typeof LayoutDashboard }[] =
  [
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'inventory', label: 'Inventory', icon: Package },
    { key: 'vehicle-library', label: 'Vehicle Library', icon: BookOpen },
    { key: 'categories', label: 'Categories', icon: SlidersHorizontal },
    { key: 'settings', label: 'Settings', icon: Settings },
  ]

/** Shorter labels for the mobile bottom nav so five tabs fit cleanly. */
const mobileBottomLabel: Record<NavKey, string> = {
  dashboard: 'Dashboard',
  inventory: 'Inventory',
  'vehicle-library': 'Library',
  categories: 'Categories',
  settings: 'Settings',
}

type AdminLayoutProps = {
  active: NavKey
  onNavigate: (key: NavKey) => void
  children: ReactNode
}

export function AdminLayout({ active, onNavigate, children }: AdminLayoutProps) {
  return (
    <div className="min-h-dvh bg-admin-canvas pb-[calc(5rem+env(safe-area-inset-bottom,0px))] text-zinc-900 lg:pb-0">
      {/* Mobile — top chrome: brand + logout (sidebar is desktop-only). */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-gray-100 bg-white px-4 py-3 lg:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#1B365D] text-white"
            aria-hidden
          >
            <Cog className="size-[18px]" strokeWidth={1.35} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold leading-tight text-[#111827]">
              GENUINE GERMAN
            </p>
            <p className="text-[10px] font-medium uppercase tracking-wider text-gray-600">
              Admin
            </p>
          </div>
        </div>
        <button
          type="button"
          className="flex shrink-0 flex-col items-center gap-0.5 rounded-lg px-1 py-1 text-[#6B7280] transition-colors hover:text-red-500"
          aria-label="Log out"
        >
          <LogOut className="size-6" strokeWidth={1.5} aria-hidden />
          <span className="max-w-[4.5rem] truncate text-[10px] font-medium leading-none">
            Log out
          </span>
        </button>
      </header>

      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:start-0 lg:z-40 lg:flex lg:w-[260px] lg:flex-col lg:border-r lg:border-gray-200 lg:bg-white lg:text-zinc-900">
        <div className="flex items-start gap-3 border-b border-gray-100 px-4 pb-6 pt-4">
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#1B365D] text-white"
            aria-hidden
          >
            <Cog className="size-[22px]" strokeWidth={1.35} />
          </span>
          <div className="min-w-0 flex flex-col gap-1 pt-1">
            <p className="text-base font-bold leading-tight tracking-tight text-[#111827] lg:text-lg">
              GENUINE GERMAN
            </p>
            <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
              Admin Console
            </p>
          </div>
        </div>
        <nav
          className="flex flex-1 flex-col space-y-1.5 overflow-y-auto px-4 pb-3 pt-4"
          aria-label="Primary"
        >
          {navItems.map(({ key, label, icon: Icon }) => {
            const isActive = active === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => onNavigate(key)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-full px-3 py-2.5 text-start text-[13px] font-medium transition ${
                  isActive
                    ? 'bg-[#1B365D] text-white'
                    : 'bg-transparent text-[#6B7280] hover:bg-gray-100/80 hover:text-[#111827]'
                } `}
              >
                <Icon
                  className="size-5 shrink-0"
                  strokeWidth={1.35}
                  aria-hidden
                />
                <span className="min-w-0 truncate">{label}</span>
              </button>
            )
          })}
        </nav>
        <footer className="shrink-0 border-t border-gray-100 px-4 pb-5 pt-4">
          <div className="flex flex-col gap-1" aria-label="Utility">
            <button
              type="button"
              className="-mx-1 flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-2 text-start text-[13px] font-medium text-[#6B7280] transition-colors hover:bg-transparent hover:text-red-500"
              aria-label="Log out"
            >
              <LogOut className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
              Log out
            </button>
          </div>
        </footer>
      </aside>

      <div className="flex min-h-dvh min-w-0 flex-col lg:ms-[260px]">
        <main className="min-w-0 flex-1 p-8 lg:p-10">{children}</main>
      </div>

      {/* Mobile — bottom tab bar (glass, premium tab affordances) */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 flex border-t border-gray-100 bg-white/80 pb-[env(safe-area-inset-bottom,0px)] pt-2 backdrop-blur-md supports-[backdrop-filter]:bg-white/70 lg:hidden"
        aria-label="Main sections"
      >
        {navItems.map(({ key, icon: Icon }) => {
          const isActive = active === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => onNavigate(key)}
              className="flex min-w-0 flex-1 cursor-pointer flex-col items-center px-1 pb-1.5 pt-1 outline-none transition-transform active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1B365D]/25 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              aria-current={isActive ? 'page' : undefined}
            >
              <span
                className={`relative flex size-10 items-center justify-center rounded-full transition-[background-color,box-shadow] duration-200 ${
                  isActive
                    ? 'bg-[#1B365D]/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]'
                    : 'bg-transparent'
                }`}
                aria-hidden
              >
                <Icon
                  className={`size-[22px] shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-[#1B365D]' : 'text-[#6B7280]'
                  }`}
                  strokeWidth={1.25}
                />
              </span>
              <span
                className="flex h-2 w-full items-center justify-center pt-px"
                aria-hidden
              >
                <span
                  className={`size-1 rounded-full transition-colors duration-200 ${
                    isActive ? 'bg-[#1B365D]' : 'opacity-0'
                  }`}
                />
              </span>
              <span
                className={`w-full text-center text-[10px] font-medium leading-none tracking-wide ${
                  isActive ? 'text-[#1B365D]' : 'text-[#6B7280]'
                }`}
              >
                {mobileBottomLabel[key]}
              </span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
