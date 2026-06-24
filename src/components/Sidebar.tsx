import type { NavItem } from '../lib/nav'

interface SidebarProps {
  items: NavItem[]
  activeId: string
  onNavigate: (id: string) => void
  collapsed?: boolean
  onToggle: () => void
}

export default function Sidebar({
  items,
  activeId,
  onNavigate,
  collapsed = false,
  onToggle,
}: SidebarProps) {
  return (
    <aside
      className="flex h-full flex-col bg-nav-bg text-nav-text shadow-nav transition-[width] duration-normal ease-out"
      style={{ width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)' }}
    >
      <div className="flex items-center gap-2 px-3 py-4">
        <button
          type="button"
          onClick={onToggle}
          aria-label="فتح القائمة"
          className="inline-flex h-10 w-10 items-center justify-center rounded text-text-inverse hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary-fixed)]"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>
        {!collapsed && (
          <span className="font-headline text-headline-sm font-bold text-text-inverse">
            Garden Design
          </span>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pb-4" aria-label="القائمة الرئيسية">
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const active = item.id === activeId
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  aria-label={collapsed ? item.label : undefined}
                  title={collapsed ? item.label : undefined}
                  className={`flex w-full items-center gap-3 rounded px-3 py-2.5 text-label-md font-semibold transition-colors duration-fast
                    ${collapsed ? 'justify-center' : ''}
                    ${active ? 'bg-nav-active-bg text-nav-active-text' : 'text-nav-text hover:bg-white/[0.08]'}
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary-fixed)]`}
                >
                  {item.icon}
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
