import { motion } from 'motion/react'
import SectionHeading from '@/components/common/SectionHeading'
import ProjectCard from '@/components/projects/ProjectCard'
import { FEATURED_PROJECTS } from '@/data/inmobiliariaData'
import { ROUTES } from '@/router/routes'

export default function FeaturedSection() {
  return (
    <section
      id="destacados"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24"
    >
      <SectionHeading
        eyebrow="Works"
        title="Proyectos destacados"
        description="Una selección de nuestros proyectos activos, con precios referenciales, metrajes y fecha de entrega."
        linkLabel="Ver todos"
        linkTo={ROUTES.PROYECTOS}
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FEATURED_PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
