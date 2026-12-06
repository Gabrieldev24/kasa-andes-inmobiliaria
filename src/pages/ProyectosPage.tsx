import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '@/components/common/PageHeader'
import ProjectCard from '@/components/projects/ProjectCard'
import ProjectEmptyState from '@/components/projects/ProjectEmptyState'
import StatusFilterBar from '@/components/projects/StatusFilterBar'
import type { StatusFilter } from '@/components/projects/StatusFilterBar'
import {
  MODALITY_LABELS,
  PROJECTS,
  PROJECT_CATEGORY_LABELS,
  PROJECT_DISTRICTS,
  SEARCH_BUDGETS,
} from '@/data/inmobiliariaData'
import type { ModalityId, ProjectCategory, ProjectStatus } from '@/types'

const PEN_PER_USD = 3.75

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

const CATEGORY_VALUES: ProjectCategory[] = ['residencial', 'comercial', 'mixto']

function isStatus(value: string | null): value is ProjectStatus {
  return value !== null && STATUS_VALUES.includes(value as ProjectStatus)
}

function isModality(value: string | null): value is ModalityId {
  return value !== null && MODALITY_VALUES.includes(value as ModalityId)
}

function isCategory(value: string | null): value is ProjectCategory {
  return value !== null && CATEGORY_VALUES.includes(value as ProjectCategory)
}

export default function ProyectosPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const statusParam = searchParams.get('estado')
  const modalityParam = searchParams.get('modalidad')
  const districtParam = searchParams.get('distrito')
  const categoryParam = searchParams.get('categoria')

  const activeStatus: StatusFilter = isStatus(statusParam)
    ? statusParam
    : 'todos'
  const activeModality = isModality(modalityParam) ? modalityParam : null
  const activeDistrict =
    districtParam !== null && PROJECT_DISTRICTS.includes(districtParam)
      ? districtParam
      : null
  const activeCategory = isCategory(categoryParam) ? categoryParam : null
  const activeBudget =
    SEARCH_BUDGETS.find((budget) => budget.id === searchParams.get('presupuesto')) ??
    null

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesStatus =
      activeStatus === 'todos' || project.status === activeStatus
    const matchesModality =
      activeModality === null || project.modalities.includes(activeModality)
    const matchesDistrict =
      activeDistrict === null || project.location.district === activeDistrict
    const matchesCategory =
      activeCategory === null || project.category === activeCategory
    const fromUsd =
      project.price.currency === 'USD'
        ? project.price.from
        : project.price.from / PEN_PER_USD
    const matchesBudget =
      activeBudget === null ||
      ((activeBudget.min === undefined || fromUsd >= activeBudget.min) &&
        (activeBudget.max === undefined || fromUsd <= activeBudget.max))

    return (
      matchesStatus &&
      matchesModality &&
      matchesDistrict &&
      matchesCategory &&
      matchesBudget
    )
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

  const clearAll = () => setSearchParams(new URLSearchParams(), { replace: true })

  const activeChips = [
    activeModality ? MODALITY_LABELS[activeModality] : null,
    activeDistrict,
    activeCategory ? PROJECT_CATEGORY_LABELS[activeCategory] : null,
    activeBudget ? activeBudget.label : null,
  ].filter((label): label is string => label !== null)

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
        description="Departamentos en preventa, entrega inmediata y opciones de inversión en distritos consolidados. Filtra por etapa, distrito, modalidad o presupuesto."
      />

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <StatusFilterBar active={activeStatus} onChange={updateStatus} />

        {activeChips.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {activeChips.map((label) => (
              <span
                key={label}
                className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-carbon"
              >
                {label}
              </span>
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-semibold text-terracota underline decoration-terracota underline-offset-4"
            >
              Limpiar filtros
            </button>
          </div>
        )}

        <p className="mt-6 text-sm text-humo">
          {filteredProjects.length}{' '}
          {filteredProjects.length === 1
            ? 'proyecto disponible'
            : 'proyectos disponibles'}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && <ProjectEmptyState />}
      </section>
    </>
  )
}
