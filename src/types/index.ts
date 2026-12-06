/**
 * Tipos de dominio de KasaAndes.
 * Toda la data mock de `src/data/inmobiliariaData.ts` se apoya en estas
 * interfaces para mantenerse tipada y libre de `any`.
 */

export type Accent = 'salvia' | 'terracota' | 'pizarra' | 'mostaza'

export type Currency = 'USD' | 'PEN'

/** Nombres de iconos de lucide-react usados por la data mock. */
export type IconName =
  | 'Building2'
  | 'CalendarCheck'
  | 'Compass'
  | 'FileCheck2'
  | 'Gem'
  | 'Handshake'
  | 'HeartHandshake'
  | 'Home'
  | 'KeyRound'
  | 'Leaf'
  | 'Mail'
  | 'MapPin'
  | 'MapPinned'
  | 'MessageCircle'
  | 'Phone'
  | 'ShieldCheck'
  | 'Sparkles'
  | 'TrendingUp'
  | 'Users'

/** Iconos de marca dibujados a mano en `SocialIcon`. */
export type SocialIconName = 'instagram' | 'facebook' | 'linkedin' | 'youtube'

export interface ImageAsset {
  src: string
  alt: string
}

export interface GeoPoint {
  lat: number
  lng: number
}

export interface Location {
  district: string
  city: string
  region: string
  address: string
  reference?: string
  coordinates?: GeoPoint
}

export interface PriceRange {
  currency: Currency
  from: number
  to: number
}

export interface AreaRange {
  min: number
  max: number
  unit: 'm2'
}

export type ProjectStatus =
  | 'preventa'
  | 'en-construccion'
  | 'entrega-inmediata'
  | 'ultimas-unidades'
  | 'agotado'

export type ProjectCategory = 'residencial' | 'comercial' | 'mixto'

export type ModalityId =
  | 'preventa'
  | 'entrega-inmediata'
  | 'alquiler'
  | 'inversion'

export interface Project {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  category: ProjectCategory
  status: ProjectStatus
  modalities: ModalityId[]
  location: Location
  price: PriceRange
  bedrooms: number[]
  bathrooms: number[]
  area: AreaRange
  /** Texto visible: "Inmediata", "Q4 2027", etc. */
  delivery: string
  amenities: string[]
  image: ImageAsset
  gallery: ImageAsset[]
  featured: boolean
  /** Avance de obra entre 0 y 100. */
  progress: number
  availableUnits: number
  totalUnits: number
}

export interface CategoryTile {
  id: string
  title: string
  description: string
  count: number
  /** Query string que se agrega a /proyectos, por ejemplo "?estado=preventa". */
  query?: string
  image: ImageAsset
}

export interface Modality {
  id: ModalityId
  name: string
  eyebrow: string
  description: string
  benefits: string[]
  idealFor: string
  accent: Accent
  icon: IconName
  ctaLabel: string
}

export interface Reason {
  id: string
  number: string
  title: string
  description: string
  icon: IconName
  accent: Accent
}

export interface Stat {
  id: string
  value: string
  label: string
  detail?: string
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  district: string
  rating: 1 | 2 | 3 | 4 | 5
}

export interface CompanyValue {
  title: string
  description: string
  icon: IconName
  accent: Accent
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  specialty: string
  image: ImageAsset
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface ContactChannel {
  id: string
  label: string
  value: string
  href: string
  description: string
  icon: IconName
  accent: Accent
}

export interface SocialLink {
  id: string
  label: string
  href: string
  icon: SocialIconName
}

export interface Office {
  id: string
  name: string
  address: string
  district: string
  city: string
  phone: string
  hours: string
  mapsUrl: string
}

export interface CompanyInfo {
  name: string
  legalName: string
  ruc: string
  foundedYear: number
  tagline: string
  shortDescription: string
  description: string
  mission: string
  vision: string
  values: CompanyValue[]
  phone: string
  whatsapp: string
  email: string
  address: string
  schedule: string
  socials: SocialLink[]
}

export interface NavLink {
  label: string
  href: string
  description?: string
  children?: NavLink[]
}

export interface SeoMeta {
  title: string
  description: string
  path?: string
  image?: string
  keywords?: string[]
}

export interface BudgetRange {
  id: string
  label: string
  currency: Currency
  min?: number
  max?: number
}

export type ContactTopic =
  | 'comprar'
  | 'alquilar'
  | 'invertir'
  | 'vender'
  | 'otro'

export interface ContactFormValues {
  fullName: string
  email: string
  phone: string
  topic: ContactTopic
  projectId?: string
  budgetId?: string
  message: string
  consent: boolean
}

export interface ContactConfig {
  topics: Array<{ id: ContactTopic; label: string }>
  budgets: BudgetRange[]
  privacyNote: string
}

export interface ProjectFilters {
  district?: string
  status?: ProjectStatus
  modality?: ModalityId
  bedrooms?: number
  minPrice?: number
  maxPrice?: number
}
