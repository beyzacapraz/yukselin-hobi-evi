import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import Home from './pages/Home'
import './styles/global.css'

// Admin paneli ziyaretçilere yüklenmesin diye ayrı paket olarak gelir
const Admin = lazy(() => import('./pages/Admin'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/admin/*"
            element={
              <Suspense fallback={null}>
                <Admin />
              </Suspense>
            }
          />
        </Routes>
      </BrowserRouter>
      {/* Ziyaret istatistikleri (Vercel Analytics). Admin paneli sayılmaz. */}
      <Analytics
        beforeSend={(event) => (new URL(event.url).pathname.startsWith('/admin') ? null : event)}
      />
    </MotionConfig>
  </StrictMode>,
)
