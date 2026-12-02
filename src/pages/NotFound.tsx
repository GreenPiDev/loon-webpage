import { useLang } from '../i18n'
import { useTitle } from '../lib/useTitle'
import { Button } from '../components/Button'
import { Reveal, SplitReveal } from '../components/Reveal'

export default function NotFound() {
  const { t, path } = useLang()
  useTitle(t('notFound.title'))
  return (
    <section
      className="wrap"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        gap: '2rem',
        paddingBlock: 'calc(var(--header-h) + 4rem) 4rem',
      }}
    >
      <SplitReveal as="h1" type="chars" immediate style={{ fontSize: 'var(--fs-mega)', lineHeight: 0.85, letterSpacing: '-0.07em', fontWeight: 600 }}>
        404
      </SplitReveal>
      <Reveal immediate delay={0.3} stagger={0.08} style={{ display: 'grid', gap: '1.25rem', justifyItems: 'start' }}>
        <p className="lead">{t('notFound.title')}</p>
        <p className="mute">{t('notFound.text')}</p>
        <Button to={path('')}>{t('notFound.home')}</Button>
      </Reveal>
    </section>
  )
}
