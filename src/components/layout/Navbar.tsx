import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { COMPANY } from '@/data/inmobiliariaData'
import { NAV_LINKS, ROUTES } from '@/router/routes'

const pillButton =
  'group inline-flex items-center gap-2 rounded-full bg-carbon px-5 py-2.5 text-sm font-semibold text-crema transition hover:bg-carbon/90'

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  useEffect(() => {
    if (!openMenu) return

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [openMenu])
  return (
    <header className="sticky top-0 z-50 border-b border-carbon/10 bg-crema/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to={ROUTES.HOME}
          className="flex shrink-0 items-center gap-3"
          aria-label="KasaAndes, ir al inicio"
        >
          <span className="grid size-10 place-items-center rounded-full bg-carbon text-[11px] font-extrabold tracking-[0.08em] text-crema">
            KA
          </span>
          <span className="font-display text-2xl leading-none">
            Kasa<span className="text-terracota">Andes</span>
          </span>
        </Link>

        <nav
          ref={menuRef}
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isSectionActive = link.href === ROUTES.HOME ? pathname === ROUTES.HOME : pathname.startsWith(link.href)

            return (
              <div key={link.label} className="relative">
                {link.children ? (
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenu(openMenu === link.label ? null : link.label)
                    }
                    aria-expanded={openMenu === link.label}
                    aria-haspopup="true"
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-white ${
                      isSectionActive ? 'text-terracota' : 'text-carbon'
                    }`}
                  >
                    {link.label}
                  </button>
                ) : (
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-white ${
                        isActive ? 'text-terracota' : 'text-carbon'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                )}

                {link.children && openMenu === link.label && (
                  <div className="absolute left-1/2 top-full mt-3 w-80 -translate-x-1/2 rounded-3xl border border-carbon/10 bg-white p-3 shadow-xl shadow-carbon/10">
                    {link.children.map((child) => (
                      <NavLink
                        key={`${child.label}-${child.href}`}
                        to={child.href}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-2xl px-4 py-3 transition hover:bg-crema"
                      >
                        <span className="block text-sm font-semibold text-carbon">
                          {child.label}
                        </span>
                        {child.description && (
                          <span className="mt-1 block text-xs leading-relaxed text-humo">
                            {child.description}
                          </span>
                        )}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+5116405280"
            className="inline-flex items-center gap-2 text-sm font-semibold text-humo transition hover:text-carbon"
          >
            <Phone className="size-4 text-salvia" aria-hidden="true" />
            {COMPANY.phone}
          </a>
          <Link to={ROUTES.CONTACTO} className={pillButton}>
            Agenda una visita
            <span className="grid size-6 place-items-center rounded-full bg-terracota text-crema transition group-hover:translate-x-0.5">
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileOpen((open) => !open)}
          aria-expanded={isMobileOpen}
          aria-label={isMobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="grid size-11 place-items-center rounded-full border border-carbon/15 bg-white text-carbon lg:hidden"
        >
          {isMobileOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {isMobileOpen && (
        <div className="border-t border-carbon/10 bg-crema px-5 pb-6 pt-4 lg:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <div key={link.label}>
                <NavLink
                  to={link.href}
                  end={link.href === ROUTES.HOME}
                  onClick={() => setIsMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3 text-base font-semibold ${
                      isActive ? 'bg-white text-terracota' : 'text-carbon'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </div>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3">
            <a
              href="tel:+5116405280"
              className="inline-flex items-center gap-2 px-4 text-sm font-semibold text-humo"
            >
              <Phone className="size-4 text-salvia" aria-hidden="true" />
              {COMPANY.phone}
            </a>
            <Link
              to={ROUTES.CONTACTO}
              onClick={() => setIsMobileOpen(false)}
              className={`${pillButton} justify-center`}
            >
              Agenda una visita
              <ArrowUpRight className="size-4 text-terracota" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
