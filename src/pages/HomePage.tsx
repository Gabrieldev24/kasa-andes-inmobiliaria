import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import ProjectCard from '@/components/projects/ProjectCard'
import { COMPANY, FEATURED_PROJECTS, STATS } from '@/data/inmobiliariaData'
import { ROUTES } from '@/router/routes'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>KasaAndes | Constructora e inmobiliaria en Lima</title>
        <meta
          name="description"
          content="Proyectos residenciales y de inversión en Miraflores, Barranco, La Molina y más distritos de Lima. Preventa, entrega inmediata y alquiler con acompañamiento KasaAndes."
        />
      </Helmet>

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 lg:pb-24 lg:pt-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          Constructora & inmobiliaria · Lima
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-6 max-w-5xl text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl lg:text-8xl"
        >
          Espacios que <span className="text-salvia">entienden</span> tu forma
          de <span className="text-terracota">vivir</span>.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"
        >
          <p className="max-w-2xl text-base leading-relaxed text-humo sm:text-lg">
            {COMPANY.shortDescription}
          </p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              to={ROUTES.PROYECTOS}
              className="group inline-flex items-center gap-2 rounded-full bg-carbon px-6 py-3 text-sm font-semibold text-crema transition hover:bg-carbon/90"
            >
              Ver proyectos
              <span className="grid size-7 place-items-center rounded-full bg-terracota text-crema transition group-hover:translate-x-0.5">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
            <Link
              to={ROUTES.CONTACTO}
              className="inline-flex items-center rounded-full border border-carbon/15 bg-white px-6 py-3 text-sm font-semibold text-carbon transition hover:border-terracota hover:text-terracota"
            >
              Hablemos de tu próximo hogar
            </Link>
          </div>
        </motion.div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-carbon/10 pt-8 md:grid-cols-4">
          {STATS.slice(0, 4).map((stat) => (
            <div key={stat.id}>
              <dt className="text-3xl font-extrabold tracking-tight text-carbon sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-humo sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Works</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Proyectos destacados
            </h2>
          </div>
          <Link
            to={ROUTES.PROYECTOS}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-carbon underline decoration-terracota decoration-2 underline-offset-4 transition hover:text-terracota"
          >
            Ver todos los proyectos
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
