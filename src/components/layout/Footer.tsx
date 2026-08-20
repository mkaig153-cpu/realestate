import { Link } from 'react-router-dom'
import { Home, Facebook, Instagram, Linkedin } from 'lucide-react'

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Buy', href: '/buy' },
      { label: 'Rent', href: '/rent' },
      { label: 'Areas', href: '/areas' },
      { label: 'Agents', href: '/agents' },
    ],
  },
  {
    title: 'Popular Areas',
    links: [
      { label: 'DHA Lahore', href: '/buy?area=DHA' },
      { label: 'Bahria Town', href: '/buy?area=Bahria%20Town' },
      { label: 'Gulberg', href: '/buy?area=Gulberg' },
      { label: 'Johar Town', href: '/buy?area=Johar%20Town' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/agents' },
      { label: 'Contact', href: '/contact' },
      { label: 'List a Property', href: '/contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="container-page py-16 grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2 text-ivory font-display text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500">
              <Home className="h-4 w-4" />
            </span>
            Lahore Estates
          </Link>
          <p className="mt-4 text-sm text-muted max-w-xs leading-relaxed">
            Trusted property advisory across Lahore — from DHA to Raiwind Road.
            Buying, selling, and renting made straightforward.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted hover:text-ivory hover:border-brand-500/50 transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-medium text-ivory">{col.title}</p>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted hover:text-ivory transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="container-page py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted">
          <p>© {new Date().getFullYear()} Lahore Estates. All rights reserved.</p>
          <p>Lahore, Punjab, Pakistan</p>
        </div>
      </div>
    </footer>
  )
}
