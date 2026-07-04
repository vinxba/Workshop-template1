import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MapPin, Phone, Clock, ChevronDown, Menu, X } from 'lucide-react'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [pagesOpen, setPagesOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path: string) => location.pathname === path

  const navLinkClass = (path: string) =>
    `text-sm font-medium transition-colors hover:text-gold ${
      isActive(path) ? 'text-gold' : 'text-white'
    }`

  const closeServicesMenu = () => setServicesOpen(false)
  const toggleServicesMenu = () => setServicesOpen((prev) => !prev)

  const handleServicesNavigation = () => {
    closeServicesMenu()

    if (location.pathname === '/services') {
      const target = document.getElementById('services-list')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }

    navigate('/services#services-list')
  }

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-navy-lighter border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between text-xs text-gray-400 gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold" />
              99 Rowing St., Big City, PKU12345
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-gold" />
              For Emergency : +123-456-7890
            </span>
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="text-gold">✦</span>
              Discount 25% for every service
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gold" />
              08:00AM - 17:00PM
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="bg-navy/95 backdrop-blur-sm sticky top-0 z-50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-navy" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
              </svg>
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              TRAV<span className="text-gold">ICE</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/" className={navLinkClass('/')}>HOMEPAGE</Link>
            <Link to="/about" className={navLinkClass('/about')}>ABOUT US</Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={closeServicesMenu}
            >
              <button
                type="button"
                onClick={handleServicesNavigation}
                className="flex items-center gap-1 text-sm font-medium text-white hover:text-gold transition-colors"
              >
                SERVICES <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-navy-light border border-white/10 rounded-lg shadow-xl py-2 z-50">
                  <Link to="/services#services-list" onClick={closeServicesMenu} className="block px-4 py-2 text-sm text-gray-300 hover:text-gold hover:bg-white/5 transition-colors">Exterior Detailing</Link>
                  <Link to="/services#services-list" onClick={closeServicesMenu} className="block px-4 py-2 text-sm text-gray-300 hover:text-gold hover:bg-white/5 transition-colors">Interior Detailing</Link>
                  <Link to="/services#services-list" onClick={closeServicesMenu} className="block px-4 py-2 text-sm text-gray-300 hover:text-gold hover:bg-white/5 transition-colors">Paint Correction</Link>
                  <Link to="/services#services-list" onClick={closeServicesMenu} className="block px-4 py-2 text-sm text-gray-300 hover:text-gold hover:bg-white/5 transition-colors">Engine Diagnostics</Link>
                  <Link to="/services#services-list" onClick={closeServicesMenu} className="block px-4 py-2 text-sm text-gray-300 hover:text-gold hover:bg-white/5 transition-colors">Electrical Repairs</Link>
                  <Link to="/services#services-list" onClick={closeServicesMenu} className="block px-4 py-2 text-sm text-gray-300 hover:text-gold hover:bg-white/5 transition-colors">Suspension & Brake</Link>
                </div>
              )}
            </div>

            <Link to="/appointment" className={navLinkClass('/appointment')}>APPOINTMENT</Link>
            <Link to="/contact" className={navLinkClass('/contact')}>CONTACT US</Link>
          </nav>

          {/* Social Icons */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="#" className="w-8 h-8 bg-gold/20 rounded flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
            <a href="#" className="w-8 h-8 bg-gold/20 rounded flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
            </a>
            <a href="#" className="w-8 h-8 bg-gold/20 rounded flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-navy-light border-t border-white/10 px-4 py-4 space-y-3">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-white hover:text-gold">HOMEPAGE</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-white hover:text-gold">ABOUT US</Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                handleServicesNavigation()
              }}
              className="block text-sm font-medium text-white hover:text-gold"
            >
              SERVICES
            </button>
            <Link to="/appointment" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-white hover:text-gold">APPOINTMENT</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-white hover:text-gold">CONTACT US</Link>
          </div>
        )}
      </div>
    </header>
  )
}
