import { useMemo } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import SectionHeading from '@/components/ui/SectionHeading'
import SearchBar from '@/components/ui/SearchBar'
import PropertyCard from '@/components/ui/PropertyCard'
import { filterProperties } from '@/data/properties'
import type { PropertyPurpose, PropertyType } from '@/types/property'

const propertyTypes: PropertyType[] = [
  'house',
  'apartment',
  'plot',
  'commercial',
  'farmhouse',
]

export default function Listings() {
  const location = useLocation()
  const [params] = useSearchParams()

  const purpose: PropertyPurpose = location.pathname.startsWith('/rent')
    ? 'rent'
    : 'buy'

  const typeParam = params.get('type')
  const type: PropertyType | 'any' =
    typeParam && propertyTypes.includes(typeParam as PropertyType)
      ? (typeParam as PropertyType)
      : 'any'

  const areaName = params.get('area') ?? ''

  const results = useMemo(
    () => filterProperties({ purpose, type, areaName }),
    [purpose, type, areaName],
  )

  return (
    <section className="container-page py-16 md:py-24">
      <SectionHeading
        eyebrow={purpose === 'rent' ? 'For rent' : 'For sale'}
        title={
          purpose === 'rent'
            ? 'Homes and shops available to rent'
            : 'Properties for sale in Lahore'
        }
        description="Filter by area and type. Listings are verified before they go live."
      />

      <div className="mt-10 max-w-3xl">
        <SearchBar />
      </div>

      <p className="mt-8 text-sm text-muted">
        {results.length} listing{results.length === 1 ? '' : 's'}
        {areaName ? ` in “${areaName}”` : ''}
      </p>

      {results.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-xl2 border border-line bg-surface p-8 text-muted">
          No listings match those filters. Try another area or property type.
        </p>
      )}
    </section>
  )
}
