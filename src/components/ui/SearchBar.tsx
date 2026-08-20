import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PropertyPurpose, PropertyType } from '@/types/property'
import Button from './Button'

interface SearchBarProps {
  onSearch?: (filters: {
    purpose: PropertyPurpose
    type: PropertyType | 'any'
    areaName: string
  }) => void
}

const propertyTypes: { value: PropertyType | 'any'; label: string }[] = [
  { value: 'any', label: 'Any type' },
  { value: 'house', label: 'House' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'plot', label: 'Plot' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'farmhouse', label: 'Farmhouse' },
]

export default function SearchBar({ onSearch }: SearchBarProps) {
  const navigate = useNavigate()
  const [purpose, setPurpose] = useState<PropertyPurpose>('buy')
  const [type, setType] = useState<PropertyType | 'any'>('any')
  const [areaName, setAreaName] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (onSearch) {
      onSearch({ purpose, type, areaName })
      return
    }
    const params = new URLSearchParams()
    if (type !== 'any') params.set('type', type)
    if (areaName.trim()) params.set('area', areaName.trim())
    const query = params.toString()
    navigate(`/${purpose}${query ? `?${query}` : ''}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-xl2 border border-line bg-surface/90 backdrop-blur p-2 shadow-glow"
    >
      <div className="flex gap-1 px-2 pt-2 pb-3">
        {(['buy', 'rent'] as PropertyPurpose[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPurpose(p)}
            className={cn(
              'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
              purpose === p
                ? 'bg-brand-500 text-ivory'
                : 'text-muted hover:text-ivory',
            )}
          >
            {p === 'buy' ? 'Buy' : 'Rent'}
          </button>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-2 p-2">
        <input
          type="text"
          value={areaName}
          onChange={(e) => setAreaName(e.target.value)}
          placeholder="Area — e.g. DHA Phase 6, Bahria Town, Gulberg"
          className="flex-1 rounded-lg bg-surfaceAlt border border-line px-4 py-3 text-sm text-ivory placeholder:text-muted/70 focus:border-brand-500 outline-none"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value as PropertyType | 'any')}
          className="rounded-lg bg-surfaceAlt border border-line px-4 py-3 text-sm text-ivory focus:border-brand-500 outline-none md:w-48"
        >
          {propertyTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>

        <Button type="submit" icon={<Search className="h-4 w-4" />} className="md:w-auto">
          Search
        </Button>
      </div>
    </form>
  )
}
