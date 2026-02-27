import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import ArtRedirect from './pages/ArtRedirect'
import EventsPage from './pages/EventsPage'
import CivicPage from './pages/CivicPage'
import MissionPage from './pages/MissionPage'
import DonatePage from './pages/DonatePage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <Routes key={location.pathname} location={location}>
      <Route path="/" element={<Home />} />
      <Route path="/art" element={<ArtRedirect />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/civic" element={<CivicPage />} />
      <Route path="/mission" element={<MissionPage />} />
      <Route path="/donate" element={<DonatePage />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
