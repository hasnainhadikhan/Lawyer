import { ArrowRight, ShieldCheck, Award, Scale } from 'lucide-react'

const trustPoints = [
  { icon: Award, label: '30+ Years Experience' },
  { icon: Scale, label: '500+ Cases Handled' },
  { icon: ShieldCheck, label: 'Pakistan Bar Council' },
]

export default function Hero() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative min-h-screen bg-navy-deep overflow-hidden flex items-center px-6 pt-32 pb-48"
      aria-label="Hero section"
    >
      {/* Background image — visible on all screens */}
      <div
        className="absolute inset-0 bg-no-repeat bg-cover pointer-events-none select-none opacity-25 md:opacity-40"
        style={{
          backgroundImage: "url('/hero-bg.png')",
          backgroundPosition: 'right top',
        }}
        aria-hidden="true"
      />
      {/* Readability overlay — darkens the left side behind the text */}
      <div className="absolute inset-0 bg-navy-deep/30 md:bg-transparent pointer-events-none" aria-hidden="true" />

      {/* Vertical gold banner */}
      <div className="absolute inset-y-0 left-[45%] w-24 lg:w-32 bg-gold/90 hidden lg:block z-[4]" />

      {/* Circular "serving clients since" badge */}
      <div className="absolute left-[45%] top-[45%] -ml-10 lg:-ml-12 hidden lg:block z-[6]">
        <svg viewBox="0 0 130 130" className="w-28 h-28 lg:w-32 lg:h-32" aria-hidden="true">
          <defs>
            <path
              id="badge-circle"
              d="M65,65 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0"
            />
          </defs>
          <circle cx="65" cy="65" r="62" fill="rgba(11,27,51,0.6)" />
          <text fill="#FFFFFF" fontSize="10" letterSpacing="3" fontFamily="Roboto, sans-serif">
            <textPath href="#badge-circle">SERVING CLIENTS SINCE · KARACHI ·</textPath>
          </text>
          <text
            x="65" y="71" textAnchor="middle" fill="#FFFFFF"
            fontSize="18" fontFamily="'Google Sans Flex', Roboto, sans-serif" fontWeight="600"
          >
            1995
          </text>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full ">
        <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">

          {/* Eyebrow */}
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-7">
            <span className="block w-12 h-[2px] bg-gold" aria-hidden="true" />
            <p className="font-inter font-medium text-[12px] text-gold uppercase tracking-[0.22em]">
              Advocate High Court — Karachi
            </p>
          </div>

          {/* Headline */}
          <h1 className="font-playfair text-white text-[42px] md:text-[56px] lg:text-[64px] leading-[1.08] tracking-[-0.01em]">
            We provide
            <br />
            the best possible
            <br />
            <em className="font-semibold">Legal Services</em>
            <br />
            <em className="font-semibold">in Pakistan</em>
          </h1>

          {/* Sub-text */}
          <p className="font-inter text-[16px] md:text-[17px] text-white/75 leading-[1.8] max-w-[480px] mx-auto lg:mx-0 mt-7">
            Resolving family, civil, rental and corporate matters through
            dedicated representation, mediation and three decades of
            courtroom experience.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-10">
            <button
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-hover text-white font-inter font-semibold text-[15px] px-9 py-4 transition-colors duration-200 shadow-lg"
              style={{ borderRadius: '6px' }}
            >
              Free Consultation
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <button
              onClick={() => scrollTo('#services')}
              className="inline-flex items-center justify-center bg-transparent text-white font-inter font-medium text-[15px] px-9 py-4 border border-white/35 hover:border-gold hover:text-gold transition-colors duration-200"
              style={{ borderRadius: '6px' }}
            >
              Explore Our Services
            </button>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-7 gap-y-3 mt-12">
            {trustPoints.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <Icon size={16} className="text-gold shrink-0" aria-hidden="true" />
                <span className="font-inter text-[13px] text-white/65">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Angled white divider */}
      <div className="absolute bottom-0 left-0 right-0 z-[5]">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-[90px] md:h-[110px]"
        >
          <polygon points="0,110 0,48 600,0 1440,72 1440,110" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  )
}
