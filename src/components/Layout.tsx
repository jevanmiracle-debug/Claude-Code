import { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './Sidebar'
import { navItems } from '../lib/nav'

function useViewport() {
  const [width, setWidth] = useState(() =>
    typeof window === 'undefined' ? 1280 : window.innerWidth,
  )
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return width
}

export default function Layout() {
  const navigate = useNavigate()
  const location = useLocation()
  const width = useViewport()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const isMobile = width < 768
  const isTablet = width >= 768 && width < 1280

  const activeId =
    navItems.find((item) => location.pathname.startsWith(item.path))?.id ?? 'dashboard'

  useEffect(() => {
    setDrawerOpen(false)
  }, [location.pathname])

  const handleNavigate = (id: string) => {
    const item = navItems.find((n) => n.id === id)
    if (item) navigate(item.path)
  }

  const sidebarCollapsed = isTablet ? true : collapsed

  return (
    <div className="flex min-h-screen flex-row-reverse bg-bg">
      {/* Mobile hamburger */}
      {isMobile && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="فتح القائمة"
          className="fixed right-4 top-4 z-overlay inline-flex h-11 w-11 items-center justify-center rounded bg-nav-bg text-text-inverse shadow-nav focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary-fixed)]"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>
      )}

      {/* Desktop / tablet fixed sidebar */}
      {!isMobile && (
        <div className="sticky top-0 z-sidebar h-screen shrink-0">
          <Sidebar
            items={navItems}
            activeId={activeId}
            onNavigate={handleNavigate}
            collapsed={sidebarCollapsed}
            onToggle={() => setCollapsed((c) => !c)}
          />
        </div>
      )}

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobile && drawerOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-overlay bg-primary/40"
              onClick={() => setDrawerOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-hidden="true"
            />
            <motion.div
              className="fixed right-0 top-0 z-modal h-screen"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <Sidebar
                items={navItems}
                activeId={activeId}
                onNavigate={handleNavigate}
                collapsed={false}
                onToggle={() => setDrawerOpen(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="min-w-0 flex-1 p-container" dir="rtl">
        <Outlet />
      </main>
    </div>
  )
}
