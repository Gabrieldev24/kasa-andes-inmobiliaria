import type {
  BudgetRange,
  CategoryTile,
  CompanyInfo,
  CompanyValue,
  ContactChannel,
  ContactConfig,
  FaqItem,
  Modality,
  ModalityId,
  Office,
  Project,
  ProjectCategory,
  ProjectStatus,
  Reason,
  SeoMeta,
  SocialLink,
  Stat,
  TeamMember,
  Testimonial,
} from '@/types'

/* -------------------------------------------------------------------------- */
/*                                  Marca                                     */
/* -------------------------------------------------------------------------- */

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/kasaandes',
    icon: 'instagram',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/kasaandes',
    icon: 'facebook',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/kasaandes',
    icon: 'linkedin',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@kasaandes',
    icon: 'youtube',
  },
]

const COMPANY_VALUES: CompanyValue[] = [
  {
    title: 'Luz y silencio',
    description:
      'Diseñamos interiores que respiran: ventilación cruzada, luz natural y materiales cálidos para descansar mejor.',
    icon: 'Leaf',
    accent: 'salvia',
  },
  {
    title: 'Escala humana',
    description:
      'Preferimos edificios de pocos pisos y comunidades donde reconoces a tus vecinos, no torres interminables.',
    icon: 'Users',
    accent: 'pizarra',
  },
  {
    title: 'Detalle que permanece',
    description:
      'Elegimos acabados nobles y soluciones técnicas que resisten el clima, el uso diario y el paso de los años.',
    icon: 'Gem',
    accent: 'mostaza',
  },
  {
    title: 'Acompañamiento real',
    description:
      'Un asesor asignado desde la primera visita hasta la entrega de llaves y un año de postventa.',
    icon: 'HeartHandshake',
    accent: 'terracota',
  },
]

export const COMPANY: CompanyInfo = {
  name: 'KasaAndes',
  legalName: 'KasaAndes Inmobiliaria & Constructora S.A.C.',
  ruc: '20604587231',
  foundedYear: 2008,
  tagline: 'Construimos espacios con alma andina y precisión contemporánea.',
  shortDescription:
    'Diseñamos, construimos y comercializamos viviendas pensadas para el ritmo de Lima. Más de 3,800 familias ya viven en un KasaAndes.',
  description:
    'Nacimos en Lima en 2008 con una idea sencilla: una vivienda no se mide solo en metros cuadrados, sino en la calidad de los días que ocurren dentro. Desde entonces desarrollamos proyectos residenciales y de inversión en distritos consolidados, cuidando la escala del barrio, la luz de cada ambiente y la transparencia de cada contrato. Trabajamos con un equipo propio de arquitectura, obra y postventa para que la experiencia sea la misma desde la primera visita hasta muchos años después de la entrega.',
  mission:
    'Crear viviendas y espacios de inversión que mejoren la vida cotidiana de las familias limeñas, con diseño cuidado, procesos claros y una relación honesta de largo plazo.',
  vision:
    'Ser la inmobiliaria limeña de referencia en proyectos residenciales de escala humana, reconocida por la calidad de su arquitectura y por la confianza que genera en sus clientes.',
  values: COMPANY_VALUES,
  phone: '+51 1 640 5280',
  whatsapp: '+51 987 654 321',
  email: 'soporte@kasaandes.pe',
  address: 'Av. La Encalada 1388, Of. 802, Santiago de Surco, Lima',
  schedule: 'Lunes a viernes de 9:00 a 18:30 · Sábados de 9:00 a 13:00',
  socials: SOCIAL_LINKS,
}

export const DEFAULT_SEO: SeoMeta = {
  title: 'KasaAndes | Constructora e inmobiliaria en Lima',
  description:
    'Proyectos residenciales y de inversión en Miraflores, Barranco, La Molina, San Isidro y más distritos de Lima. Preventa, entrega inmediata y alquiler con acompañamiento KasaAndes.',
  path: '/',
  image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
  keywords: [
    'inmobiliaria Lima',
    'constructora Lima',
    'departamentos en preventa',
    'departamentos en venta Lima',
    'inversión inmobiliaria',
  ],
}

/* -------------------------------------------------------------------------- */
/*                                 Proyectos                                  */
/* -------------------------------------------------------------------------- */

