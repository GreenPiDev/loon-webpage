import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { useTransition } from '../providers/Transition'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string
  /** Üzerine gelince imleçte görünen etiket (ör. "Keşfet") */
  cursor?: string
  onNavigate?: () => void
}

/** Perde geçişli iç link. Ctrl/Cmd tıklaması yeni sekmede açar. */
export function TLink({ to, cursor, onNavigate, onClick, children, ...rest }: Props) {
  const { go } = useTransition()

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    onNavigate?.()
    go(to)
  }

  return (
    <a href={to} onClick={handle} data-cursor-label={cursor} {...rest}>
      {children}
    </a>
  )
}
