import { Helmet } from 'react-helmet-async'
import Icon from '@/components/common/Icon'
import PageHeader from '@/components/common/PageHeader'
import { COMPANY, STATS, TEAM_MEMBERS } from '@/data/inmobiliariaData'
import type { Accent } from '@/types'

const ACCENT_TEXT: Record<Accent, string> = {
  salvia: 'text-salvia',
  terracota: 'text-terracota',
  pizarra: 'text-pizarra',
  mostaza: 'text-mostaza',
}

export default function NosotrosPage() {
  return (
    <>
      <Helmet>
        <title>Nosotros | KasaAndes</title>
        <meta
          name="description"
          content="Conoce a KasaAndes: una constructora e inmobiliaria limeña que diseña, construye y acompaña la compra de viviendas desde 2008."
        />
      </Helmet>

      <PageHeader
        eyebrow="About"
        title={
          <>
            Una constructora que también es{' '}
            <span className="text-salvia">vecina</span>.
          </>
        }
        description="Desde 2008 diseñamos, construimos y vendemos nuestros propios proyectos. Esa cercanía nos permite cuidar cada detalle, desde el terreno hasta la última observación de postventa."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <p className="text-base leading-relaxed text-carbon sm:text-lg">
              {COMPANY.description}
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-carbon/5">
                <p className="eyebrow">Misión</p>
                <p className="mt-3 text-sm leading-relaxed text-humo">
                  {COMPANY.mission}
                </p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-carbon/5">
                <p className="eyebrow">Visión</p>
                <p className="mt-3 text-sm leading-relaxed text-humo">
                  {COMPANY.vision}
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
              alt="Interior luminoso de un proyecto KasaAndes en Lima"
              className="h-72 w-full object-cover lg:h-96"
            />
            <div className="bg-white p-6">
              <p className="eyebrow">Desde {COMPANY.foundedYear}</p>
              <p className="mt-2 font-display text-2xl leading-tight">
                «Una vivienda se mide en la calidad de los días que ocurren
                dentro.»
              </p>
              <p className="mt-3 text-sm text-humo">Mariana Quispe, CEO</p>
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-carbon/10 pt-8 md:grid-cols-4">
          {STATS.slice(0, 4).map((stat) => (
            <div key={stat.id}>
              <dt className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-humo sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-carbon/10 bg-white/60">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <p className="eyebrow">Principles</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Lo que no negociamos.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {COMPANY.values.map((value) => (
              <article
                key={value.title}
                className="rounded-3xl border border-carbon/5 bg-crema p-6"
              >
                <Icon
                  name={value.icon}
                  className={`size-6 ${ACCENT_TEXT[value.accent]}`}
                />
                <h3 className="mt-4 text-lg font-bold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-humo">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Team</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Las personas detrás de cada entrega.
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.id}>
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-arena">
                <img
                  src={member.image.src}
                  alt={member.image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-5 text-lg font-bold">{member.name}</h3>
              <p className="text-sm text-terracota">{member.role}</p>
              <p className="mt-2 text-xs leading-relaxed text-humo">
                {member.specialty}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
