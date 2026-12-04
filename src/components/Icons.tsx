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

/** E-posta zarfı (sosyal medya ikonlarıyla aynı ölçü ve çizgi kalınlığı) */
export const MailIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="2.75" y="5" width="18.5" height="14" />
    <path d="m3 5.5 9 7 9-7" />
  </svg>
)

/** Sosyal medya platform logoları (tek renk, currentColor) */
const socialPaths = {
  instagram: (
    <>
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" />
    </>
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"
    />
  ),
} as const

export const SocialIcon = ({ id, className }: P & { id: keyof typeof socialPaths }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    {socialPaths[id]}
  </svg>
)
