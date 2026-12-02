/**
 * Logodaki "O" içindeki dalgıç kuşu ve dalgalar.
 * TODO(LOON): Resmi logo SVG'si gelince bu yolları onunla değiştir.
 */
type Props = {
  className?: string
  ring?: boolean
  strokeWidth?: number
  title?: string
}

export function LoonMark({ className, ring = false, strokeWidth = 2.4, title }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {ring && <circle data-ring cx="50" cy="50" r="46" />}
      {/* baş + gaga + sırt */}
      <path data-bird d="M7 31 L31 27.5 C37 17 52 13.5 62 20 C70 25.5 74 35 75.5 47 C76.5 55 75 62 72 67" />
      {/* boyun önü */}
      <path data-bird d="M31 27.5 C41 32.5 52 34 59.5 40.5 C65 45.5 67 52 66.5 59" />
      {/* göz */}
      <circle data-bird cx="44" cy="23.5" r="1.2" fill="currentColor" stroke="none" />
      {/* dalgalar */}
      <path data-wave d="M17 70 C31 61 46 63.5 58 67.5 C70 71.5 81 70 91 61" />
      <path data-wave d="M23 80 C36 74 50 76.5 62 79.5 C73 82 82 80 88 74.5" />
    </svg>
  )
}
