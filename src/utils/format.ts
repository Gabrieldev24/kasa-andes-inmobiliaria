import type { AreaRange, Currency } from '@/types'

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: 'US$',
  PEN: 'S/',
}

export function formatPrice(amount: number, currency: Currency): string {
  return `${CURRENCY_SYMBOLS[currency]} ${amount.toLocaleString('es-PE')}`
}

export function formatArea(area: AreaRange): string {
  return `${area.min} – ${area.max} m²`
}

export function formatBedrooms(bedrooms: number[]): string {
  if (bedrooms.length === 0) return 'Sin dormitorios'
  if (bedrooms.length === 1) return `${bedrooms[0]} dorm.`
  return `${bedrooms[0]} a ${bedrooms[bedrooms.length - 1]} dorm.`
}