export const PROJECTS: Project[] = [
  {
    id: 'miyabi-miraflores',
    slug: 'residencial-miyabi',
    name: 'Residencial Miyabi',
    tagline: 'Un refugio sereno a cinco minutos del malecón.',
    description:
      'Torre de 14 pisos con 68 departamentos de 1 a 3 dormitorios, diseñada bajo principios japoneses de luz natural, orden y vegetación. Rooftop con vista al mar, coworking y sala de té.',
    category: 'residencial',
    status: 'preventa',
    modalities: ['preventa', 'inversion'],
    location: {
      district: 'Miraflores',
      city: 'Lima',
      region: 'Lima',
      address: 'Calle Mártir José Olaya 245',
      reference: 'A tres cuadras del Parque Kennedy',
      coordinates: { lat: -12.1219, lng: -77.0297 },
    },
    price: { currency: 'USD', from: 185000, to: 395000 },
    bedrooms: [1, 2, 3],
    bathrooms: [1, 2, 3],
    area: { min: 42, max: 98, unit: 'm2' },
    delivery: 'Q4 2027',
    amenities: [
      'Rooftop con vista al mar',
      'Coworking',
      'Gimnasio equipado',
      'Sala de té',
      'Parrilla',
      'Bicicletero',
      'Seguridad 24/7',
      'Área para mascotas',
    ],
    image: {
      src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
      alt: 'Sala luminosa con acabados en madera del Residencial Miyabi en Miraflores',
    },
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=80',
        alt: 'Dormitorio principal con ventanal del Residencial Miyabi',
      },
      {
        src: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1000&q=80',
        alt: 'Cocina abierta con isla central del Residencial Miyabi',
      },
      {
        src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80',
        alt: 'Terraza con vegetación del Residencial Miyabi',
      },
    ],
    featured: true,
    progress: 18,
    availableUnits: 54,
    totalUnits: 68,
  },
  {
    id: 'barranco-38',
    slug: 'edificio-barranco-38',
    name: 'Edificio Barranco 38',
    tagline: 'Vivir el barrio más creativo de Lima, con llaves en mano.',
    description:
      'Edificio boutique de 7 pisos y 32 departamentos de 1 y 2 dormitorios sobre una casona restaurada. Patio interior, rooftop y una ubicación a pasos del Puente de los Suspiros.',
    category: 'residencial',
    status: 'entrega-inmediata',
    modalities: ['entrega-inmediata', 'alquiler', 'inversion'],
    location: {
      district: 'Barranco',
      city: 'Lima',
      region: 'Lima',
      address: 'Av. San Martín 380',
      reference: 'A dos cuadras del Puente de los Suspiros',
      coordinates: { lat: -12.1486, lng: -77.0207 },
    },
    price: { currency: 'USD', from: 139000, to: 248000 },
    bedrooms: [1, 2],
    bathrooms: [1, 2],
    area: { min: 38, max: 72, unit: 'm2' },
    delivery: 'Inmediata',
    amenities: [
      'Rooftop con parrilla',
      'Patio interior',
      'Pet zone',
      'Bicicletero',
      'Lavandería común',
      'Seguridad 24/7',
    ],
    image: {
      src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
      alt: 'Fachada contemporánea del Edificio Barranco 38 entre casonas del barrio',
    },
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80',
        alt: 'Sala comedor del Edificio Barranco 38',
      },
      {
        src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80',
        alt: 'Dormitorio con iluminación cálida del Edificio Barranco 38',
      },
      {
        src: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=80',
        alt: 'Espacio de lectura junto a la ventana del Edificio Barranco 38',
      },
    ],
    featured: true,
    progress: 100,
    availableUnits: 7,
    totalUnits: 32,
  },
  {
    id: 'terrazas-la-molina',
    slug: 'terrazas-de-la-molina',
    name: 'Terrazas de La Molina',
    tagline: 'Más jardín, más aire, más tiempo en familia.',
    description:
      'Cuatro bloques de baja altura rodeados de áreas verdes, con departamentos de 2 a 4 dormitorios, terrazas privadas y un club house de 1,200 m² para toda la comunidad.',
    category: 'residencial',
    status: 'preventa',
    modalities: ['preventa', 'inversion'],
    location: {
      district: 'La Molina',
      city: 'Lima',
      region: 'Lima',
      address: 'Av. Raúl Ferrero 1250',
      reference: 'Frente al Club Campestre Las Lagunas',
      coordinates: { lat: -12.0817, lng: -76.9451 },
    },
    price: { currency: 'USD', from: 265000, to: 540000 },
    bedrooms: [2, 3, 4],
    bathrooms: [2, 3],
    area: { min: 88, max: 142, unit: 'm2' },
    delivery: 'Q2 2028',
    amenities: [
      'Piscina temperada',
      'Club house',
      'Cancha multiuso',
      'Gimnasio',
      'Parrilla',
      'Zona de niños',
      'Seguridad 24/7',
      'Áreas verdes',
    ],
    image: {
      src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80',
      alt: 'Casa con jardín y terraza del proyecto Terrazas de La Molina',
    },
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        alt: 'Fachada de una de las terrazas de La Molina',
      },
      {
        src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
        alt: 'Jardín posterior del proyecto Terrazas de La Molina',
      },
      {
        src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80',
        alt: 'Vista exterior de los bloques residenciales de La Molina',
      },
    ],
    featured: true,
    progress: 9,
    availableUnits: 28,
    totalUnits: 44,
  },
  {
    id: 'san-isidro-financial-lofts',
    slug: 'san-isidro-financial-lofts',
    name: 'San Isidro Financial Lofts',
    tagline: 'Lofts para trabajar cerca, vivir mejor e invertir con sentido.',
    description:
      'Veintiséis lofts de 34 a 60 m² en el corazón financiero de Lima. Diseñados para profesionales que buscan caminar a la oficina, con servicios compartidos y gestión de alquiler incluida.',
    category: 'comercial',
    status: 'ultimas-unidades',
    modalities: ['entrega-inmediata', 'inversion'],
    location: {
      district: 'San Isidro',
      city: 'Lima',
      region: 'Lima',
      address: 'Av. Canaval y Moreyra 480',
      reference: 'A una cuadra de la Vía Expresa',
      coordinates: { lat: -12.0958, lng: -77.0221 },
    },
    price: { currency: 'USD', from: 220000, to: 410000 },
    bedrooms: [1, 2],
    bathrooms: [1, 2],
    area: { min: 34, max: 60, unit: 'm2' },
    delivery: 'Inmediata',
    amenities: [
      'Coworking lounge',
      'Valet parking',
      'Sala de reuniones',
      'Terraza',
      'Fibra óptica',
      'Seguridad 24/7',
    ],
    image: {
      src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80',
      alt: 'Loft de doble altura con escritorio en San Isidro Financial Lofts',
    },
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80',
        alt: 'Lounge de trabajo del San Isidro Financial Lofts',
      },
      {
        src: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80',
        alt: 'Sala de reuniones del San Isidro Financial Lofts',
      },
      {
        src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80',
        alt: 'Espacio común del San Isidro Financial Lofts',
      },
    ],
    featured: false,
    progress: 100,
    availableUnits: 4,
    totalUnits: 26,
  },
  {
    id: 'surco-verde',
    slug: 'residencial-surco-verde',
    name: 'Residencial Surco Verde',
    tagline: 'Un jardín interior para bajar el ritmo al llegar a casa.',
    description:
      'Cincuenta y dos departamentos de 2 y 3 dormitorios alrededor de un patio arbolado. A minutos del Centro Comercial Caminos del Inca y con conexión directa a la Vía Expresa.',
    category: 'residencial',
    status: 'en-construccion',
    modalities: ['preventa', 'inversion'],
    location: {
      district: 'Santiago de Surco',
      city: 'Lima',
      region: 'Lima',
      address: 'Av. Benavides 3850',
      reference: 'Cerca al Pentagonito',
      coordinates: { lat: -12.1421, lng: -76.9937 },
    },
    price: { currency: 'USD', from: 172000, to: 318000 },
    bedrooms: [2, 3],
    bathrooms: [2, 3],
    area: { min: 76, max: 118, unit: 'm2' },
    delivery: 'Q1 2027',
    amenities: [
      'Jardín interior',
      'Gimnasio',
      'Lounge',
      'Parrilla',
      'Bicicletero',
      'Coworking',
    ],
    image: {
      src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
      alt: 'Fachada del Residencial Surco Verde con jardines frontales',
    },
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80',
        alt: 'Sala principal del Residencial Surco Verde',
      },
      {
        src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
        alt: 'Comedor con vista al jardín del Residencial Surco Verde',
      },
      {
        src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80',
        alt: 'Dormitorio secundario del Residencial Surco Verde',
      },
    ],
    featured: false,
    progress: 62,
    availableUnits: 19,
    totalUnits: 52,
  },
  {
    id: 'magdalena-boardwalk',
    slug: 'magdalena-boardwalk',
    name: 'Magdalena Boardwalk',
    tagline: 'Caminar a la playa todos los días, sin salir de la ciudad.',
    description:
      'Cuarenta departamentos de 1 a 3 dormitorios a cuatro cuadras del Circuito de Playas. Terrazas amplias, áreas comunes de bajo mantenimiento y una ubicación ideal para vivir o alquilar.',
    category: 'residencial',
    status: 'entrega-inmediata',
    modalities: ['entrega-inmediata', 'alquiler'],
    location: {
      district: 'Magdalena del Mar',
      city: 'Lima',
      region: 'Lima',
      address: 'Av. del Ejército 1450',
      reference: 'A cuatro cuadras del Circuito de Playas',
      coordinates: { lat: -12.0912, lng: -77.0705 },
    },
    price: { currency: 'PEN', from: 520000, to: 890000 },
    bedrooms: [1, 2, 3],
    bathrooms: [1, 2],
    area: { min: 45, max: 80, unit: 'm2' },
    delivery: 'Inmediata',
    amenities: [
      'Terraza con parrilla',
      'Gimnasio',
      'Lavandería',
      'Pet zone',
      'Seguridad 24/7',
      'Bicicletero',
    ],
    image: {
      src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80',
      alt: 'Terraza con vista abierta del Magdalena Boardwalk',
    },
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
        alt: 'Fachada del Magdalena Boardwalk',
      },
      {
        src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80',
        alt: 'Sala del Magdalena Boardwalk',
      },
      {
        src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80',
        alt: 'Terraza del Magdalena Boardwalk',
      },
    ],
    featured: false,
    progress: 100,
    availableUnits: 11,
    totalUnits: 40,
  },
  {
    id: 'casa-chorrillos',
    slug: 'casa-chorrillos',
    name: 'Casa Chorrillos',
    tagline: 'Primer hogar con vista a la bahía y precio de preventa.',
    description:
      'Cuarenta y ocho departamentos de 2 y 3 dormitorios a diez minutos del malecón de Chorrillos. Un proyecto pensado para familias jóvenes que buscan su primera vivienda con financiamiento accesible.',
    category: 'residencial',
    status: 'preventa',
    modalities: ['preventa'],
    location: {
      district: 'Chorrillos',
      city: 'Lima',
      region: 'Lima',
      address: 'Av. El Sol 890',
      reference: 'Cerca al Malecón de Chorrillos',
      coordinates: { lat: -12.1846, lng: -77.0198 },
    },
    price: { currency: 'USD', from: 128000, to: 215000 },
    bedrooms: [2, 3],
    bathrooms: [2, 3],
    area: { min: 64, max: 96, unit: 'm2' },
    delivery: 'Q3 2027',
    amenities: [
      'Patio central',
      'Parrilla',
      'Bicicletero',
      'Zona de niños',
      'Seguridad 24/7',
    ],
    image: {
      src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1400&q=80',
      alt: 'Fachada de Casa Chorrillos con balcones de madera',
    },
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        alt: 'Exterior de Casa Chorrillos',
      },
      {
        src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=80',
        alt: 'Dormitorio principal de Casa Chorrillos',
      },
      {
        src: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1000&q=80',
        alt: 'Cocina de Casa Chorrillos',
      },
    ],
    featured: false,
    progress: 12,
    availableUnits: 33,
    totalUnits: 48,
  },
  {
    id: 'san-borja-central-park',
    slug: 'san-borja-central-park',
    name: 'San Borja Central Park',
    tagline: 'Todo lo que necesitas, a la vuelta de un parque.',
    description:
      'Sesenta departamentos de 1 a 3 dormitorios frente a un parque de 4,000 m². Un proyecto de usos mixtos con locales comerciales, gimnasio y rooftop comunitario en el eje de Aviación.',
    category: 'mixto',
    status: 'en-construccion',
    modalities: ['preventa', 'inversion'],
    location: {
      district: 'San Borja',
      city: 'Lima',
      region: 'Lima',
      address: 'Av. Aviación 2680',
      reference: 'Frente al Parque de la Felicidad',
      coordinates: { lat: -12.1032, lng: -77.0004 },
    },
    price: { currency: 'USD', from: 198000, to: 365000 },
    bedrooms: [1, 2, 3],
    bathrooms: [1, 2, 3],
    area: { min: 58, max: 110, unit: 'm2' },
    delivery: 'Q4 2026',
    amenities: [
      'Parque interior',
      'Gimnasio',
      'Coworking',
      'Rooftop',
      'Parrilla',
      'Locales comerciales',
      'Seguridad 24/7',
    ],
    image: {
      src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
      alt: 'Vista exterior de San Borja Central Park frente al parque',
    },
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=80',
        alt: 'Áreas comunes de San Borja Central Park',
      },
      {
        src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
        alt: 'Sala del San Borja Central Park',
      },
      {
        src: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80',
        alt: 'Terraza del San Borja Central Park',
      },
    ],
    featured: false,
    progress: 78,
    availableUnits: 14,
    totalUnits: 60,
  },
]

