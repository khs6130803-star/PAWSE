import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AnimalDetail from './pages/AnimalDetail.jsx'
import RescueDetail from './pages/RescueDetail.jsx'
import AdoptPage from './pages/AdoptPage.jsx'
import FindPage from './pages/FindPage.jsx'
import VolunteerPage from './pages/VolunteerPage.jsx'
import DonatePage from './pages/DonatePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ReportPage from './pages/ReportPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import FeedbackWidget from './components/FeedbackWidget.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Footer from './components/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/adopt" element={<AdoptPage />} />
        <Route path="/find" element={<FindPage />} />
        <Route path="/volunteer" element={<VolunteerPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/animal/:lossNo" element={<AnimalDetail />} />
        <Route path="/rescue/:desertionNo" element={<RescueDetail />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <ScrollToTop />
      <Footer />
      <FeedbackWidget />
    </BrowserRouter>
  </StrictMode>,
)
