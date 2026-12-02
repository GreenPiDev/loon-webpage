import { useLang } from '../i18n'
import { useTitle } from '../lib/useTitle'
import { ContactList } from '../components/ContactList'
import { Reveal, SplitReveal } from '../components/Reveal'
import { Visual } from '../components/Visual'
import { pagePhotos } from '../data/media'
import './ContactPage.css'

/** Daima iletişim sayfası: solda bilgiler, sağda tam yükseklik görsel ve büyük başlık. */
export default function ContactPage() {
  const { t } = useLang()
  useTitle(t('contactPage.title'))

  return (
    <div className="contactp">
      <div className="contactp__media">
        <Visual hue={14} seed={9} photo={pagePhotos.contact} sizes="(min-width: 900px) 50vw, 100vw" className="contactp__visual visual--dim" />
        <SplitReveal as="h1" className="contactp__title" type="chars" immediate>
          {t('contactPage.title')}
        </SplitReveal>
      </div>
      <div className="contactp__info">
        <Reveal as="p" className="contactp__intro" immediate delay={0.3}>
          {t('contactPage.intro')}
        </Reveal>
        <ContactList />
      </div>
    </div>
  )
}
