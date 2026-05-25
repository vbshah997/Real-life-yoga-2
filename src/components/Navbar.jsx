import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import Logo from './Logo'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Branches', to: '/branches' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false); window.scrollTo(0, 0) }, [location.pathname])

  return (
    <>
      {/* Top info bar */}
      <div className="bg-maroon text-cream py-2 text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span>📍 4 Branches in Surat</span>
            <span>⭐ 5-Star Rated · 1000+ Members</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+919979982229" className="hover:text-gold-light transition-colors flex items-center gap-1">
              <Phone size={11} /> +91 99799 82229
            </a>
            <a href="https://wa.me/919979982229" target="_blank" rel="noopener noreferrer" className="hover:text-green-300 transition-colors">
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>

      <nav
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-md py-2'
            : 'bg-cream-light py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <Logo size={scrolled ? 50 : 58} />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 rounded-full ${
                    isActive
                      ? 'text-maroon bg-gold/10'
                      : 'text-charcoal hover:text-maroon hover:bg-gold/5'
                  }`}
                >
                  {link.label}
                  {isActive && <span className="block h-0.5 bg-gold mt-1 mx-auto w-6 rounded-full" />}
                </Link>
              )
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => navigate('/contact')}
              className="bg-maroon hover:bg-maroon-dark text-cream font-semibold text-sm px-6 py-2.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Book Free Trial →
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-maroon p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ${menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-cream-light border-t border-gold/20 px-4 py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={`text-charcoal text-lg font-display py-3 px-4 rounded-lg ${
                  location.pathname === link.to ? 'bg-gold/10 text-maroon' : 'hover:bg-gold/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="gold-line my-3" />
            <button
              onClick={() => navigate('/contact')}
              className="bg-maroon text-cream font-semibold py-3 rounded-full text-center"
            >
              📅 Book FREE Trial
            </button>
            <a href="tel:+919979982229" className="text-maroon text-center text-sm py-2">
              📞 Call: 99799 82229
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-cream-light shadow-2xl border-t border-gold/20 flex">
        <a href="tel:+919979982229" className="flex-1 flex flex-col items-center justify-center py-3 text-maroon">
          <Phone size={18} />
          <span className="text-xs mt-1 font-medium">Call</span>
        </a>
        <a href="https://wa.me/919979982229" target="_blank" rel="noopener noreferrer" className="flex-1 flex flex-col items-center justify-center py-3 text-green-600">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          <span className="text-xs mt-1 font-medium">WhatsApp</span>
        </a>
        <Link to="/contact" className="flex-1 flex flex-col items-center justify-center py-3 bg-maroon text-cream font-semibold">
          <span className="text-lg">🧘</span>
          <span className="text-xs mt-0.5">Book Free</span>
        </Link>
      </div>
    </>
  )
}
