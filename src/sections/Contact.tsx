import { useLang } from '../i18n'
import { ContactList } from '../components/ContactList'
import { SplitReveal } from '../components/Reveal'
import './Contact.css'

export function Contact() {
  const { t } = useLang()
  return (
    <section className="contact section" id="contact">
      <div className="grid4">
        <SplitReveal as="h2" className="label col-label">
          {t('contact.label')}
        </SplitReveal>
        <div className="col-wide contact__body">
          <SplitReveal as="p" className="contact__title">
            {t('contact.title')}
          </SplitReveal>
          <ContactList className="contact__list" />
        </div>
      </div>
    </section>
  )
}
