import { useNavigate, useLocation } from 'react-router-dom'
import { Phone, MapPin, Mail, ArrowRight, Scale } from 'lucide-react'

const practiceAreas = [
  'Family Cases', 'Civil Cases', 'Rental Cases', 'Mediation & ADR',
  'Legal Documentation', 'Registration Matters', 'NADRA Services',
  'High & Supreme Court',
]

export default function Footer() {
  const navigate = useNavigate()
  const location = useLocation()

  const goSection = (hash) => {
    if (location.pathname !== '/') {
      navigate('/' + hash)
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToContact = () => goSection('#contact')

  return (
    <footer className="bg-navy-darkest">

      {/* CTA band */}
      <div className="bg-navy-deep border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-white">
              Need legal guidance you can trust?
            </h2>
            <p className="font-inter text-[16px] text-white/70 mt-3">
              Book a free, confidential consultation today.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <a
              href="tel:+923222664718"
              className="inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-hover text-white font-inter font-medium text-[15px] px-7 py-4 transition-colors duration-200"
              style={{ borderRadius: '6px' }}
            >
              <Phone size={16} aria-hidden="true" />
              Call 0322-2664718
            </a>
            <button
              onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2.5 bg-transparent text-white font-inter font-medium text-[15px] px-7 py-4 border border-white/30 hover:border-white transition-colors duration-200"
              style={{ borderRadius: '6px' }}
            >
              Send Message
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-12 grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-12">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0"
              style={{ borderRadius: '8px' }}
            >
              <Scale size={22} className="text-gold" aria-hidden="true" />
            </div>
            <div>
              <p className="font-playfair font-bold text-xl text-white leading-tight">
                Munawar Hussain
              </p>
              <p className="font-inter font-medium text-[11px] text-gold uppercase tracking-[0.22em] mt-0.5">
                Advocate High Court
              </p>
            </div>
          </div>

          <p className="font-inter text-[15px] text-white/70 leading-relaxed mt-6 max-w-md">
            Professional legal services with integrity, commitment and excellence.
            Serving clients across Pakistan with over two decades of courtroom experience.
          </p>

          <p
            dir="rtl"
            lang="ur"
            className="text-[20px] text-white/90 mt-6 text-center md:text-left leading-loose"
            style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
          >
            انصاف، دیانت اور عزم کے ساتھ
          </p>
        </div>

        {/* Practice Areas */}
        <div>
          <p className="font-playfair font-semibold text-[17px] text-white mb-6">
            Practice Areas
          </p>
          <ul className="space-y-3">
            {practiceAreas.map((area) => (
              <li key={area} className="font-inter text-[14px] text-white/65">{area}</li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="font-playfair font-semibold text-[17px] text-white mb-6">
            Contact
          </p>
          <ul className="space-y-4">
            <li>
              <a href="tel:+923222664718" className="flex items-center gap-3 group">
                <Phone size={16} className="text-gold shrink-0" aria-hidden="true" />
                <span className="font-inter text-[14px] text-white/65 group-hover:text-white transition-colors duration-200">
                  0322-2664718
                </span>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-gold shrink-0" aria-hidden="true" />
              <span className="font-inter text-[14px] text-white/65">
                Gulshan Iqbal, Karachi, Pakistan
              </span>
            </li>
            <li>
              <a href="mailto:info@bestlawyerspakistan.site" className="flex items-center gap-3 group">
                <Mail size={16} className="text-gold shrink-0" aria-hidden="true" />
                <span className="font-inter text-[14px] text-white/65 group-hover:text-white transition-colors duration-200">
                  info@bestlawyerspakistan.site
                </span>
              </a>
            </li>
          </ul>

          <a
            href="https://wa.me/923222664718"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1DA851] text-white font-inter font-medium text-[14px] px-5 py-3 mt-7 transition-colors duration-200"
            style={{ borderRadius: '6px' }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.535 5.858L.057 23.999l6.304-1.654A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-4.99-1.366l-.358-.212-3.742.981.999-3.648-.233-.374A9.796 9.796 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
            </svg>
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-inter text-[13px] text-white/40">
            © 2026 Munawar Hussain, Advocate High Court. All rights reserved.
          </p>
          <p className="font-inter text-[13px] text-white/40">
            BestLawyersPakistan.site
          </p>
        </div>
      </div>
    </footer>
  )
}
