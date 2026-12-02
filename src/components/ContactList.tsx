import { useLang } from '../i18n'
import { site } from '../data/site'
import { ArrowUpRight } from './Icons'
import { Reveal } from './Reveal'
import './ContactList.css'

/** Daima iletişim sayfası tarzı: küçük etiket + büyükçe değer blokları. */
export function ContactList({ className = '' }: { className?: string }) {
  const { t, l } = useLang()
  return (
    <Reveal as="dl" className={`clist ${className}`} stagger={0.07} y={18}>
      <div className="clist__item">
        <dt>{t('contact.email')}</dt>
        <dd>
          <a href={`mailto:${site.email}`} className="ulink">
            {site.email} <ArrowUpRight />
          </a>
        </dd>
      </div>
      <div className="clist__item">
        <dt>{t('contact.phone')}</dt>
        <dd>
          <a href={site.phoneHref} className="ulink">
            {site.phone} <ArrowUpRight />
          </a>
        </dd>
      </div>
      <div className="clist__item">
        <dt>{t('contact.address')}</dt>
        <dd>
          <a href={site.mapHref} target="_blank" rel="noreferrer" className="ulink">
            {l(site.address)} <ArrowUpRight />
          </a>
        </dd>
      </div>
      <div className="clist__item">
        <dt>{t('contact.hours')}</dt>
        <dd>{l(site.hours)}</dd>
      </div>
      <div className="clist__item">
        <dt>{t('contact.social')}</dt>
        <dd className="clist__social">
          {site.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="ulink">
              {s.label} <ArrowUpRight />
            </a>
          ))}
        </dd>
      </div>
    </Reveal>
  )
}
