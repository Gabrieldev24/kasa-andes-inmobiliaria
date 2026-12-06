import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import PropertySearch from '@/components/home/PropertySearch'
import { COMPANY } from '@/data/inmobiliariaData'
import { ROUTES } from '@/router/routes'

export default function HeroSection() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-carbon">
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
        alt="Residencia contemporánea con jardín en Lima"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-carbon/95 via-carbon/75 to-carbon/30" />

      <div className="relative mx-auto flex min-h-[78svh] max-w-7xl flex-col justify-center px-5 py-20 sm:px-8 lg:min-h-[720px] lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-crema/70">
            Constructora & inmobiliaria · Lima
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-tight text-crema md:text-7xl lg:text-8xl">
            Encuentra tu <span className="text-salvia">hogar ideal</span> en
            Lima.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-crema/80 sm:text-lg">
            {COMPANY.shortDescription}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={ROUTES.PROYECTOS}
              className="group inline-flex items-center gap-2 rounded-full bg-crema px-6 py-3 text-sm font-semibold text-carbon transition hover:bg-white"
            >
              Ver proyectos
              <span className="grid size-7 place-items-center rounded-full bg-terracota text-crema transition group-hover:translate-x-0.5">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
            <Link
              to={ROUTES.CONTACTO}
              className="inline-flex items-center rounded-full border border-crema/30 px-6 py-3 text-sm font-semibold text-crema transition hover:border-crema hover:bg-crema/10"
            >
              Agenda una visita
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-10 lg:mt-16"
        >
          <PropertySearch />
        </motion.div>
      </div>
    </section>
  )
}
