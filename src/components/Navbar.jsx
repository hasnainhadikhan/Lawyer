import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, Scale, Phone, Mail } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Home', hash: '#home' },
    { label: 'About', hash: '#about' },
    { label: 'Services', page: '/services' },
    { label: 'Contact', hash: '#contact' },
  ]

  const handleNav = (link) => {
    setMenuOpen(false)
    if (link.page) {
      navigate(link.page)
      return
    }
    if (location.pathname !== '/') {
      navigate('/' + link.hash)
    } else {
      document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-navy-deep border-b border-white/[0.08] transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-6">

        {/* Brand */}
        <button onClick={() => handleNav({ hash: '#home' })} className="flex items-center gap-3 shrink-0 text-left">
          <div className="w-10 h-10 rounded-full border border-gold/60 bg-gold/10 flex items-center justify-center">
            <Scale size={18} className="text-gold" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-3">
            <p className="font-playfair font-bold text-[22px] text-white leading-none">
              Munawar Hussain
            </p>
            <span className="hidden sm:block w-px h-7 bg-white/20" />
            <p className="hidden sm:block font-inter font-medium text-[9.5px] text-white/60 uppercase tracking-[0.2em] leading-[1.5] max-w-[90px]">
              Advocate High Court
            </p>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => handleNav(l)}
              className={`font-inter font-medium text-sm transition-colors duration-200 ${
                l.page && location.pathname === l.page
                  ? 'text-gold'
                  : 'text-white/80 hover:text-gold'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* Right — contact + CTA */}
        <div className="hidden lg:flex items-center gap-6 shrink-0">
          <a
            href="mailto:info@bestlawyerspakistan.site"
            className="hidden xl:flex items-center gap-2 font-inter text-[13px] text-white/70 hover:text-white transition-colors duration-200"
          >
            <Mail size={14} className="text-gold" aria-hidden="true" />
            info@bestlawyerspakistan.site
          </a>
          <a
            href="tel:+923222664718"
            className="flex items-center gap-2 font-inter text-[13px] text-white/70 hover:text-white transition-colors duration-200"
          >
            <Phone size={14} className="text-gold" aria-hidden="true" />
            0322-2664718
          </a>
          <button
            onClick={() => handleNav({ hash: '#contact' })}
            className="bg-gold hover:bg-gold-hover text-white font-inter font-medium text-[13px] px-5 py-2.5 transition-colors duration-200"
            style={{ borderRadius: '6px' }}
          >
            Free Consultation
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-white p-2.5 -m-2.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-navy-deep border-t border-white/[0.08] px-6 py-4 flex flex-col gap-2">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => handleNav(l)}
              className="font-inter font-medium text-base text-white/85 hover:text-gold text-left py-2.5"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => handleNav({ hash: '#contact' })}
            className="bg-gold hover:bg-gold-hover text-white font-inter font-medium text-[14px] px-5 py-3 mt-2 transition-colors duration-200 text-center"
            style={{ borderRadius: '6px' }}
          >
            Free Consultation
          </button>
        </div>
      )}
    </header>
  )
}
