import { Link } from 'react-router-dom'
import { Building2, Home, LandPlot, Store, Trees } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import type { PropertyType } from '@/types/property'

const categories: { type: PropertyType; label: string; icon: typeof Home; count: number }[] = [
  { type: 'house', label: 'Houses', icon: Home, count: 214 },
  { type: 'apartment', label: 'Apartments', icon: Building2, count: 132 },
  { type: 'plot', label: 'Plots', icon: LandPlot, count: 96 },
  { type: 'commercial', label: 'Commercial', icon: Store, count: 41 },
  { type: 'farmhouse', label: 'Farmhouses', icon: Trees, count: 18 },
]

export default function PropertyCategories() {
  return (
    <section className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Browse by type"
        title="Whatever you're looking for, it's in Lahore"
        align="center"
      />

      <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4">
        {categories.map(({ type, label, icon: Icon, count }) => (
          <Link
            key={type}
            to={`/buy?type=${type}`}
            className="group flex flex-col items-center gap-3 rounded-xl2 border border-line bg-surface p-6 text-center hover:border-brand-500/40 transition-colors"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500/15 text-brand-300 group-hover:bg-brand-500 group-hover:text-ivory transition-colors">
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium text-ivory">{label}</span>
            <span className="text-xs text-muted">{count} listings</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
