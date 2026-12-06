import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '@/components/common/SectionHeading'
import { HOME_CATEGORIES } from '@/data/inmobiliariaData'
import { ROUTES } from '@/router/routes'

const SPANS = [
  'sm:col-span-2 sm:row-span-2',
  'sm:col-span-2',
  '',
  '',
  'sm:col-span-2',
  'sm:col-span-2',
]

export default function CategoriesSection() {
  return (
    <section
      id="categorias"
      className="scroll-mt-24 border-y border-carbon/10 bg-white/60"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Categories"
          title="Explora por categoría"
          description="Encuentra el proyecto que se ajusta a tu etapa de vida: preventa, entrega inmediata, inversión o alquiler."
          linkLabel="Ver todos los proyectos"
          linkTo={ROUTES.PROYECTOS}
        />

        <div className="mt-10 grid auto-rows-[170px] grid-cols-2 gap-4 md:auto-rows-[200px] md:grid-cols-4">
          {HOME_CATEGORIES.map((category, index) => (
            <Link
              key={category.id}
              to={`${ROUTES.PROYECTOS}${category.query ?? ''}`}
              className={`group relative min-h-[170px] overflow-hidden rounded-3xl ${SPANS[index] ?? ''}`}
            >
              <img
                src={category.image.src}
                alt={category.image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-carbon/90 via-carbon/30 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-crema/70">
                  {category.count} proyectos
                </p>
                <h3 className="mt-1 text-xl font-bold text-crema sm:text-2xl">
                  {category.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-crema/70">
                  {category.description}
                </p>
              </div>

              <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-crema/15 text-crema backdrop-blur transition group-hover:bg-terracota">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