export const FEATURED_PROJECTS: Project[] = PROJECTS.filter(
  (project) => project.featured,
)

export const PROJECT_DISTRICTS: string[] = Array.from(
  new Set(PROJECTS.map((project) => project.location.district)),
).sort((a, b) => a.localeCompare(b, 'es'))

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  preventa: 'Preventa',
  'en-construccion': 'En construcción',
  'entrega-inmediata': 'Entrega inmediata',
  'ultimas-unidades': 'Últimas unidades',
  agotado: 'Agotado',
}

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  residencial: 'Residencial',
  comercial: 'Comercial',
  mixto: 'Usos mixtos',
}

export const HOME_CATEGORIES: CategoryTile[] = [
  {
    id: 'departamentos',
    title: 'Departamentos',
    description: 'Todos nuestros proyectos activos en Lima.',
    count: PROJECTS.length,
    image: PROJECTS[0].image,
  },
  {
    id: 'preventa',
    title: 'En preventa',
    description: 'El mejor precio por m², antes de que la obra avance.',
    count: PROJECTS.filter((project) => project.status === 'preventa').length,
    query: '?estado=preventa',
    image: PROJECTS[2].image,
  },
  {
    id: 'entrega-inmediata',
    title: 'Entrega inmediata',
    description: 'Llaves en mano y visitas al departamento terminado.',
    count: PROJECTS.filter((project) =>
      project.modalities.includes('entrega-inmediata'),
    ).length,
    query: '?estado=entrega-inmediata',
    image: PROJECTS[1].image,
  },
  {
    id: 'inversion',
    title: 'Inversión',
    description: 'Rentabilidad, plusvalía y gestión de alquiler.',
    count: PROJECTS.filter((project) =>
      project.modalities.includes('inversion'),
    ).length,
    query: '?modalidad=inversion',
    image: PROJECTS[3].image,
  },
  {
    id: 'alquiler',
    title: 'Alquiler',
    description: 'Contratos flexibles con administración incluida.',
    count: PROJECTS.filter((project) =>
      project.modalities.includes('alquiler'),
    ).length,
    query: '?modalidad=alquiler',
    image: PROJECTS[5].image,
  },
  {
    id: 'oficinas',
    title: 'Oficinas & lofts',
    description: 'Espacios para trabajar cerca, vivir mejor e invertir.',
    count: PROJECTS.filter((project) => project.category === 'comercial').length,
    query: '?categoria=comercial',
    image: PROJECTS[3].image,
  },
]

