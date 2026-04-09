import { useEffect, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { profile, sectionIds } from '../../data/profile'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import ThemeToggle from '../ui/ThemeToggle'

const navItems = sectionIds.map((sectionId) => ({
  id: sectionId,
  label: sectionId === 'hero' ? 'Home' : sectionId,
}))

export default function Navbar() {
  const activeSection = useScrollSpy(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false)
    window.addEventListener('resize', closeMenu)
    return () => window.removeEventListener('resize', closeMenu)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-surface/75 backdrop-blur-xl">
      <div className="container flex items-center justify-between gap-4 py-4">
        <a href="#hero" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-text text-sm font-bold text-white shadow-float">
            AR
          </span>
          <div>
            <p className="text-sm font-semibold text-text">{profile.name}</p>
            <p className="text-xs text-muted">Reusable portfolio template</p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-line/70 bg-panel/85 p-1.5 shadow-sm lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${
                activeSection === item.id ? 'nav-link-active' : ''
              }`.trim()}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel/80 text-text lg:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <Motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="container overflow-hidden pb-4 lg:hidden"
          >
            <div className="panel grid gap-2 p-3">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`nav-link text-left ${
                    activeSection === item.id ? 'nav-link-active' : ''
                  }`.trim()}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </Motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}