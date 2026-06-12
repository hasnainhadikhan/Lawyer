import { useState } from 'react'
import { Phone, MapPin, Clock, ArrowRight } from 'lucide-react'

const inputClass =
  'w-full font-inter text-[15px] text-body bg-surface border border-border rounded-md px-4 h-12 transition-all duration-200 focus:bg-white placeholder:text-muted/70'

const labelClass = 'block font-inter font-medium text-[13px] text-navy-deep mb-2'

export default function Contact() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-navy-deep py-24 px-6" aria-label="Contact us">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-inter font-medium text-[12px] text-gold uppercase tracking-[0.22em] mb-3">
            Get In Touch
          </p>
          <h2 className="font-playfair font-bold text-4xl text-white">Contact Us</h2>
          <div className="gold-rule mx-auto mt-4" />
          <p className="font-inter text-[15px] text-white/60 mt-5 max-w-md mx-auto">
            Book a free, confidential consultation — we respond within 24 hours.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-stretch">

          {/* Details */}
          <div className="flex-1 flex flex-col justify-center space-y-6">
            <a
              href="tel:+923222664718"
              className="flex items-center gap-5 bg-white/[0.04] border border-white/10 hover:border-gold/50 p-5 transition-colors duration-200 group"
            >
              <div className="w-12 h-12 bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                <Phone size={19} className="text-gold" aria-hidden="true" />
              </div>
              <div>
                <p className="font-inter font-medium text-[11px] text-gold uppercase tracking-widest mb-1">Phone</p>
                <p className="font-inter font-medium text-lg text-white group-hover:text-gold transition-colors duration-200">
                  0322-2664718
                </p>
              </div>
            </a>

            <div className="flex items-center gap-5 bg-white/[0.04] border border-white/10 p-5">
              <div className="w-12 h-12 bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                <MapPin size={19} className="text-gold" aria-hidden="true" />
              </div>
              <div>
                <p className="font-inter font-medium text-[11px] text-gold uppercase tracking-widest mb-1">Office</p>
                <p className="font-inter text-[15px] text-white/80">Gulshan Iqbal, Karachi, Sindh</p>
              </div>
            </div>

            <div className="flex items-center gap-5 bg-white/[0.04] border border-white/10 p-5">
              <div className="w-12 h-12 bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                <Clock size={19} className="text-gold" aria-hidden="true" />
              </div>
              <div>
                <p className="font-inter font-medium text-[11px] text-gold uppercase tracking-widest mb-1">Office Hours</p>
                <p className="font-inter text-[15px] text-white/80">Monday – Saturday, 10:00 AM – 6:00 PM</p>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/923222664718"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1DA851] text-white font-inter font-semibold text-[15px] px-6 py-4 transition-colors duration-200"
              style={{ borderRadius: '6px' }}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.535 5.858L.057 23.999l6.304-1.654A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-4.99-1.366l-.358-.212-3.742.981.999-3.648-.233-.374A9.796 9.796 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Form */}
          <div className="flex-1">
            <div
              className="bg-white p-8 md:p-10 shadow-2xl h-full"
              style={{ borderTop: '4px solid #C5A028' }}
            >
              {submitted ? (
                <div className="text-center py-16 flex flex-col justify-center h-full">
                  <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
                    <span className="text-gold text-3xl font-bold">✓</span>
                  </div>
                  <p className="font-playfair font-semibold text-2xl text-navy-deep">
                    Thank you for reaching out.
                  </p>
                  <p className="font-inter text-[15px] text-muted mt-3">
                    We will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className={labelClass}>Full Name <span className="text-gold">*</span></label>
                      <input id="name" name="name" type="text" required placeholder="Your full name"
                        value={form.name} onChange={update} className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelClass}>Phone Number <span className="text-gold">*</span></label>
                      <input id="phone" name="phone" type="tel" required placeholder="03XX-XXXXXXX"
                        value={form.phone} onChange={update} className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>Email Address <span className="text-muted font-normal">(Optional)</span></label>
                    <input id="email" name="email" type="email" placeholder="your@email.com"
                      value={form.email} onChange={update} className={inputClass} />
                  </div>

                  <div>
                    <label htmlFor="service" className={labelClass}>Select Service <span className="text-gold">*</span></label>
                    <select id="service" name="service" required value={form.service} onChange={update}
                      className={inputClass}>
                      <option value="">— Select a Practice Area —</option>
                      <option>Family Cases</option>
                      <option>Civil Cases</option>
                      <option>Rental Cases</option>
                      <option>Mediation &amp; ADR</option>
                      <option>Legal Documentation</option>
                      <option>Registration &amp; NADRA Services</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>Brief Description <span className="text-gold">*</span></label>
                    <textarea id="message" name="message" required rows={4}
                      placeholder="Please briefly describe your legal matter..."
                      value={form.message} onChange={update}
                      className={`${inputClass} h-auto py-3 min-h-[120px]`}
                      style={{ resize: 'vertical' }} />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-hover text-white font-inter font-semibold text-[15px] h-[52px] transition-colors duration-200"
                    style={{ borderRadius: '6px' }}
                  >
                    Send Inquiry
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>

                  <p className="font-inter text-[12px] text-muted text-center">
                    All inquiries are handled with complete confidentiality.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
