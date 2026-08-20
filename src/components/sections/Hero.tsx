import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import SearchBar from '@/components/ui/SearchBar'

// Agent avatars shown as social proof under the CTA — same pattern as the
// reference ("A gallery of people you've worked with").
const agentAvatars = [
  'https://i.pravatar.cc/128?img=12',
  'https://i.pravatar.cc/128?img=47',
  'https://i.pravatar.cc/128?img=33',
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-dusk-gradient pt-16 pb-24 md:pt-24 md:pb-32">
      {/* signature element: Minar-e-Pakistan silhouette anchoring the gradient to Lahore */}
      <svg
        aria-hidden
        viewBox="0 0 1200 200"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-[0.07]"
      >
        <path
          d="M0 200V140L120 138V110L150 60L180 110V138L600 136L610 40L600 0L590 40L600 100L610 138L1050 140V160L1200 158V200Z"
          fill="url(#skylineGradient)"
        />
        <defs>
          <linearGradient id="skylineGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8B65A" />
            <stop offset="100%" stopColor="#6C4FF6" />
          </linearGradient>
        </defs>
      </svg>

      <div className="container-page relative flex flex-col items-center text-center">
        <Link
          to="/buy"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-muted hover:text-ivory transition-colors"
        >
          Browse verified Lahore listings
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        <h1 className="mt-8 max-w-3xl text-4xl md:text-6xl font-medium leading-[1.08] text-ivory">
          Find Your Next Address in{' '}
          <span className="bg-gradient-to-r from-brand-300 to-gold bg-clip-text text-transparent">
            Lahore
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base md:text-lg text-muted leading-relaxed">
          Verified listings across DHA, Bahria Town, Gulberg and Johar Town —
          with agents who know every phase and every price per marla.
        </p>

        <div className="mt-10 w-full max-w-2xl">
          <SearchBar />
        </div>

        <div className="mt-10 flex items-center gap-3">
          <div className="flex -space-x-3">
            {agentAvatars.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                className="h-9 w-9 rounded-full border-2 border-ink object-cover"
              />
            ))}
          </div>
          <Badge tone="brand">120+ properties closed this year</Badge>
        </div>
      </div>
    </section>
  )
}
