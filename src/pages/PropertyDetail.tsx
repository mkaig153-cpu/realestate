import { Link, useParams } from 'react-router-dom'
import { Bath, BedDouble, MapPin, Ruler } from 'lucide-react'
import { getPropertyById } from '@/data/properties'
import { formatPKR } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

export default function PropertyDetail() {
  const { id } = useParams()
  const property = id ? getPropertyById(id) : undefined

  if (!property) {
    return (
      <section className="container-page py-24 text-center">
        <h1 className="text-3xl font-medium text-ivory">Listing not found</h1>
        <p className="mt-3 text-muted">This property may have been sold or removed.</p>
        <Link to="/buy" className="mt-8 inline-block">
          <Button>Browse listings</Button>
        </Link>
      </section>
    )
  }

  const size = property.sizeMarla
    ? `${property.sizeMarla} Marla`
    : property.sizeSqft
      ? `${property.sizeSqft.toLocaleString()} sqft`
      : null

  return (
    <article className="container-page py-12 md:py-20">
      <Link to={property.purpose === 'rent' ? '/rent' : '/buy'} className="text-sm text-muted hover:text-ivory">
        ← Back to listings
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-xl2 border border-line">
            <img
              src={property.coverImage}
              alt={property.title}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="mt-4 flex gap-2">
            <Badge tone={property.purpose === 'rent' ? 'gold' : 'brand'}>
              {property.purpose === 'rent' ? 'For Rent' : 'For Sale'}
            </Badge>
            <Badge>{property.type}</Badge>
          </div>
          <h1 className="mt-5 text-3xl md:text-4xl font-medium text-ivory">{property.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-muted">
            <MapPin className="h-4 w-4" />
            {property.areaName}, {property.city}
          </p>
        </div>

        <aside className="h-fit rounded-xl2 border border-line bg-surface p-6">
          <p className="eyebrow">Asking price</p>
          <p className="mt-2 text-3xl font-medium text-ivory">
            Rs {formatPKR(property.priceRs)}
            {property.purpose === 'rent' && (
              <span className="text-base font-normal text-muted"> /mo</span>
            )}
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted">
            {property.beds != null && (
              <span className="flex items-center gap-1.5">
                <BedDouble className="h-4 w-4" /> {property.beds} beds
              </span>
            )}
            {property.baths != null && (
              <span className="flex items-center gap-1.5">
                <Bath className="h-4 w-4" /> {property.baths} baths
              </span>
            )}
            {size && (
              <span className="flex items-center gap-1.5">
                <Ruler className="h-4 w-4" /> {size}
              </span>
            )}
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-line pt-6">
            <img
              src={property.agent.avatar}
              alt={property.agent.name}
              className="h-12 w-12 rounded-full object-cover border border-line"
            />
            <div>
              <p className="text-sm font-medium text-ivory">{property.agent.name}</p>
              <p className="text-xs text-muted">Listing agent</p>
            </div>
          </div>

          <Link to="/contact" className="mt-6 block">
            <Button className="w-full">Enquire about this listing</Button>
          </Link>
        </aside>
      </div>
    </article>
  )
}
