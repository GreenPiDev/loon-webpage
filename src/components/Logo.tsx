/**
 * LOON logosu (arka plansız, "dijital ajans" yazısı olmadan).
 * Koyu zeminde `light` (beyaz), açık zeminde `dark` (siyah) kullanılır.
 * Boyut CSS'te yükseklikle verilir; genişlik orana göre gelir.
 */
const SRC = {
  light: '/loon-logo-white.webp',
  dark: '/loon-logo-black.webp',
} as const

type Props = {
  tone: keyof typeof SRC
  className?: string
  /** Logo bir bağlantının içindeyse ve bağlantının kendi etiketi varsa boş bırak */
  alt?: string
}

export function Logo({ tone, className, alt = '' }: Props) {
  return (
    <img
      className={className}
      src={SRC[tone]}
      width={591}
      height={169}
      alt={alt}
      draggable={false}
      decoding="async"
    />
  )
}
