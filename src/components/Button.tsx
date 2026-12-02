import type { ReactNode } from 'react'
import { ArrowRight, ArrowUpRight } from './Icons'
import { TLink } from './TLink'

type Props = {
  children: ReactNode
  /** İç rota (TLink) */
  to?: string
  /** Dış link / mailto / tel */
  href?: string
  variant?: 'accent' | 'light' | 'ghost'
  className?: string
}

/** Daima tarzı köşesiz buton: metin yukarı kayıp yenisi alttan gelir, ok sağa kayar. */
export function Button({ children, to, href, variant = 'accent', className = '' }: Props) {
  const cls = `btn ${variant !== 'accent' ? `btn--${variant}` : ''} ${className}`
  const external = href && /^https?:/.test(href)
  const inner = (
    <>
      <span className="btn__label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {external ? <ArrowUpRight className="btn__arrow" /> : <ArrowRight className="btn__arrow" />}
    </>
  )
  if (to)
    return (
      <TLink to={to} className={cls}>
        {inner}
      </TLink>
    )
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {inner}
    </a>
  )
}
