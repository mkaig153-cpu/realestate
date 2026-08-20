import { Link } from 'react-router-dom'
import SectionHeading from '@/components/ui/SectionHeading'
import { properties, uniqueAgents } from '@/data/properties'

export default function Agents() {
  return (
    <section className="container-page py-16 md:py-24">
      <SectionHeading
        eyebrow="The team"
        title="Agents who work specific sectors"
        description="The person who shows you a property is the same person who negotiates and closes it."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {uniqueAgents.map((agent) => {
          const listings = properties.filter((p) => p.agent.name === agent.name)
          return (
            <article
              key={agent.name}
              className="rounded-xl2 border border-line bg-surface p-6"
            >
              <img
                src={agent.avatar}
                alt={agent.name}
                className="h-16 w-16 rounded-full object-cover border border-line"
              />
              <h2 className="mt-4 text-lg font-medium text-ivory">{agent.name}</h2>
              <p className="mt-1 text-sm text-muted">
                {listings.length} active listing{listings.length === 1 ? '' : 's'}
              </p>
              <Link to="/contact" className="mt-4 inline-block text-sm text-brand-300 hover:text-ivory">
                Contact agent →
              </Link>
            </article>
          )
        })}
      </div>
    </section>
  )
}
