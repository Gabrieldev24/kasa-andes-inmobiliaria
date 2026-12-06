import { ArrowUpRight, Check } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import PageHeader from '@/components/common/PageHeader'
import { MODALITIES } from '@/data/inmobiliariaData'
import { ROUTES } from '@/router/routes'
import type { Accent } from '@/types'

const ACCENT_STYLES: Record<
  Accent,
  { soft: string; text: string; dot: string }
> = {
  salvia: { soft: 'bg-salvia/10', text: 'text-salvia', dot: 'bg-salvia' },
  terracota: {
    soft: 'bg-terracota/10',
    text: 'text-terracota',
    dot: 'bg-terracota',
  },
  pizarra: { soft: 'bg-pizarra/10', text: 'text-pizarra', dot: 'bg-pizarra' },
  mostaza: { soft: 'bg-mostaza/15', text: 'text-mostaza', dot: 'bg-mostaza' },
}

const STEPS = [
  {
    number: '01',
    title: 'Conversamos',
    description:
      'Entendemos tu presupuesto, tiempos y forma de vida. Sin presión y con números claros.',
  },
  {
    number: '02',
    title: 'Elegimos juntos',
    description:
      'Visitamos el proyecto, revisamos planos, acabados y comparamos opciones de financiamiento.',
  },
  {
    number: '03',
    title: 'Firmamos y te acompañamos',
    description:
      'Desde la separación hasta la entrega de llaves y la postventa, con un asesor asignado.',
  },
]

export default function ModalidadesPage() {
  return (
    <>
      <Helmet>
        <title>Modalidades | KasaAndes</title>
        <meta
          name="description"
          content="Compra en preventa, entrega inmediata, alquiler o inversión inmobiliaria en Lima. Conoce las modalidades de KasaAndes y elige la que mejor se adapta a ti."
        />
      </Helmet>

      <PageHeader
        eyebrow="Modalities"
        title={
          <>
            Tu momento define la <span className="text-terracota">modalidad</span>.
          </>
        }
        description="No todos compran igual. Por eso organizamos nuestra oferta en cuatro formas de acceder a una vivienda, cada una con su propio ritmo, financiamiento y acompañamiento."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {MODALITIES.map((modality) => {
            const accent = ACCENT_STYLES[modality.accent]

            return (
              <article
                key={modality.id}
                className="flex h-full flex-col rounded-3xl border border-carbon/5 bg-white p-7 shadow-sm shadow-carbon/5 transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-carbon/10 sm:p-9"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`grid size-12 place-items-center rounded-2xl ${accent.soft} ${accent.text}`}
                  >
                    <Icon name={modality.icon} className="size-6" />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] ${accent.soft} ${accent.text}`}
                  >
                    {modality.eyebrow}
                  </span>
                </div>

                <h2 className="mt-6 text-2xl font-extrabold tracking-tight">
                  {modality.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-humo">
                  {modality.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {modality.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3 text-sm text-carbon">
                      <span
                        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${accent.soft} ${accent.text}`}
                      >
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <p className="text-xs leading-relaxed text-humo">
                    <span className="font-semibold text-carbon">Ideal para: </span>
                    {modality.idealFor}
                  </p>
                  <Link
                    to={`${ROUTES.CONTACTO}?interes=${modality.id}`}
                    className="group mt-4 inline-flex items-center gap-2 rounded-full border border-carbon/15 px-5 py-2.5 text-sm font-semibold text-carbon transition hover:border-terracota hover:text-terracota"
                  >
                    {modality.ctaLabel}
                    <ArrowUpRight
                      className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="border-y border-carbon/10 bg-white/60">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <p className="eyebrow">Process</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tres pasos, cero letra chiquita.
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.number} className="border-t border-carbon/15 pt-5">
                <span className="font-display text-3xl text-terracota">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-humo">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
