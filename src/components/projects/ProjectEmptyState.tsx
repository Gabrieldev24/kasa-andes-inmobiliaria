import { Link } from 'react-router-dom'
import { ROUTES } from '@/router/routes'

export default function ProjectEmptyState() {
  return (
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
  )
}