/* -------------------------------------------------------------------------- */
/*                                Modalidades                                 */
/* -------------------------------------------------------------------------- */

export const MODALITIES: Modality[] = [
  {
    id: 'preventa',
    name: 'Compra en preventa',
    eyebrow: 'EARLY ACCESS',
    description:
      'Elige tu departamento antes de que la obra avance y asegura el mejor precio por metro cuadrado del proyecto.',
    benefits: [
      'Precio por m² hasta 18% menor que en entrega',
      'Cuota inicial desde el 10%',
      'Cronograma de pagos flexible durante la obra',
      'Posibilidad de reventa antes de la entrega',
    ],
    idealFor: 'Primera vivienda y compradores que buscan plusvalía.',
    accent: 'terracota',
    icon: 'Compass',
    ctaLabel: 'Ver proyectos en preventa',
  },
  {
    id: 'entrega-inmediata',
    name: 'Entrega inmediata',
    eyebrow: 'MOVE IN',
    description:
      'Llaves en mano, departamento terminado y la posibilidad de visitarlo antes de decidir. Sin esperas ni sorpresas.',
    benefits: [
      'Recibes tu vivienda el mismo día de la firma',
      'Puedes recorrer el departamento y sus acabados',
      'Ahorras el alquiler durante la construcción',
      'Financiamiento hipotecario con tasación lista',
    ],
    idealFor: 'Familias que necesitan mudarse pronto.',
    accent: 'salvia',
    icon: 'KeyRound',
    ctaLabel: 'Ver entregas inmediatas',
  },
  {
    id: 'alquiler',
    name: 'Alquiler con gestión',
    eyebrow: 'RENT',
    description:
      'Departamentos amoblados o semi amoblados con contratos flexibles y un equipo que administra el día a día por ti.',
    benefits: [
      'Contratos desde 6 meses',
      'Mantenimiento y limpieza incluidos',
      'Atención de incidencias en menos de 24 horas',
      'Renovación simple y sin comisiones ocultas',
    ],
    idealFor: 'Profesionales que llegan a Lima o buscan movilidad.',
    accent: 'pizarra',
    icon: 'Home',
    ctaLabel: 'Ver opciones de alquiler',
  },
  {
    id: 'inversion',
    name: 'Inversión inmobiliaria',
    eyebrow: 'INVEST',
    description:
      'Compra con asesoría de rentabilidad, proyección de plusvalía y gestión de alquiler para que tu capital trabaje sin fricción.',
    benefits: [
      'Rentabilidad neta proyectada de 6.5% a 8.5%',
      'Gestión integral de inquilinos y cobranza',
      'Informes trimestrales de valorización',
      'Estructuración de compra con socios',
    ],
    idealFor: 'Inversionistas locales y peruanos en el exterior.',
    accent: 'mostaza',
    icon: 'TrendingUp',
    ctaLabel: 'Conversar con un asesor',
  },
]

