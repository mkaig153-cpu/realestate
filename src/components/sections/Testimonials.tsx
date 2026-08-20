import SectionHeading from '@/components/ui/SectionHeading'

interface Testimonial {
  quote: string
  name: string
  role: string
  avatar: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      'They found us a plot in Bahria Town that matched our budget within a week, and handled the transfer paperwork end to end.',
    name: 'Fatima Sheikh',
    role: 'Bought a plot in Bahria Town',
    avatar: 'https://i.pravatar.cc/128?img=5',
  },
  {
    quote:
      'Straightforward about pricing per marla in DHA — no inflated first offer like other agents we spoke to.',
    name: 'Usman Tariq',
    role: 'Bought a house in DHA Phase 6',
    avatar: 'https://i.pravatar.cc/128?img=15',
  },
  {
    quote:
      'Rented out my Gulberg apartment within days, and they still handle tenant queries for me.',
    name: 'Ayesha Khan',
    role: 'Landlord, Gulberg III',
    avatar: 'https://i.pravatar.cc/128?img=20',
  },
]

export default function Testimonials() {
  return (
    <section className="container-page py-20 md:py-28">
      <SectionHeading eyebrow="Client stories" title="What sellers and buyers say" align="center" />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="rounded-xl2 border border-line bg-surface p-6 flex flex-col justify-between"
          >
            <blockquote className="text-sm text-ivory/90 leading-relaxed">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <img
                src={t.avatar}
                alt={t.name}
                className="h-10 w-10 rounded-full object-cover border border-line"
              />
              <div>
                <p className="text-sm font-medium text-ivory">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
