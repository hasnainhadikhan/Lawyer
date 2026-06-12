import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Users, Scale, Building2, ShieldCheck, FileText, BadgeCheck,
  ArrowRight, ChevronRight, MessageSquare, Search, FolderOpen, Gavel,
} from 'lucide-react'

const services = [
  {
    id: 'family-cases',
    icon: Users,
    image: '/services/family.jpg',
    title: 'Family Cases',
    desc: 'Family disputes demand both sensitivity and firm advocacy. We represent clients in Karachi\'s Family Courts in dissolution of marriage, custody, maintenance and inheritance matters — protecting your rights and your family\'s future at every step, with complete confidentiality.',
    items: [
      'Dissolution of Marriage (Cruelty / Talaq / Khula)',
      'Recovery of Dower (Haq ul Mehr) & Dowry Articles',
      'Maintenance for Wife & Children (Nafaqa)',
      'Child Custody (Hizanat) & Guardianship',
      'Succession Certificate & Letter of Administration',
      'Inheritance & Distribution of Estate',
    ],
  },
  {
    id: 'civil-cases',
    icon: Scale,
    image: '/services/civil.jpg',
    title: 'Civil Cases',
    desc: 'From property disputes to constitutional petitions, our civil practice covers the full spectrum of litigation before the Civil, District and High Courts. Every suit is built on meticulous preparation — pleadings, evidence and argument — to secure declarations, injunctions and recoveries that hold.',
    items: [
      'Suits for Declaration, Injunction & Recovery',
      'Property Ownership & Possession Disputes',
      'Specific Performance of Agreement',
      'Constitutional Petitions & Service Matters',
      'Consumer Rights, Labour & Banking Court Cases',
      'Civil Appeals, Revisions & Execution Proceedings',
    ],
  },
  {
    id: 'rental-cases',
    icon: Building2,
    image: '/services/rental.jpg',
    title: 'Rental Cases',
    desc: 'We act for both landlords and tenants under the Sindh Rented Premises Ordinance — from eviction petitions and rent recovery to defending against wrongful eviction — before the Rent Controller and in appellate forums, for commercial and residential premises alike.',
    items: [
      'Eviction Petitions & Rent Recovery Applications',
      'Fair Rent & Standard Rent Determination',
      'Default in Payment of Rent Cases',
      'Subletting & Change of User Disputes',
      'Commercial & Residential Tenancy Matters',
      'Rent Appeals & Execution of Rent Orders',
    ],
  },
  {
    id: 'mediation-adr',
    icon: ShieldCheck,
    image: '/services/mediation.jpg',
    title: 'Mediation & ADR',
    desc: 'Not every dispute belongs in a courtroom. As a trained ADR practitioner, Munawar Hussain helps parties reach binding, cost-effective settlements through structured negotiation, arbitration and conciliation — saving years of litigation while preserving relationships.',
    items: [
      'Family & Marital Dispute Resolution',
      'Property & Business Settlement Matters',
      'Arbitration & Conciliation Proceedings',
      'Partnership & Landlord-Tenant Settlements',
      'Pre-Litigation Negotiations',
      'Out-of-Court Settlements',
    ],
  },
  {
    id: 'legal-documentation',
    icon: FileText,
    image: '/services/documentation.jpg',
    title: 'Legal Documentation',
    desc: 'Sound documentation prevents disputes before they arise. We draft and vet deeds, agreements and corporate instruments with precision and legal foresight, ensuring every clause protects your interests and stands up to scrutiny in court.',
    items: [
      'Sale Deeds, Gift Deeds & Lease Agreements',
      'Memorandum & Articles of Association',
      'Powers of Attorney & Affidavits',
      'Wills (Wasiyyat) & MOUs',
      'Family Settlement Deeds',
      'Legal Notices & Undertakings',
    ],
  },
  {
    id: 'registration-nadra',
    icon: BadgeCheck,
    image: '/services/registration.jpg',
    title: 'Registration & NADRA Services',
    desc: 'We handle end-to-end registration of NGOs, trusts, companies and trademarks, along with the complete range of NADRA documentation — guiding you through every requirement and saving you time, repeat visits and bureaucratic hassle.',
    items: [
      'NGO, Trust, Foundation & Masjid Registration',
      'Trademark & Copyright Registration',
      'SECP Company Registration, NTN & FBR',
      'CNIC — New, Renew, Cancellation after Death',
      'Family Registration Certificate (FRC) & B-Form',
      'Legal Heirs Verification & Proof of Life Certificate',
    ],
  },
]

