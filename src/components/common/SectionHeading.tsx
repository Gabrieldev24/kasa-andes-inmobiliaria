import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  linkLabel?: string
  linkTo?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  linkLabel,
  linkTo,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-humo">
            {description}
          </p>
        )}
      </div>
      {linkLabel && linkTo && (
        <Link
          to={linkTo}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-carbon underline decoration-terracota decoration-2 underline-offset-4 transition hover:text-terracota"
        >
          {linkLabel}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
