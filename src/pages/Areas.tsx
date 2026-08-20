import { Link } from 'react-router-dom'
import SectionHeading from '@/components/ui/SectionHeading'
import { properties, uniqueAreas } from '@/data/properties'

export default function Areas() {
  return (
    <section className="container-page py-16 md:py-24">
      <SectionHeading
        eyebrow="Neighbourhoods"
        title="Areas we cover in Lahore"
        description="From DHA phases to Bahria Town blocks — search listings by the sector you already know."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {uniqueAreas.map((area) => {
          const count = properties.filter((p) => p.areaName === area).length
          return (
            <Link
              key={area}
              to={`/buy?area=${encodeURIComponent(area)}`}
              className="rounded-xl2 border border-line bg-surface p-6 hover:border-brand-500/40 transition-colors"
            >
              <p className="text-lg font-medium text-ivory">{area}</p>
              <p className="mt-1 text-sm text-muted">
                {count} listing{count === 1 ? '' : 's'}
              </p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
