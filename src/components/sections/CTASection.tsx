import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'

export default function CTASection() {
  return (
    <section className="container-page py-20 md:py-28">
      <div className="relative overflow-hidden rounded-xl2 border border-line bg-dusk-gradient px-8 py-16 text-center md:px-16">
        <h2 className="text-3xl md:text-4xl font-medium text-ivory max-w-xl mx-auto leading-tight">
          Thinking of selling or renting out your property?
        </h2>
        <p className="mt-4 text-muted max-w-md mx-auto">
          Get a free valuation from an agent who covers your area — usually within one business day.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link to="/contact">
            <Button variant="primary" size="lg">
              Get a free valuation
            </Button>
          </Link>
          <Link to="/agents">
            <Button variant="ghost" size="lg">
              Talk to an agent
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
