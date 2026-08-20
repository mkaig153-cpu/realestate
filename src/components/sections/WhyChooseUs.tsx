import { ShieldCheck, MapPinned, Handshake } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'

const points = [
  {
    icon: ShieldCheck,
    title: 'Verified title, every time',
    description:
      'We check ownership documents and NOC status before a listing ever goes live.',
  },
  {
    icon: MapPinned,
    title: 'Local, phase-by-phase knowledge',
    description:
      'Our agents work specific sectors — DHA Phase 5 vs Phase 9 pricing isn\u2019t a guess for us.',
  },
  {
    icon: Handshake,
    title: 'One point of contact, start to close',
    description:
      'The agent who shows you the property is the one who negotiates and closes it.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Why Lahore Estates"
        title="Property advice from people who live here too"
        description="Not a national portal with Lahore added on — an agency built around this city's sectors, societies, and paperwork quirks."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {points.map(({ icon: Icon, title, description }) => (
          <div key={title} className="rounded-xl2 border border-line bg-surface p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-4 text-base font-medium text-ivory">{title}</p>
            <p className="mt-2 text-sm text-muted leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
