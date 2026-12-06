import { Helmet } from 'react-helmet-async'
import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '@/components/common/PageHeader'
import ProjectCard from '@/components/projects/ProjectCard'
import {
  MODALITY_LABELS,
  PROJECTS,
  PROJECT_STATUS_LABELS,
} from '@/data/inmobiliariaData'
import { ROUTES } from '@/router/routes'
import type { ModalityId, ProjectStatus } from '@/types'

type StatusFilter = ProjectStatus | 'todos'

const STATUS_FILTERS: Array<{ value: StatusFilter; label: string }> = [
  { value: 'todos', label: 'Todos' },
  { value: 'preventa', label: PROJECT_STATUS_LABELS.preventa },
  {
    value: 'entrega-inmediata',
    label: PROJECT_STATUS_LABELS['entrega-inmediata'],
  },
  {
    value: 'en-construccion',
    label: PROJECT_STATUS_LABELS['en-construccion'],
  },
  {
    value: 'ultimas-unidades',
    label: PROJECT_STATUS_LABELS['ultimas-unidades'],
  },
]

const STATUS_VALUES: ProjectStatus[] = [
  'preventa',
  'en-construccion',
  'entrega-inmediata',
  'ultimas-unidades',
  'agotado',
]

const MODALITY_VALUES: ModalityId[] = [
  'preventa',
  'entrega-inmediata',
  'alquiler',
  'inversion',
]

function isStatus(value: string | null): value is ProjectStatus {
  return value !== null && STATUS_VALUES.includes(value as ProjectStatus)
}

function isModality(value: string | null): value is ModalityId {
  return value !== null && MODALITY_VALUES.includes(value as ModalityId)
}

export default function ProyectosPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const statusParam = searchParams.get('estado')
  const modalityParam = searchParams.get('modalidad')
  const activeStatus: StatusFilter = isStatus(statusParam)
    ? statusParam
    : 'todos'
  const activeModality = isModality(modalityParam) ? modalityParam : null

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesStatus =
      activeStatus === 'todos' || project.status === activeStatus
    const matchesModality =
      activeModality === null || project.modalities.includes(activeModality)

    return matchesStatus && matchesModality
  })

  const updateStatus = (value: StatusFilter) => {
    const nextParams = new URLSearchParams(searchParams)

    if (value === 'todos') {
      nextParams.delete('estado')
    } else {
      nextParams.set('estado', value)
    }

    setSearchParams(nextParams, { replace: true })
  }

  const clearModality = () => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('modalidad')
    setSearchParams(nextParams, { replace: true })
  }

  return (
    <>
      <Helmet>
        <title>Proyectos | KasaAndes</title>
        <meta
          name="description"
          content="Explora los proyectos residenciales y de inversión de KasaAndes en Miraflores, Barranco, La Molina, San Isidro, Surco, Magdalena, Chorrillos y San Borja."
        />
      </Helmet>

      <PageHeader
        eyebrow="Works"
        title={
          <>
            Ocho formas de habitar <span className="text-salvia">Lima</span>.
          </>
        }
        description="Departamentos en preventa, entrega inmediata y opciones de inversión en distritos consolidados. Filtra por etapa y encuentra el proyecto que se ajusta a tu momento."
      />

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => updateStatus(filter.value)}
              aria-pressed={activeStatus === filter.value}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                activeStatus === filter.value
                  ? 'border-carbon bg-carbon text-crema'
                  : 'border-carbon/15 bg-white text-carbon hover:border-terracota hover:text-terracota'
              }`}
            >
              {filter.label}
            </button>
          ))}
          {activeModality && (
            <button
              type="button"
              onClick={clearModality}
              className="rounded-full border border-terracota bg-terracota/10 px-4 py-2 text-sm font-semibold text-terracota"
            >
              {MODALITY_LABELS[activeModality]} · quitar filtro
            </button>
          )}
        </div>

        <p className="mt-6 text-sm text-humo">
          {filteredProjects.length}{' '}
          {filteredProjects.length === 1 ? 'proyecto disponible' : 'proyectos disponibles'}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-8 rounded-3xl border border-dashed border-carbon/20 bg-white px-6 py-16 text-center">
            <p className="text-lg font-semibold">
              No hay proyectos con ese filtro por ahora.
            </p>
            <p className="mt-2 text-sm text-humo">
              Escríbenos y te avisamos cuando abramos una nueva etapa.
            </p>
            <Link
              to={ROUTES.CONTACTO}
              className="mt-6 inline-flex rounded-full bg-carbon px-5 py-2.5 text-sm font-semibold text-crema"
            >
              Hablar con un asesor
            </Link>
          </div>
        )}
      </section>
    </>
  )
}
