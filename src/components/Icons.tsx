type P = { className?: string }

export const ArrowRight = ({ className }: P) => (
  <svg className={className} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    <path d="M1 6h10M6.5 1.5 11 6l-4.5 4.5" />
  </svg>
)

export const ArrowUpRight = ({ className }: P) => (
  <svg className={className} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    <path d="M2.5 9.5 9.5 2.5M3.5 2.5h6v6" />
  </svg>
)
