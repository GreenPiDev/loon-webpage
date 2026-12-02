import { useEffect } from 'react'
import { useLang } from '../i18n'

/** Sekme başlığını ve açıklamayı sayfaya göre ayarlar. */
export function useTitle(title?: string, description?: string) {
  const { t } = useLang()
  useEffect(() => {
    document.title = title ? `${title} — LOON®` : t('meta.title')
    const meta = document.querySelector('meta[name="description"]')
    meta?.setAttribute('content', description ?? t('meta.description'))
  }, [title, description, t])
}
