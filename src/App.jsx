import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ListingsPage from './pages/ListingsPage'
import PropertyPage from './pages/PropertyPage'
import BecomeAHostPage from './pages/BecomeAHostPage'

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/"               element={<HomePage />} />
          <Route path="/listings"       element={<ListingsPage />} />
          <Route path="/property/:id"   element={<PropertyPage />} />
          <Route path="/become-a-host"  element={<BecomeAHostPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
