import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-3xl md:text-4xl font-medium text-ivory">Page not found</h1>
      <p className="mt-3 text-muted">That URL isn’t part of Lahore Estates.</p>
      <Link to="/" className="mt-8 inline-block">
        <Button>Back to home</Button>
      </Link>
    </section>
  )
}
