import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PROJECT_STATUS_LABELS } from '@/data/inmobiliariaData'
import { ROUTES } from '@/router/routes'
import type { Project, ProjectStatus } from '@/types'
import { formatArea, formatBedrooms, formatPrice } from '@/utils/format'

const STATUS_STYLES: Record<ProjectStatus, string> = {
  preventa: 'bg-terracota text-white',
  'en-construccion': 'bg-pizarra text-white',
  'entrega-inmediata': 'bg-salvia text-white',
  'ultimas-unidades': 'bg-mostaza text-carbon',
  agotado: 'bg-carbon/70 text-white',
}

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-carbon/5 bg-white shadow-sm shadow-carbon/5 transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-carbon/10">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.image.src}
          alt={project.image.alt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${STATUS_STYLES[project.status]}`}
        >
          {PROJECT_STATUS_LABELS[project.status]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-humo">
          <MapPin className="size-3.5 text-terracota" aria-hidden="true" />
          {project.location.district}
        </p>
        <h3 className="mt-3 text-2xl font-bold tracking-tight">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-humo">
          {project.tagline}
        </p>

        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-carbon/10 pt-4 text-xs text-humo">
          <div>
            <dt className="font-semibold uppercase tracking-wider">Dorms.</dt>
            <dd className="mt-1 text-carbon">{formatBedrooms(project.bedrooms)}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider">Área</dt>
            <dd className="mt-1 text-carbon">{formatArea(project.area)}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider">Entrega</dt>
            <dd className="mt-1 text-carbon">{project.delivery}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-end justify-between gap-3 pt-1">
          <p className="text-sm text-humo">
            Desde{' '}
            <span className="block text-lg font-bold text-carbon">
              {formatPrice(project.price.from, project.price.currency)}
            </span>
          </p>
          <Link
            to={`${ROUTES.CONTACTO}?proyecto=${project.slug}`}
            className="group/link inline-flex items-center gap-1.5 rounded-full border border-carbon/15 px-4 py-2 text-xs font-semibold text-carbon transition hover:border-terracota hover:text-terracota"
          >
            Solicitar ficha
            <ArrowUpRight
              className="size-3.5 transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  )
}