export const MODALITY_LABELS: Record<ModalityId, string> = {
  preventa: 'Preventa',
  'entrega-inmediata': 'Entrega inmediata',
  alquiler: 'Alquiler',
  inversion: 'Inversión',
}

/* -------------------------------------------------------------------------- */
/*                            Razones y confianza                             */
/* -------------------------------------------------------------------------- */

export const REASONS: Reason[] = [
  {
    id: 'ubicaciones',
    number: '01',
    title: 'Curaduría de ubicaciones',
    description:
      'No compramos terrenos por moda. Analizamos movilidad, servicios, confort acústico y proyección de valor antes de elegir cada esquina.',
    icon: 'MapPin',
    accent: 'salvia',
  },
  {
    id: 'constructora',
    number: '02',
    title: 'Constructora, no solo intermediaria',
    description:
      'Somos el mismo equipo que diseña, construye y vende. Eso nos permite responder por cada detalle y por cada plazo.',
    icon: 'Building2',
    accent: 'terracota',
  },
  {
    id: 'transparencia',
    number: '03',
    title: 'Transparencia de principio a fin',
    description:
      'Planos, memorias, cronograma y contrato revisados contigo y con tu abogado. Sin letras chiquitas ni promesas que no estén por escrito.',
    icon: 'FileCheck2',
    accent: 'pizarra',
  },
  {
    id: 'financiamiento',
    number: '04',
    title: 'Acompañamiento hipotecario',
    description:
      'Trabajamos con los principales bancos y con programas Mivivienda. Te ayudamos a comparar, precalificar y elegir la cuota que sí puedes sostener.',
    icon: 'Handshake',
    accent: 'mostaza',
  },
  {
    id: 'diseno',
    number: '05',
    title: 'Diseño con identidad',
    description:
      'Cada proyecto conversa con su barrio: materiales honestos, luz natural y espacios comunes que invitan a quedarse.',
    icon: 'Sparkles',
    accent: 'terracota',
  },
  {
    id: 'postventa',
    number: '06',
    title: 'Postventa que responde',
    description:
      'Un canal directo y un responsable asignado durante el primer año. Las observaciones se atienden con visita técnica y plazo definido.',
    icon: 'ShieldCheck',
    accent: 'salvia',
  },
]

