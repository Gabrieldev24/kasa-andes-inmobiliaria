import { CheckCircle2, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CONTACT_CONFIG, PROJECTS } from '@/data/inmobiliariaData'
import type { ContactTopic } from '@/types'

const inputStyles =
  'w-full rounded-2xl border border-carbon/15 bg-crema px-4 py-3 text-sm text-carbon outline-none transition placeholder:text-humo/70 focus:border-terracota focus:bg-white'
function getDefaultTopic(interest: string | null): ContactTopic {
  if (interest === 'alquiler') return 'alquilar'
  if (interest === 'inversion') return 'invertir'
  return 'comprar'
}
export default function ContactForm() {
  const [searchParams] = useSearchParams()
  const [isSent, setIsSent] = useState(false)
  const defaultTopic = getDefaultTopic(searchParams.get('interes'))
  const defaultProject = searchParams.get('proyecto') ?? ''

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSent(true)
  }
  if (isSent) {
    return (
      <div className="rounded-3xl border border-salvia/30 bg-salvia/10 p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-salvia" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-bold">Mensaje recibido</h3>
        <p className="mt-2 text-sm leading-relaxed text-humo">
          Gracias por escribirnos. Un asesor de KasaAndes te contactará dentro
          del siguiente día hábil.
        </p>
        <button
          type="button"
          onClick={() => setIsSent(false)}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-carbon px-5 py-2.5 text-sm font-semibold text-crema"
        >
          Enviar otra consulta
        </button>
      </div>
    )
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold">
          Nombre completo
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          placeholder="Camila Rojas"
          className={inputStyles}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold">
            Correo
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="tucorreo@ejemplo.com"
            className={inputStyles}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold">
            Teléfono
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+51 987 654 321"
            className={inputStyles}
          />
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="mb-1.5 block text-xs font-semibold">
          ¿Qué estás buscando?
        </label>
        <select
          id="topic"
          name="topic"
          defaultValue={defaultTopic}
          className={inputStyles}
        >
          {CONTACT_CONFIG.topics.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="project" className="mb-1.5 block text-xs font-semibold">
            Proyecto de interés
          </label>
          <select
            id="project"
            name="project"
            defaultValue={defaultProject}
            className={inputStyles}
          >
            <option value="">Aún no lo sé</option>
            {PROJECTS.map((project) => (
              <option key={project.id} value={project.slug}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="budget" className="mb-1.5 block text-xs font-semibold">
            Presupuesto estimado
          </label>
          <select id="budget" name="budget" className={inputStyles}>
            {CONTACT_CONFIG.budgets.map((budget) => (
              <option key={budget.id} value={budget.id}>
                {budget.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold">
          Cuéntanos un poco más
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Busco un departamento de 2 dormitorios cerca del colegio de mis hijos..."
          className={inputStyles}
        />
      </div>

      <label className="flex items-start gap-3 text-xs leading-relaxed text-humo">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 size-4 rounded border-carbon/30 accent-salvia"
        />
        <span>{CONTACT_CONFIG.privacyNote}</span>
      </label>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-carbon px-6 py-3 text-sm font-semibold text-crema transition hover:bg-carbon/90"
      >
        Enviar consulta
        <Send
          className="size-4 text-terracota transition group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    </form>
  )
}
