import { ArrowLeft } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/router/routes'

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Página no encontrada | KasaAndes</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="mx-auto flex min-h-[60svh] max-w-3xl flex-col items-start justify-center px-5 py-24 sm:px-8">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Esta dirección no existe <span className="text-terracota">todavía</span>.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-humo">
          Puede que el enlace haya cambiado o que el proyecto ya no esté
          disponible. Vuelve al inicio o explora los proyectos activos.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center gap-2 rounded-full bg-carbon px-5 py-2.5 text-sm font-semibold text-crema"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver al inicio
          </Link>
          <Link
            to={ROUTES.PROYECTOS}
            className="inline-flex items-center rounded-full border border-carbon/15 bg-white px-5 py-2.5 text-sm font-semibold text-carbon transition hover:border-terracota hover:text-terracota"
          >
            Ver proyectos
          </Link>
        </div>
      </section>
    </>
  )
}