export const STATS: Stat[] = [
  { id: 'years', value: '18', label: 'años construyendo Lima', detail: 'Desde 2008' },
  { id: 'projects', value: '42', label: 'proyectos entregados' },
  { id: 'families', value: '3,800', label: 'familias viven en un KasaAndes' },
  { id: 'satisfaction', value: '96%', label: 'de satisfacción postventa' },
  { id: 'districts', value: '12', label: 'distritos de Lima' },
  { id: 'yield', value: '7.2%', label: 'rentabilidad neta promedio', detail: 'Proyectos de inversión' },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'camila',
    quote:
      'Compramos en preventa y nos acompañaron en cada etapa: desde la elección de acabados hasta la firma con el banco. La entrega fue puntual y el departamento se siente exactamente como lo imaginamos.',
    author: 'Camila Rojas',
    role: 'Arquitecta y propietaria',
    district: 'Miraflores',
    rating: 5,
  },
  {
    id: 'salazar',
    quote:
      'Lo que más valoramos fue la transparencia. Nos explicaron el cronograma, los costos notariales y las cuotas sin apuro. Nunca sentimos presión para firmar.',
    author: 'Jorge & Lucía Salazar',
    role: 'Propietarios',
    district: 'Santiago de Surco',
    rating: 5,
  },
  {
    id: 'paredes',
    quote:
      'Como inversionista reviso números todos los días. KasaAndes me entregó proyecciones realistas y hoy el loft está alquilado con una rentabilidad mejor a la ofrecida.',
    author: 'Ricardo Paredes',
    role: 'Inversionista',
    district: 'San Isidro',
    rating: 5,
  },
  {
    id: 'chong',
    quote:
      'Alquilé un departamento amoblado para mi primer año en Lima. Todo funcionó: el contrato claro, la mudanza coordinada y una respuesta rápida cuando necesité algo.',
    author: 'Valeria Chong',
    role: 'Consultora',
    district: 'Barranco',
    rating: 4,
  },
]

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'mariana-quispe',
    name: 'Mariana Quispe',
    role: 'Arquitecta principal & CEO',
    bio: 'Fundó KasaAndes en 2008 después de una década diseñando vivienda social en el sur del Perú. Cree en edificios que envejecen bien y en barrios que se caminan.',
    specialty: 'Diseño residencial y regeneración urbana',
    image: {
      src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
      alt: 'Retrato de Mariana Quispe, CEO de KasaAndes',
    },
  },
  {
    id: 'alvaro-mendoza',
    name: 'Álvaro Mendoza',
    role: 'Director comercial',
    bio: 'Lidera los equipos de venta y preventa. Su obsesión es que cada cliente entienda el proyecto antes de firmar, incluso si eso significa esperar una semana más.',
    specialty: 'Estrategia de ventas y preventa',
    image: {
      src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
      alt: 'Retrato de Álvaro Mendoza, director comercial de KasaAndes',
    },
  },
  {
    id: 'renzo-tapia',
    name: 'Renzo Tapia',
    role: 'Gerente de proyectos',
    bio: 'Ingeniero civil con quince años en obra. Coordina presupuestos, contratistas y cronogramas con una regla simple: lo que se promete, se cumple.',
    specialty: 'Gestión de obra y control de costos',
    image: {
      src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
      alt: 'Retrato de Renzo Tapia, gerente de proyectos de KasaAndes',
    },
  },
  {
    id: 'claudia-rios',
    name: 'Claudia Ríos',
    role: 'Asesora hipotecaria senior',
    bio: 'Acompaña a las familias en la evaluación crediticia y la elección de su crédito. Ha ayudado a más de 600 clientes a obtener financiamiento con cuotas sostenibles.',
    specialty: 'Financiamiento y crédito Mivivienda',
    image: {
      src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
      alt: 'Retrato de Claudia Ríos, asesora hipotecaria de KasaAndes',
    },
  },
]

