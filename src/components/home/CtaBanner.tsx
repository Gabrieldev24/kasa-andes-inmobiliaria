import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { COMPANY } from '@/data/inmobiliariaData'
import { ROUTES } from '@/router/routes'

const whatsappHref = `https://wa.me/${COMPANY.whatsapp.replace(/\D/g, '')}`

export default function CtaBanner() {
  return (
    <section
      id="contacto"
      className="relative isolate scroll-mt-24 overflow-hidden bg-carbon"
    >
      <img
        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
        alt="Fachada de edificio contemporáneo en Lima"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-carbon/95 via-carbon/80 to-carbon/40" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-center lg:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-crema/60">
            Contact
          </p>
          <h2 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-crema sm:text-5xl">
            ¿Necesitas una propiedad?{' '}
            <span className="text-salvia">Hablemos.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-crema/70 sm:text-base">
            Cuéntanos qué buscas y un asesor te acompaña con opciones,
            financiamiento y visitas sin compromiso.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link
            to={ROUTES.CONTACTO}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-crema px-6 py-3 text-sm font-semibold text-carbon transition hover:bg-white"
          >
            Contáctanos
            <span className="grid size-7 place-items-center rounded-full bg-terracota text-crema transition group-hover:translate-x-0.5">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-crema/30 px-6 py-3 text-sm font-semibold text-crema transition hover:border-crema hover:bg-crema/10"
          >
            <MessageCircle className="size-4 text-salvia" aria-hidden="true" />
            WhatsApp directo
          </a>
        </div>
      </div>
    </section>
  )
}
