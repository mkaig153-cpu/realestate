import { FormEvent, useState } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'

export default function ContactSection() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="container-page py-20 md:py-28 grid gap-12 md:grid-cols-2">
      <div>
        <SectionHeading
          eyebrow="Get in touch"
          title="Visit our office or send a message"
          description="We're based in Gulberg and cover every major sector of Lahore."
        />

        <ul className="mt-8 space-y-4">
          <li className="flex items-start gap-3 text-sm text-muted">
            <MapPin className="h-4 w-4 mt-0.5 text-brand-300" />
            Suite 4, Main Boulevard, Gulberg III, Lahore
          </li>
          <li className="flex items-center gap-3 text-sm text-muted">
            <Phone className="h-4 w-4 text-brand-300" />
            +92 42 111 000 111
          </li>
          <li className="flex items-center gap-3 text-sm text-muted">
            <Mail className="h-4 w-4 text-brand-300" />
            hello@lahoreestates.pk
          </li>
        </ul>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl2 border border-line bg-surface p-6 space-y-4"
      >
        <input
          type="text"
          placeholder="Full name"
          className="w-full rounded-lg bg-surfaceAlt border border-line px-4 py-3 text-sm text-ivory placeholder:text-muted/70 focus:border-brand-500 outline-none"
        />
        <input
          type="tel"
          placeholder="Phone number"
          className="w-full rounded-lg bg-surfaceAlt border border-line px-4 py-3 text-sm text-ivory placeholder:text-muted/70 focus:border-brand-500 outline-none"
        />
        <textarea
          placeholder="Tell us what you're looking for"
          rows={4}
          className="w-full rounded-lg bg-surfaceAlt border border-line px-4 py-3 text-sm text-ivory placeholder:text-muted/70 focus:border-brand-500 outline-none resize-none"
        />
        <Button type="submit" className="w-full" disabled={sent}>
          {sent ? 'Message sent — we will call you back' : 'Send message'}
        </Button>
      </form>
    </section>
  )
}
