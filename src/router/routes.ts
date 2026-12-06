import type { NavLink } from '@/types'

/**
 * Rutas centralizadas de la aplicación.
 * Cualquier navegación interna debe apoyarse en este objeto.
 */
export const ROUTES = {
  HOME: '/',
  PROYECTOS: '/proyectos',
  MODALIDADES: '/modalidades',
  NOSOTROS: '/nosotros',
  CONTACTO: '/contacto',
} as const

export type RouteKey = keyof typeof ROUTES
export type RoutePath = (typeof ROUTES)[RouteKey]

export const NAV_LINKS: NavLink[] = [
  {
    label: 'Inicio',
    href: ROUTES.HOME,
  },
  {
    label: 'Proyectos',
    href: ROUTES.PROYECTOS,
    children: [
      {
        label: 'Todos los proyectos',
        href: ROUTES.PROYECTOS,
        description: 'Ocho proyectos activos en seis distritos de Lima.',
      },
      {
        label: 'En preventa',
        href: `${ROUTES.PROYECTOS}?estado=preventa`,
        description: 'Mejor precio por m² y pagos durante la construcción.',
      },
      {
        label: 'Entrega inmediata',
        href: `${ROUTES.PROYECTOS}?estado=entrega-inmediata`,
        description: 'Llaves en mano y visitas al departamento terminado.',
      },
      {
        label: 'Para invertir',
        href: `${ROUTES.PROYECTOS}?modalidad=inversion`,
        description: 'Proyectos con gestión de alquiler y rentabilidad proyectada.',
      },
    ],
  },
  {
    label: 'Modalidades',
    href: ROUTES.MODALIDADES,
    children: [
      {
        label: 'Preventa',
        href: ROUTES.MODALIDADES,
        description: 'Compra antes de la entrega con el mejor precio.',
      },
      {
        label: 'Entrega inmediata',
        href: ROUTES.MODALIDADES,
        description: 'Muda cuando lo necesites, sin esperas.',
      },
      {
        label: 'Alquiler',
        href: ROUTES.MODALIDADES,
        description: 'Contratos flexibles y gestión integral.',
      },
      {
        label: 'Inversión',
        href: ROUTES.MODALIDADES,
        description: 'Asesoría de rentabilidad y plusvalía.',
      },
    ],
  },
  {
    label: 'Nosotros',
    href: ROUTES.NOSOTROS,
  },
  {
    label: 'Contacto',
    href: ROUTES.CONTACTO,
  },
]
