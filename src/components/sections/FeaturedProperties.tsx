import { Link } from 'react-router-dom'
import SectionHeading from '@/components/ui/SectionHeading'
import PropertyCard from '@/components/ui/PropertyCard'
import Button from '@/components/ui/Button'
import { featuredProperties } from '@/data/properties'

export default function FeaturedProperties() {
  return (
    <section className="container-page py-20 md:py-28">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <SectionHeading
          eyebrow="Handpicked"
          title="Featured properties this week"
          description="A short list our agents personally vetted — verified ownership, clear title, no surprises."
        />
        <Link to="/buy">
          <Button variant="ghost">View all listings</Button>
        </Link>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  )
}
