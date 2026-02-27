import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ArtRedirect from './pages/ArtRedirect'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"    element={<Home />} />
        <Route path="/art" element={<ArtRedirect />} />
      </Routes>
    </BrowserRouter>
  )
}
