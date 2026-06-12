import { useNavigate } from 'react-router-dom'
import { Users, Scale, Building2, ShieldCheck, FileText, BadgeCheck, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Users,
    title: 'Family Cases',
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
    icon: Scale,
    title: 'Civil Cases',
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
    icon: Building2,
    title: 'Rental Cases',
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
    icon: ShieldCheck,
    title: 'Mediation & ADR',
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
    icon: FileText,
    title: 'Legal Documentation',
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
    icon: BadgeCheck,
    title: 'Registration & NADRA Services',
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

export default function Services() {
  const navigate = useNavigate()

  return (
    <section id="services" className="bg-white py-24 px-6" aria-label="Legal services">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-playfair font-bold text-4xl text-navy-deep">Our Legal Services</h2>
          <div className="gold-rule mx-auto mt-3" />
          <p className="font-inter text-muted text-base mt-5">
            Comprehensive legal representation across all major practice areas
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, items }) => (
            <div
              key={title}
              className="group bg-white border border-border border-t-[3px] border-t-transparent p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:border-gold/40 hover:border-t-gold"
            >
              <div className="w-12 h-12 bg-gold/10 border border-gold/25 flex items-center justify-center mb-5 group-hover:bg-gold transition-colors duration-200">
                <Icon size={22} className="text-gold group-hover:text-white transition-colors duration-200" aria-hidden="true" />
              </div>
              <h3 className="font-playfair font-semibold text-[19px] text-navy-deep mb-3">{title}</h3>
              <ul className="space-y-1.5">
                {items.map((item) => (
                  <li key={item} className="font-inter text-[14px] text-body leading-relaxed flex gap-2">
                    <span className="text-gold mt-1 shrink-0">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* View all services */}
        <div className="text-center mt-14">
          <button
            onClick={() => navigate('/services')}
            className="inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-hover text-white font-inter font-semibold text-[15px] px-9 py-4 transition-colors duration-200 shadow-lg"
            style={{ borderRadius: '6px' }}
          >
            View All Services in Detail
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
