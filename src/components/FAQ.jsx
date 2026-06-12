import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'How can a woman obtain Khula in Pakistan?',
    a: 'A woman can file a suit for dissolution of marriage (Khula) in the Family Court if she cannot live with her husband within the limits prescribed by Allah. The court usually grants Khula on the condition of returning the Haq Mehr (dower). After the decree, the Union Council issues the divorce effectiveness certificate. The process typically takes a few months.',
  },
  {
    q: 'Who gets custody of children after divorce?',
    a: 'Under the law of Hizanat, the mother generally has the right to custody of young children — sons up to 7 years and daughters until puberty — while the father remains responsible for their financial maintenance. However, the court always decides on the basis of the welfare of the child, which is the paramount consideration.',
  },
  {
    q: 'How can I legally evict a tenant in Karachi?',
    a: 'Under the Sindh Rented Premises Ordinance, a landlord may file an eviction petition before the Rent Controller on grounds such as default in rent payment, personal bona fide need, subletting without consent, or change of use. Self-help eviction is illegal — a proper order from the Rent Controller is required.',
  },
  {
    q: 'What is a Succession Certificate and how do I get one?',
    a: 'A Succession Certificate authorizes legal heirs to collect the movable assets (bank accounts, shares, etc.) of a deceased person. For most cases it can now be obtained quickly through NADRA Succession Facilitation Units using the deceased\'s death certificate, the Family Registration Certificate (FRC), and the heirs\' CNICs. Contested matters go to the civil court.',
  },
  {
    q: 'Can a wife recover her dowry articles and Haq Mehr?',
    a: 'Yes. A wife can file a suit in the Family Court for recovery of her dowry articles (jahez), Haq Mehr (dower) — whether prompt or deferred — and maintenance (nafaqa) for herself and her children. These claims can be filed together with or separately from a Khula suit.',
  },
  {
    q: 'How long does a civil case take in Pakistani courts?',
    a: 'It depends on the nature and complexity of the case. Interim relief such as a stay order or injunction can often be obtained early. Many disputes can be resolved much faster through mediation and out-of-court settlement, which we actively pursue where it serves the client\'s interest.',
  },
  {
    q: 'What documents should I bring to my first consultation?',
    a: 'Bring your CNIC and any documents related to your matter — agreements, property papers, nikahnama, legal notices, court orders, or correspondence. If you are unsure what is relevant, bring everything you have; we will identify what matters.',
  },
  {
    q: 'Is the first consultation really free?',
    a: 'Yes. Your initial consultation is free and completely confidential. We assess your matter, explain your legal options in plain language, and give you an honest opinion on the best way forward before you commit to anything.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="bg-surface py-24 px-6" aria-label="Frequently asked questions">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-inter font-medium text-[12px] text-gold uppercase tracking-[0.22em] mb-3">
            Common Legal Questions
          </p>
          <h2 className="font-playfair font-bold text-4xl text-navy-deep">
            Frequently Asked Questions
          </h2>
          <div className="gold-rule mx-auto mt-4" />
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i
            return (
              <div
                key={q}
                className={`bg-white border transition-colors duration-200 ${
                  isOpen ? 'border-gold/50 shadow-md' : 'border-border'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                  aria-expanded={isOpen}
                >
                  <span className="font-playfair font-semibold text-[17px] text-navy-deep leading-snug">
                    {q}
                  </span>
                  <span
                    className={`w-8 h-8 shrink-0 flex items-center justify-center border transition-colors duration-200 ${
                      isOpen ? 'bg-gold border-gold text-white' : 'border-border text-gold'
                    }`}
                  >
                    <ChevronDown
                      size={17}
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 -mt-1">
                    <div className="border-t border-border pt-4">
                      <p className="font-inter text-[15px] text-body leading-[1.8]">{a}</p>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Disclaimer */}
        <p className="font-inter text-[12.5px] text-muted text-center mt-10">
          The answers above are general information, not legal advice. Every case is different —
          contact us for guidance on your specific situation.
        </p>
      </div>
    </section>
  )
}
