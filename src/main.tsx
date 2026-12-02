import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource/geist-mono/400.css'
import 'lenis/dist/lenis.css'
import './lib/gsap'
import './i18n'
import './styles/global.css'
import App from './App'

// Yenilemede her zaman en üstten başla
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
window.scrollTo(0, 0)
window.addEventListener('pagehide', () => window.scrollTo(0, 0))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
