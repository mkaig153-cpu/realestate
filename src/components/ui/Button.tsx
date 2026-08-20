import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'inverse' | 'ghost'
type Size = 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  icon?: ReactNode
}

const variantStyles: Record<Variant, string> = {
  // solid brand-violet — the "Get Started" style action
  primary:
    'bg-brand-500 text-ivory hover:bg-brand-600 shadow-glow',
  // white pill on dark — the nav "Get Started" style
  inverse: 'bg-ivory text-ink hover:bg-white',
  // outlined / low-emphasis — the "Learn More" style
  ghost:
    'bg-white/5 text-ivory border border-white/15 hover:bg-white/10',
}

const sizeStyles: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...rest}
    >
      {children}
      {icon}
    </button>
  )
}
