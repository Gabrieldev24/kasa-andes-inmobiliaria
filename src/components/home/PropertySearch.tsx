import { Search } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MODALITIES,
  PROJECT_DISTRICTS,
  PROJECT_STATUS_LABELS,
  SEARCH_BUDGETS,
} from '@/data/inmobiliariaData'
import { ROUTES } from '@/router/routes'
import type { ProjectStatus } from '@/types'

const STATUS_OPTIONS: ProjectStatus[] = [
  'preventa',
  'entrega-inmediata',
  'en-construccion',
  'ultimas-unidades',
]

interface SearchValues {
  status: string
  district: string
  modality: string
  budget: string
}

const INITIAL_VALUES: SearchValues = {
  status: '',
  district: '',
  modality: '',
  budget: '',
}

const fieldClass = 'block rounded-2xl bg-crema px-4 py-2.5 text-left'
const labelClass =
  'text-[10px] font-bold uppercase tracking-[0.16em] text-humo'
const selectClass =
  'mt-1 w-full cursor-pointer bg-transparent text-sm font-semibold text-carbon outline-none'

export default function PropertySearch() {
  const [values, setValues] = useState<SearchValues>(INITIAL_VALUES)
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const params = new URLSearchParams()

    if (values.status) params.set('estado', values.status)
    if (values.district) params.set('distrito', values.district)
    if (values.modality) params.set('modalidad', values.modality)
    if (values.budget) params.set('presupuesto', values.budget)

    const query = params.toString()
    navigate(query ? `${ROUTES.PROYECTOS}?${query}` : ROUTES.PROYECTOS)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-3xl bg-white p-4 shadow-2xl shadow-carbon/25 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]"
    >
      <label className={fieldClass}>
        <span className={labelClass}>Etapa</span>
        <select
          value={values.status}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, status: event.target.value }))
          }
          className={selectClass}
        >
          <option value="">Todas</option>
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {PROJECT_STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </label>

      <label className={fieldClass}>
        <span className={labelClass}>Distrito</span>
        <select
          value={values.district}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, district: event.target.value }))
          }
          className={selectClass}
        >
          <option value="">Todos</option>
          {PROJECT_DISTRICTS.map((district) => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </select>
      </label>

      <label className={fieldClass}>
        <span className={labelClass}>Modalidad</span>
        <select
          value={values.modality}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, modality: event.target.value }))
          }
          className={selectClass}
        >
          <option value="">Todas</option>
          {MODALITIES.map((modality) => (
            <option key={modality.id} value={modality.id}>
              {modality.name}
            </option>
          ))}
        </select>
      </label>

      <label className={fieldClass}>
        <span className={labelClass}>Presupuesto</span>
        <select
          value={values.budget}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, budget: event.target.value }))
          }
          className={selectClass}
        >
          <option value="">Cualquiera</option>
          {SEARCH_BUDGETS.map((budget) => (
            <option key={budget.id} value={budget.id}>
              {budget.label}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-carbon px-6 text-sm font-semibold text-crema transition hover:bg-carbon/90"
      >
        Buscar
        <Search className="size-4 text-terracota" aria-hidden="true" />
      </button>
    </form>
  )
}