const steps = [
  {
    icon: MessageSquare,
    num: '01',
    title: 'Free Consultation',
    desc: 'Share your matter with us in person, by phone or on WhatsApp. We listen first — and explain your options in plain language.',
  },
  {
    icon: Search,
    num: '02',
    title: 'Case Assessment',
    desc: 'We study your documents and the law, give you an honest opinion on merits, and agree a clear strategy and fee before starting.',
  },
  {
    icon: FolderOpen,
    num: '03',
    title: 'Documentation & Filing',
    desc: 'Pleadings, evidence and applications are drafted with precision and filed in the right forum without delay.',
  },
  {
    icon: Gavel,
    num: '04',
    title: 'Representation & Result',
    desc: 'We argue your case at every hearing and keep you informed at each stage — until decree, settlement or certificate in hand.',
  },
]

export default function ServicesPage() {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const goContact = () => navigate('/#contact')

  return (
    <main>
      {/* Page banner */}
      <section className="relative bg-navy-deep pt-44 pb-24 px-6 overflow-hidden" aria-label="Services page banner">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle, #C5A028 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 font-inter text-[13px] text-white/55 mb-6">
            <button onClick={() => navigate('/')} className="hover:text-gold transition-colors duration-200">
              Home
            </button>
            <ChevronRight size={14} className="text-gold" aria-hidden="true" />
            <span className="text-white/85">Services</span>
          </div>

          <h1 className="font-playfair font-bold text-4xl md:text-5xl text-white">Our Legal Services</h1>
          <div className="gold-rule mx-auto mt-5" />
          <p className="font-inter text-[16px] text-white/65 leading-relaxed max-w-2xl mx-auto mt-6">
            Complete legal representation across seven practice areas — from the Family Courts
            of Karachi to the High Court and Supreme Court of Pakistan.
          </p>
        </div>
      </section>

      {/* Detailed service blocks */}
      <section className="bg-white py-24 px-6" aria-label="Service details">
        <div className="max-w-6xl mx-auto space-y-24">
          {services.map(({ id, icon: Icon, image, title, desc, items }, i) => (
            <div
              key={id}
              id={id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                i % 2 === 1 ? 'lg:[direction:rtl]' : ''
              }`}
            >
              {/* Image */}
              <div className="[direction:ltr]">
                <div className="relative max-w-[520px] mx-auto lg:mx-0">
                  <div
                    className="absolute -bottom-3 -right-3 w-full h-full border-2 border-gold pointer-events-none"
                    aria-hidden="true"
                  />
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="relative w-full object-cover shadow-lg"
                    style={{ aspectRatio: '4/3' }}
                  />
                </div>
              </div>

              {/* Text */}
              <div className="[direction:ltr]">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0">
                    <Icon size={22} className="text-gold" aria-hidden="true" />
                  </div>
                  <h2 className="font-playfair font-bold text-[26px] md:text-3xl text-navy-deep">{title}</h2>
                </div>

                <p className="font-inter text-[15.5px] text-body leading-[1.8] mb-6">{desc}</p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-8">
                  {items.map((item) => (
                    <li key={item} className="font-inter text-[14px] text-body leading-relaxed flex gap-2">
                      <span className="text-gold mt-0.5 shrink-0">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={goContact}
                  className="inline-flex items-center gap-2.5 font-inter font-semibold text-[14.5px] text-gold hover:text-gold-hover transition-colors duration-200 group"
                >
                  Free Consultation for {title}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="bg-navy-deep py-24 px-6" aria-label="How we work">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-inter font-medium text-[12px] text-gold uppercase tracking-[0.22em] mb-3">
              Our Process
            </p>
            <h2 className="font-playfair font-bold text-4xl text-white">How We Work</h2>
            <div className="gold-rule mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ icon: Icon, num, title, desc }) => (
              <div
                key={num}
                className="bg-white/[0.04] border border-white/10 border-t-[3px] border-t-gold p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-gold/10 border border-gold/30 flex items-center justify-center">
                    <Icon size={21} className="text-gold" aria-hidden="true" />
                  </div>
                  <span className="font-playfair font-bold text-4xl text-white/10">{num}</span>
                </div>
                <h3 className="font-playfair font-semibold text-[19px] text-white mb-3">{title}</h3>
                <p className="font-inter text-[14px] text-white/65 leading-[1.75]">{desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-14">
            <button
              onClick={goContact}
              className="inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-hover text-white font-inter font-semibold text-[15px] px-9 py-4 transition-colors duration-200 shadow-lg"
              style={{ borderRadius: '6px' }}
            >
              Start with a Free Consultation
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
