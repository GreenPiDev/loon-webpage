import { useLang } from '../i18n'
import { site } from '../data/site'
import { ArrowUpRight, SocialIcon } from './Icons'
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
          <a href={site.emailHref} className="ulink">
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
        <dd className="clist__offices">
          {site.offices.map((o) => (
            <p key={l(o.city)} className="clist__office">
              <span className="mono clist__city">{l(o.city)}</span>
              {o.address && o.mapHref ? (
                <a href={o.mapHref} target="_blank" rel="noreferrer" className="ulink">
                  {l(o.address)} <ArrowUpRight />
                </a>
              ) : (
                <span>{o.note && l(o.note)}</span>
              )}
            </p>
          ))}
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
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="ulink social-link"
              aria-label={`${s.label}: ${s.handle}`}
            >
              <SocialIcon id={s.id} className="social-icon" />
              {s.handle} <ArrowUpRight />
            </a>
          ))}
        </dd>
      </div>
    </Reveal>
  )
}
