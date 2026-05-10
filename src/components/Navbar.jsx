import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Search } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen]   = useState(false)
  const [scrolled,  setScrolled]  = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  // Change navbar background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const navBg = isHome
    ? scrolled
      ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-sand-100'
      : 'bg-transparent'
    : 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-sand-100'

  const textColor = (isHome && !scrolled) ? 'text-white' : 'text-earth-800'
  const logoColor = (isHome && !scrolled) ? 'text-white' : 'text-brand-600'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center shadow-md group-hover:bg-brand-600 transition-colors">
              <span className="font-display font-bold text-white text-sm">S</span>
            </div>
            <span className={`font-display font-semibold text-xl transition-colors ${logoColor}`}>
              Stay<span className="text-brand-500">SS</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/listings"
              className={`font-body text-sm font-medium hover:text-brand-500 transition-colors ${textColor}`}
            >
              Browse Stays
            </Link>
            <a
              href="#how-it-works"
              onClick={e => {
                if (!isHome) { navigate('/'); }
              }}
              className={`font-body text-sm font-medium hover:text-brand-500 transition-colors ${textColor}`}
            >
              How It Works
            </a>
            <Link
              to="/become-a-host"
              className={`font-body text-sm font-medium hover:text-brand-500 transition-colors ${textColor}`}
            >
              Become a Host
            </Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate('/listings')}
              className="flex items-center gap-2 btn-primary py-2 px-4 text-sm"
            >
              <Search size={14} />
              Find a Stay
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors ${textColor}`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-sand-100 shadow-lg animate-fadeIn">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
            <Link
              to="/listings"
              className="font-body text-earth-700 font-medium py-3 px-4 rounded-xl hover:bg-sand-50 transition-colors"
            >
              Browse Stays
            </Link>
            <Link
              to="/"
              className="font-body text-earth-700 font-medium py-3 px-4 rounded-xl hover:bg-sand-50 transition-colors"
            >
              How It Works
            </Link>
            <Link
              to="/become-a-host"
              className="font-body text-earth-700 font-medium py-3 px-4 rounded-xl hover:bg-sand-50 transition-colors"
            >
              Become a Host
            </Link>
            <div className="pt-2 border-t border-sand-100 mt-1">
              <button
                onClick={() => navigate('/listings')}
                className="btn-primary w-full justify-center flex items-center gap-2"
              >
                <Search size={15} />
                Find a Stay
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
