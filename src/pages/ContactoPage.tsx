import { ArrowUpRight, MapPin, Plus } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import ContactForm from '@/components/contact/ContactForm'
import Icon from '@/components/common/Icon'
import PageHeader from '@/components/common/PageHeader'
import {
  COMPANY,
  CONTACT_CHANNELS,
  FAQS,
  OFFICES,
} from '@/data/inmobiliariaData'
import type { Accent } from '@/types'

const ACCENT_STYLES: Record<Accent, { soft: string; text: string }> = {
  salvia: { soft: 'bg-salvia/10', text: 'text-salvia' },
  terracota: { soft: 'bg-terracota/10', text: 'text-terracota' },
  pizarra: { soft: 'bg-pizarra/10', text: 'text-pizarra' },
  mostaza: { soft: 'bg-mostaza/15', text: 'text-mostaza' },
}

export default function ContactoPage() {
  return (
    <>
      <Helmet>
        <title>Contacto | KasaAndes</title>
        <meta
          name="description"
          content="Agenda una visita, solicita la ficha de un proyecto o conversa con un asesor de KasaAndes. Oficinas en Santiago de Surco y sala de ventas en Miraflores."
        />
      </Helmet>

      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Cuéntanos qué tienes en <span className="text-terracota">mente</span>.
          </>
        }
        description="Ya sea tu primera vivienda, una inversión o un cambio de barrio, empecemos por una conversación sin compromiso. Respondemos en horario de oficina y coordinamos visitas también los sábados."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {CONTACT_CHANNELS.map((channel) => {
                const accent = ACCENT_STYLES[channel.accent]

                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    className="group rounded-3xl border border-carbon/5 bg-white p-5 shadow-sm shadow-carbon/5 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-carbon/10"
                  >
                    <span
                      className={`grid size-10 place-items-center rounded-2xl ${accent.soft} ${accent.text}`}
                    >
                      <Icon name={channel.icon} className="size-5" />
                    </span>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-humo">
                      {channel.label}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-sm font-bold text-carbon">
                      {channel.value}
                      <ArrowUpRight
                        className="size-3.5 text-humo transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracota"
                        aria-hidden="true"
                      />
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-humo">
                      {channel.description}
                    </p>
                  </a>
                )
              })}
            </div>

            <div className="mt-8">
              <p className="eyebrow">Oficinas</p>
              <div className="mt-4 space-y-4">
                {OFFICES.map((office) => (
                  <div
                    key={office.id}
                    className="rounded-3xl border border-carbon/5 bg-white p-5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracota">
                      {office.name}
                    </p>
                    <p className="mt-2 flex items-start gap-2 text-sm font-semibold">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-salvia"
                        aria-hidden="true"
                      />
                      {office.address}, {office.district}
                    </p>
                    <p className="mt-2 pl-6 text-xs leading-relaxed text-humo">
                      {office.hours}
                    </p>
                    <a
                      href={office.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 ml-6 inline-flex items-center gap-1 text-xs font-semibold text-carbon underline decoration-terracota decoration-2 underline-offset-4"
                    >
                      Ver en mapa
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 rounded-2xl bg-white/70 p-4 text-xs leading-relaxed text-humo">
              {COMPANY.schedule}
            </p>
          </div>

          <div
            id="formulario"
            className="scroll-mt-28 rounded-3xl border border-carbon/5 bg-white p-6 shadow-sm shadow-carbon/5 sm:p-8"
          >
            <p className="eyebrow">Write us</p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Agenda una visita o escríbenos
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-humo">
              Completa el formulario y te contactamos con la información del
              proyecto que te interesa.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-carbon/10 bg-white/60">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-20">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Preguntas frecuentes
          </h2>
          <div className="mt-8 divide-y divide-carbon/10 border-y border-carbon/10">
            {FAQS.map((faq) => (
              <details key={faq.id} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold">
                  {faq.question}
                  <Plus
                    className="mt-0.5 size-5 shrink-0 text-terracota transition group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-humo">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
