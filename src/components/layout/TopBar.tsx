import { Clock3, Mail, Phone } from 'lucide-react'
import SocialIcon from '@/components/common/SocialIcon'
import { COMPANY } from '@/data/inmobiliariaData'

export default function TopBar() {
  return (
    <div className="hidden bg-carbon text-crema/70 lg:block">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-5 text-[11px] sm:px-8">
        <div className="flex items-center gap-5">
          <a
            href="tel:+5116405280"
            className="inline-flex items-center gap-1.5 transition hover:text-crema"
          >
            <Phone className="size-3" aria-hidden="true" />
            {COMPANY.phone}
          </a>
          <a
            href={`mailto:${COMPANY.email}`}
            className="inline-flex items-center gap-1.5 transition hover:text-crema"
          >
            <Mail className="size-3" aria-hidden="true" />
            {COMPANY.email}
          </a>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="size-3" aria-hidden="true" />
            Lun–Vie 9:00–18:30
          </span>
        </div>

        <div className="flex items-center gap-1">
          {COMPANY.socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className="grid size-6 place-items-center rounded-full transition hover:bg-crema/10 hover:text-crema"
            >
              <SocialIcon name={social.icon} className="size-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
