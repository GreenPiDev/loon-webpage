import { useLang } from '../i18n'
import { ContactList } from '../components/ContactList'
import { SplitReveal } from '../components/Reveal'
import './Contact.css'

export function Contact() {
  const { t } = useLang()
  return (
    <section className="contact section" id="contact">
      <div className="grid4 contact__grid">
        <SplitReveal as="h2" className="label col-label">
          {t('contact.label')}
        </SplitReveal>
        <SplitReveal as="p" className="lead-text col-main">
          {t('contact.title')}
        </SplitReveal>
        <ContactList className="col-wide contact__list" />
      </div>
    </section>
  )
}
