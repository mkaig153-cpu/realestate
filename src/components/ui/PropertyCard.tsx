import { Link } from 'react-router-dom'
import { BedDouble, Bath, Ruler, MapPin } from 'lucide-react'
import type { Property } from '@/types/property'
import { formatPKR } from '@/lib/utils'
import Badge from './Badge'

interface PropertyCardProps {
  property: Property
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const size = property.sizeMarla
    ? `${property.sizeMarla} Marla`
    : property.sizeSqft
      ? `${property.sizeSqft.toLocaleString()} sqft`
      : null

  return (
    <article className="group rounded-xl2 border border-line bg-surface overflow-hidden hover:border-brand-500/40 transition-colors">
      <Link to={`/property/${property.id}`} className="block">
      <div className="relative aspect-[4/3] overflow-hidden bg-surfaceAlt">
        <img
          src={property.coverImage}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge tone={property.purpose === 'rent' ? 'gold' : 'brand'}>
            {property.purpose === 'rent' ? 'For Rent' : 'For Sale'}
          </Badge>
        </div>
      </div>

      <div className="p-5">
        <p className="text-lg font-medium text-ivory">{property.title}</p>

        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          {property.areaName}, {property.city}
        </p>

        <div className="mt-4 flex items-center gap-4 text-sm text-muted">
          {property.beds != null && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4" /> {property.beds}
            </span>
          )}
          {property.baths != null && (
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4" /> {property.baths}
            </span>
          )}
          {size && (
            <span className="flex items-center gap-1.5">
              <Ruler className="h-4 w-4" /> {size}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <p className="text-base font-semibold text-ivory">
            Rs {formatPKR(property.priceRs)}
            {property.purpose === 'rent' && (
              <span className="text-muted font-normal text-sm"> /mo</span>
            )}
          </p>
          <img
            src={property.agent.avatar}
            alt={property.agent.name}
            title={property.agent.name}
            className="h-8 w-8 rounded-full object-cover border border-line"
          />
        </div>
      </div>
      </Link>
    </article>
  )
}