export const FAQS: FaqItem[] = [
  {
    id: 'preventa-credito',
    question: '¿Puedo comprar en preventa con crédito hipotecario?',
    answer:
      'Sí. Al inicio pagas la cuota inicial y las cuotas de obra según el cronograma. Al terminar la construcción solicitas el crédito hipotecario con el banco elegido. Nuestro equipo te acompaña en la precalificación desde el primer día para que llegues a la entrega con el financiamiento listo.',
  },
  {
    id: 'cuota-inicial',
    question: '¿Qué incluye la cuota inicial?',
    answer:
      'La cuota inicial cubre el porcentaje del precio acordado en el contrato de compraventa, normalmente entre 10% y 20%. No incluye gastos notariales, registrales ni el impuesto de alcabala, que te detallamos por escrito antes de firmar.',
  },
  {
    id: 'acabados',
    question: '¿Puedo elegir los acabados de mi departamento?',
    answer:
      'En los proyectos en preventa o construcción puedes personalizar pisos, cocina, closets y grifería dentro de un catálogo de proveedores. Los cambios se cotizan según el avance de obra y se firman como adenda al contrato.',
  },
  {
    id: 'visitas',
    question: '¿Cómo agendo una visita al departamento piloto?',
    answer:
      'Escríbenos por WhatsApp o completa el formulario de contacto. Coordinamos una visita guiada de aproximadamente 45 minutos en la sala de ventas del proyecto, con disponibilidad también los sábados por la mañana.',
  },
  {
    id: 'gestion-alquiler',
    question: '¿KasaAndes gestiona el alquiler de mi departamento?',
    answer:
      'Sí. Para propietarios que compran con fines de inversión ofrecemos un servicio de gestión integral: búsqueda y evaluación de inquilinos, contrato, cobranza, mantenimiento y reportes trimestrales. La comisión se acuerda por escrito antes de iniciar.',
  },
  {
    id: 'entrega',
    question: '¿Qué ocurre si la obra se retrasa?',
    answer:
      'El contrato establece una fecha de entrega y una penalidad a favor del comprador si el retraso es atribuible al desarrollador. Además publicamos avances de obra mensuales y enviamos reportes por correo a todos los propietarios.',
  },
]

