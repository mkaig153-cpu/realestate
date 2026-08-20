import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Home } from 'lucide-react'
import Button from '@/components/ui/Button'

const links = [
  { label: 'Buy', href: '/buy' },
  { label: 'Rent', href: '/rent' },
  { label: 'Areas', href: '/areas' },
  { label: 'Agents', href: '/agents' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-4 z-50 container-page">
      <nav className="flex items-center justify-between rounded-full border border-white/10 bg-surface/70 backdrop-blur px-4 py-2.5 md:px-5">
        <Link to="/" className="flex items-center gap-2 text-ivory font-display text-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500">
            <Home className="h-4 w-4" />
          </span>
          Lahore Estates
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <NavLink
                to={link.href}
                className={({ isActive }) =>
                  `text-sm transition-colors ${isActive ? 'text-ivory' : 'text-muted hover:text-ivory'}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+9242111000111">
            <Button variant="ghost" size="md">
              Call Us
            </Button>
          </a>
          <Link to="/contact">
            <Button variant="inverse" size="md">
              List a Property
            </Button>
          </Link>
        </div>

        <button
          className="md:hidden text-ivory"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden mt-2 rounded-2xl border border-white/10 bg-surface p-4 flex flex-col gap-3">
          {links.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              onClick={() => setOpen(false)}
              className="text-sm text-ivory"
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)}>
            <Button variant="inverse" size="md" className="w-full mt-2">
              List a Property
            </Button>
          </Link>
        </div>
      )}
    </header>
  )
}
