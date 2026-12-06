import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import { COMPANY, REASONS, STATS } from '@/data/inmobiliariaData'
import { ROUTES } from '@/router/routes'

export default function AboutSection() {
  return (
    <section
      id="nosotros"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] lg:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"
            alt="Equipo de obra revisando avances de un proyecto KasaAndes"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/95 p-5 shadow-lg shadow-carbon/10 backdrop-blur">
            <p className="text-3xl font-extrabold tracking-tight">
              {STATS[0].value}{' '}
              <span className="text-sm font-semibold text-humo">años</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-humo">
              {STATS[1].value} proyectos entregados · {STATS[2].value} familias
              viven en un KasaAndes
            </p>
          </div>
        </div>

        <div className="rounded-[2rem] bg-carbon p-7 text-crema sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-crema/60">
            Since {COMPANY.foundedYear}
          </p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Generando espacios hace más de 18 años.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-crema/70">
            {COMPANY.shortDescription}
          </p>

          <ul className="mt-7 grid gap-5 sm:grid-cols-2">
            {REASONS.slice(0, 4).map((reason) => (
              <li key={reason.id} className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-crema/10 text-salvia">
                  <Icon name={reason.icon} className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">{reason.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-crema/60">
                    {reason.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            to={ROUTES.NOSOTROS}
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-crema/20 px-5 py-2.5 text-sm font-semibold text-crema transition hover:border-terracota hover:text-terracota"
          >
            Conoce nuestra historia
            <ArrowUpRight
              className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
