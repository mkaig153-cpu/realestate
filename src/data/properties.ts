import type { Property, PropertyPurpose, PropertyType } from '@/types/property'

export const properties: Property[] = [
  {
    id: 'p1',
    title: '1 Kanal Modern Bungalow',
    purpose: 'buy',
    type: 'house',
    areaName: 'DHA Phase 6',
    city: 'Lahore',
    priceRs: 450000000,
    sizeMarla: 20,
    beds: 5,
    baths: 6,
    coverImage:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
    featured: true,
    agent: {
      name: 'Ahmed Raza',
      avatar: 'https://i.pravatar.cc/128?img=12',
    },
  },
  {
    id: 'p2',
    title: 'Corner Plot, Block M',
    purpose: 'buy',
    type: 'plot',
    areaName: 'Bahria Town',
    city: 'Lahore',
    priceRs: 68000000,
    sizeMarla: 10,
    coverImage:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80',
    featured: true,
    agent: {
      name: 'Sana Malik',
      avatar: 'https://i.pravatar.cc/128?img=47',
    },
  },
  {
    id: 'p3',
    title: 'Furnished 3-Bed Apartment',
    purpose: 'rent',
    type: 'apartment',
    areaName: 'Gulberg III',
    city: 'Lahore',
    priceRs: 210000,
    sizeSqft: 1800,
    beds: 3,
    baths: 3,
    coverImage:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80',
    featured: true,
    agent: {
      name: 'Bilal Hussain',
      avatar: 'https://i.pravatar.cc/128?img=33',
    },
  },
  {
    id: 'p4',
    title: 'Retail Shop, Main Boulevard',
    purpose: 'buy',
    type: 'commercial',
    areaName: 'Johar Town',
    city: 'Lahore',
    priceRs: 95000000,
    sizeSqft: 1200,
    coverImage:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80',
    agent: {
      name: 'Ahmed Raza',
      avatar: 'https://i.pravatar.cc/128?img=12',
    },
  },
  {
    id: 'p5',
    title: 'Farmhouse on Raiwind Road',
    purpose: 'buy',
    type: 'farmhouse',
    areaName: 'Raiwind Road',
    city: 'Lahore',
    priceRs: 180000000,
    sizeMarla: 40,
    beds: 4,
    baths: 4,
    coverImage:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    agent: {
      name: 'Sana Malik',
      avatar: 'https://i.pravatar.cc/128?img=47',
    },
  },
  {
    id: 'p6',
    title: '2-Bed Apartment near Emporium',
    purpose: 'rent',
    type: 'apartment',
    areaName: 'Johar Town',
    city: 'Lahore',
    priceRs: 130000,
    sizeSqft: 1150,
    beds: 2,
    baths: 2,
    coverImage:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80',
    agent: {
      name: 'Bilal Hussain',
      avatar: 'https://i.pravatar.cc/128?img=33',
    },
  },
  {
    id: 'p7',
    title: '10 Marla Family House',
    purpose: 'buy',
    type: 'house',
    areaName: 'DHA Phase 5',
    city: 'Lahore',
    priceRs: 185000000,
    sizeMarla: 10,
    beds: 4,
    baths: 4,
    coverImage:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
    featured: true,
    agent: {
      name: 'Ahmed Raza',
      avatar: 'https://i.pravatar.cc/128?img=12',
    },
  },
  {
    id: 'p8',
    title: 'Studio Apartment, MM Alam',
    purpose: 'rent',
    type: 'apartment',
    areaName: 'Gulberg II',
    city: 'Lahore',
    priceRs: 85000,
    sizeSqft: 650,
    beds: 1,
    baths: 1,
    coverImage:
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
    agent: {
      name: 'Sana Malik',
      avatar: 'https://i.pravatar.cc/128?img=47',
    },
  },
  {
    id: 'p9',
    title: '5 Marla Plot, Block C',
    purpose: 'buy',
    type: 'plot',
    areaName: 'Bahria Town',
    city: 'Lahore',
    priceRs: 28500000,
    sizeMarla: 5,
    coverImage:
      'https://images.unsplash.com/photo-1464146072230-91cabc968266?w=1200&q=80',
    agent: {
      name: 'Bilal Hussain',
      avatar: 'https://i.pravatar.cc/128?img=33',
    },
  },
]

export const featuredProperties = properties.filter((p) => p.featured)

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id)
}

export function filterProperties(filters: {
  purpose?: PropertyPurpose
  type?: PropertyType | 'any'
  areaName?: string
}): Property[] {
  return properties.filter((p) => {
    if (filters.purpose && p.purpose !== filters.purpose) return false
    if (filters.type && filters.type !== 'any' && p.type !== filters.type) return false
    if (
      filters.areaName &&
      !p.areaName.toLowerCase().includes(filters.areaName.toLowerCase())
    ) {
      return false
    }
    return true
  })
}

export const uniqueAgents = Array.from(
  new Map(properties.map((p) => [p.agent.name, p.agent])).values(),
)

export const uniqueAreas = Array.from(new Set(properties.map((p) => p.areaName)))
