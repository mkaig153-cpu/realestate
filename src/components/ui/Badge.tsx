import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: ReactNode
  tone?: 'brand' | 'gold' | 'neutral'
  className?: string
}

const toneStyles: Record<NonNullable<BadgeProps['tone']>, string> = {
  brand: 'bg-brand-500/15 text-brand-300 border-brand-500/30',
  gold: 'bg-gold/10 text-gold border-gold/30',
  neutral: 'bg-white/5 text-muted border-white/10',
}

export default function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium',
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
