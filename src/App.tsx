import { useEffect } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom'
import i18n, { detectLang, isLang, rememberLang } from './i18n'
import { SmoothScroll } from './providers/SmoothScroll'
import { TransitionProvider } from './providers/Transition'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { LoonCompanion } from './components/LoonCompanion'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import SectorsPage from './pages/SectorsPage'
import SectorPage from './pages/SectorPage'
import BrandPage from './pages/BrandPage'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'

/**
 * Kuşun eşlik ettiği uzun sayfalar: ana sayfa, hakkımızda, tüm sektörler, sektör detayı.
 * Kısa sayfalarda (iletişim, marka, 404) kaydırma mesafesi az olduğu için kapalı.
 */
const LOON_ROUTES = /^\/(tr|en)(\/(about|sectors(\/[^/]+)?))?\/?$/

/** URL'deki dil önekini i18n ve <html lang> ile eşitler. */
function LangLayout() {
  const { lang } = useParams()
  const { pathname } = useLocation()
  const valid = isLang(lang)

  // Render sırasında eşitle: ilk çizimde doğru dil görünsün
  if (valid && i18n.language !== lang) i18n.changeLanguage(lang)

  useEffect(() => {
    if (!valid) return
    document.documentElement.lang = lang
    rememberLang(lang)
  }, [lang, valid])

  if (!valid) return <Navigate to={`/${detectLang()}`} replace />

  return (
    <>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <LoonCompanion enabled={LOON_ROUTES.test(pathname)} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <TransitionProvider>
          <Routes>
            <Route path="/" element={<Navigate to={`/${detectLang()}`} replace />} />
            <Route path="/:lang" element={<LangLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="sectors" element={<SectorsPage />} />
              <Route path="sectors/:slug" element={<SectorPage />} />
              <Route path="brands/:slug" element={<BrandPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
          <Cursor />
          <div className="grain" aria-hidden="true" />
        </TransitionProvider>
      </SmoothScroll>
    </BrowserRouter>
  )
}
