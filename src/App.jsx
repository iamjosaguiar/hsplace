import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { useRevealAll } from './hooks/useReveal'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import GalleryPage from './pages/GalleryPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import HairExtensionsPage from './pages/services/HairExtensionsPage'
import HairColourPage from './pages/services/HairColourPage'
import CutStylingPage from './pages/services/CutStylingPage'
import BacchusMarshPage from './pages/areas/BacchusMarshPage'
import CarolineSpringsPage from './pages/areas/CarolineSpringsPage'
import NotFoundPage from './pages/NotFoundPage'

function Layout() {
  useRevealAll()

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/hair-extensions" element={<HairExtensionsPage />} />
          <Route path="/services/hair-colour" element={<HairColourPage />} />
          <Route path="/services/cut-styling" element={<CutStylingPage />} />
          <Route path="/areas/bacchus-marsh" element={<BacchusMarshPage />} />
          <Route path="/areas/caroline-springs" element={<CarolineSpringsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </HelmetProvider>
  )
}
