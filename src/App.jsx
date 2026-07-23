import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import SiteLayout from './components/SiteLayout'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import LegalPage from './pages/LegalPage'
import PricingPage from './pages/PricingPage'
import SolutionsPage from './pages/SolutionsPage'

function App() {
  return (
    <>
      {/* Réinitialise le scroll en haut de page à chaque navigation */}
      <ScrollToTop />

      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/tarifs" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/mentions-legales"
            element={
              <LegalPage
                title="Mentions légales"
                intro="Template à compléter avec les informations légales de NotiFid."
              />
            }
          />
          <Route
            path="/rgpd"
            element={
              <LegalPage
                title="Politique RGPD"
                intro="Template à compléter avec votre politique de confidentialité et de traitement des données."
              />
            }
          />
          <Route
            path="/cgv"
            element={
              <LegalPage
                title="Conditions Générales de Vente (CGV)"
                intro="Template à compléter avec vos conditions commerciales."
              />
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App