import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'
import SocialIcon from '@/components/common/SocialIcon'
import { COMPANY } from '@/data/inmobiliariaData'
import { NAV_LINKS, ROUTES } from '@/router/routes'

export default function LayoutPrincipal() {
  return (
    <div className="flex min-h-svh flex-col bg-crema text-carbon">
      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-carbon/10 bg-white/70">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:py-16">
          <div>
            <Link
              to={ROUTES.HOME}
              className="inline-flex items-center gap-3"
              aria-label="KasaAndes, ir al inicio"
            >
              <span className="grid size-10 place-items-center rounded-full bg-carbon text-[11px] font-extrabold tracking-[0.08em] text-crema">
                KA
              </span>
              <span className="font-display text-2xl leading-none">
                Kasa<span className="text-terracota">Andes</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-humo">
              {COMPANY.tagline} Diseñamos, construimos y acompañamos la compra de
              viviendas en Lima desde {COMPANY.foundedYear}.
            </p>
            <div className="mt-6 flex gap-2">
              {COMPANY.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid size-10 place-items-center rounded-full border border-carbon/10 bg-crema text-carbon transition hover:border-terracota hover:text-terracota"
                >
                  <SocialIcon name={social.icon} className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Enlaces del sitio">
            <p className="eyebrow">Explora</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm font-semibold text-carbon transition hover:text-terracota"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Visítanos</p>
            <ul className="mt-5 space-y-4 text-sm text-humo">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-salvia"
                  aria-hidden="true"
                />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-salvia"
                  aria-hidden="true"
                />
                <a
                  href="tel:+5116405280"
                  className="transition hover:text-carbon"
                >
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-salvia"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="transition hover:text-carbon"
                >
                  {COMPANY.email}
                </a>
              </li>
            </ul>
            <Link
              to={ROUTES.CONTACTO}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-carbon/15 bg-crema px-5 py-2.5 text-sm font-semibold text-carbon transition hover:border-terracota hover:text-terracota"
            >
              Hablemos de tu proyecto
              <ArrowUpRight
                className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="border-t border-carbon/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-humo sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>
              © {new Date().getFullYear()} {COMPANY.legalName}. Todos los derechos
              reservados.
            </p>
            <p>RUC {COMPANY.ruc} · Hecho con cuidado en Lima, Perú.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
