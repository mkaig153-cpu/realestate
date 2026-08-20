export type PropertyPurpose = 'buy' | 'rent'

export type PropertyType =
  | 'house'
  | 'apartment'
  | 'plot'
  | 'commercial'
  | 'farmhouse'

export interface Property {
  id: string
  title: string
  purpose: PropertyPurpose
  type: PropertyType
  areaName: string // e.g. "DHA Phase 6", "Bahria Town", "Gulberg III"
  city: 'Lahore'
  priceRs: number // stored as raw rupees, formatted at render time
  sizeMarla?: number
  sizeSqft?: number
  beds?: number
  baths?: number
  coverImage: string
  featured?: boolean
  agent: {
    name: string
    avatar: string
  }
}

export interface PropertyFilters {
  purpose: PropertyPurpose
  type?: PropertyType
  areaName?: string
  minPrice?: number
  maxPrice?: number
}
