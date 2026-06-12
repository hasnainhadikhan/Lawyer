import { useState } from 'react'

export default function About() {
  const [photoMissing, setPhotoMissing] = useState(false)

  const scrollToContact = () =>
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="about" className="bg-surface min-h-screen flex items-center py-24 px-6" aria-label="About the advocate">
      <div className="max-w-5xl mx-auto w-full flex flex-col md:flex-row gap-12 items-center">

        {/* Portrait */}
        <div className="w-full md:w-2/5 shrink-0">
          <div className="relative w-full max-w-[340px] mx-auto">
            {/* Gold offset frame */}
            <div
              className="absolute -bottom-3 -right-3 w-full h-full border-2 border-gold pointer-events-none"
              style={{ borderRadius: '4px' }}
              aria-hidden="true"
            />

            {photoMissing ? (
              <div
                className="relative bg-navy-deep w-full flex flex-col items-center justify-center gap-5 py-16"
                style={{ borderRadius: '4px', aspectRatio: '3/4' }}
              >
                <div className="w-24 h-24 rounded-full border-2 border-gold flex items-center justify-center font-playfair font-bold text-3xl text-gold">
                  MH
                </div>
                <p className="font-playfair font-semibold text-xl text-white">Munawar Hussain</p>
                <p className="font-inter font-medium text-[11px] text-gold uppercase tracking-widest">
                  Advocate High Court
                </p>
              </div>
            ) : (
              <img
                src="/Munawar.png"
                alt="Munawar Hussain, Advocate High Court"
                className="relative w-full object-cover shadow-lg"
                style={{ borderRadius: '4px', aspectRatio: '3/4' }}
                onError={() => setPhotoMissing(true)}
              />
            )}
          </div>
        </div>

        {/* Text */}
        <div className="flex-1">
          <h2 className="font-playfair font-bold text-[30px] text-navy-deep">About the Advocate</h2>
          <div className="gold-rule mt-3 mb-6" />

          <p className="font-inter text-[16px] text-body leading-[1.8] mb-8">
            Munawar Hussain is a qualified Advocate of the High Court with extensive experience
            serving clients across Karachi in family, civil, rental, and corporate legal matters.
            With a commitment to integrity and results, he provides dedicated legal representation
            at every stage — from documentation and negotiation to courtroom advocacy.
          </p>

          <ul className="space-y-3 mb-8">
            {[
              'Advocate High Court (Sindh)',
              'Registered with Pakistan Bar Council',
              'Specializes in Family, Civil & Rental Law',
              'ADR & Mediation Practitioner',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 font-inter text-[15px] text-body">
                <span className="text-gold font-bold shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <button
            onClick={scrollToContact}
            className="bg-gold hover:bg-gold-hover text-white font-inter font-semibold text-[15px] px-9 py-4 transition-colors duration-200 shadow-lg"
            style={{ borderRadius: '6px' }}
          >
            Contact for Consultation
          </button>
        </div>
      </div>
    </section>
  )
}