/* -------------------------------------------------------------------------- */
/*                              Contacto y sedes                              */
/* -------------------------------------------------------------------------- */

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: COMPANY.whatsapp,
    href: 'https://wa.me/51987654321',
    description: 'Respuesta en menos de 15 minutos en horario de oficina.',
    icon: 'MessageCircle',
    accent: 'salvia',
  },
  {
    id: 'telefono',
    label: 'Central telefónica',
    value: COMPANY.phone,
    href: 'tel:+5116405280',
    description: 'Lunes a viernes de 9:00 a 18:30 y sábados hasta las 13:00.',
    icon: 'Phone',
    accent: 'pizarra',
  },
  {
    id: 'correo',
    label: 'Correo',
    value: COMPANY.email,
    href: 'mailto:soporte@kasaandes.pe',
    description: 'Para consultas, documentación y coordinación de visitas.',
    icon: 'Mail',
    accent: 'terracota',
  },
  {
    id: 'visitas',
    label: 'Visitas guiadas',
    value: 'Agenda una visita',
    href: '/contacto#formulario',
    description: 'Recorre el departamento piloto y la sala de ventas del proyecto.',
    icon: 'CalendarCheck',
    accent: 'mostaza',
  },
]

export const OFFICES: Office[] = [
  {
    id: 'sede-surco',
    name: 'Sede principal',
    address: 'Av. La Encalada 1388, Of. 802',
    district: 'Santiago de Surco',
    city: 'Lima',
    phone: COMPANY.phone,
    hours: 'Lunes a viernes de 9:00 a 18:30 · Sábados de 9:00 a 13:00',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+La+Encalada+1388,+Santiago+de+Surco,+Lima',
  },
  {
    id: 'sala-miraflores',
    name: 'Sala de ventas Miraflores',
    address: 'Av. José Larco 345, piso 3',
    district: 'Miraflores',
    city: 'Lima',
    phone: '+51 1 640 5285',
    hours: 'Lunes a sábado de 10:00 a 19:00 · Domingos con cita previa',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Jos%C3%A9+Larco+345,+Miraflores,+Lima',
  },
]

export const SEARCH_BUDGETS: BudgetRange[] = [
  {
    id: 'hasta-150',
    label: 'Hasta US$ 150,000',
    currency: 'USD',
    max: 150000,
  },
  {
    id: '150-250',
    label: 'US$ 150,000 – 250,000',
    currency: 'USD',
    min: 150000,
    max: 250000,
  },
  {
    id: '250-400',
    label: 'US$ 250,000 – 400,000',
    currency: 'USD',
    min: 250000,
    max: 400000,
  },
  {
    id: 'mas-400',
    label: 'Más de US$ 400,000',
    currency: 'USD',
    min: 400000,
  },
]

export const CONTACT_CONFIG: ContactConfig = {
  topics: [
    { id: 'comprar', label: 'Quiero comprar mi primera vivienda' },
    { id: 'invertir', label: 'Quiero invertir en un proyecto' },
    { id: 'alquilar', label: 'Busco un departamento en alquiler' },
    { id: 'vender', label: 'Quiero vender o alquilar mi propiedad' },
    { id: 'otro', label: 'Mi consulta es otra' },
  ],
  budgets: [
    { id: 'hasta-150', label: 'Hasta US$ 150,000', currency: 'USD', max: 150000 },
    {
      id: '150-250',
      label: 'US$ 150,000 – 250,000',
      currency: 'USD',
      min: 150000,
      max: 250000,
    },
    {
      id: '250-400',
      label: 'US$ 250,000 – 400,000',
      currency: 'USD',
      min: 250000,
      max: 400000,
    },
    { id: 'mas-400', label: 'Más de US$ 400,000', currency: 'USD', min: 400000 },
    { id: 'por-definir', label: 'Aún no lo defino', currency: 'USD' },
  ],
  privacyNote:
    'Tus datos solo se usarán para responder esta consulta. No compartimos tu información con terceros sin tu autorización.',
}
