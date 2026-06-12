const metrics = [
  { number: '30+', label: 'Years of Experience' },
  { number: '500+', label: 'Cases Successfully Handled' },
  { number: '7', label: 'Practice Areas' },
  { number: '3', label: 'Tiers of Courts' },
]

export default function Trust() {
  return (
    <section className="bg-white py-24 px-6" aria-label="Why choose us">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-playfair font-bold text-4xl text-navy-deep">
            Why Clients Trust Munawar Hussain
          </h2>
          <div className="gold-rule mx-auto mt-3" />
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {metrics.map(({ number, label }) => (
            <div
              key={label}
              className="bg-navy-deep border-b-[3px] border-gold p-8 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <p className="font-playfair font-bold text-5xl text-gold leading-none">{number}</p>
              <p className="font-inter text-[14px] text-white/65 mt-3 leading-snug">{label}</p>
            </div>
          ))}
        </div>

        {/* Pull quote */}
        <div className="mt-14 max-w-2xl mx-auto">
          <blockquote
            className="font-playfair italic text-[22px] text-navy-deep leading-relaxed"
            style={{
              borderLeft: '3px solid #C5A028',
              paddingLeft: '28px',
            }}
          >
            "Professional Legal Services with Integrity, Commitment &amp; Excellence"
          </blockquote>
        </div>
      </div>
    </section>
  )
}
