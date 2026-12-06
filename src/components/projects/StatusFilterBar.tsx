import { PROJECT_STATUS_LABELS } from '@/data/inmobiliariaData'
import type { ProjectStatus } from '@/types'

export type StatusFilter = ProjectStatus | 'todos'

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

interface StatusFilterBarProps {
  active: StatusFilter
  onChange: (value: StatusFilter) => void
}

export default function StatusFilterBar({
  active,
  onChange,
}: StatusFilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {STATUS_FILTERS.map((filter) => (
        <button
          key={filter.value}
          type="button"
          onClick={() => onChange(filter.value)}
          aria-pressed={active === filter.value}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
            active === filter.value
              ? 'border-carbon bg-carbon text-crema'
              : 'border-carbon/15 bg-white text-carbon hover:border-terracota hover:text-terracota'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
