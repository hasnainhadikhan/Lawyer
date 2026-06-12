import { Scale, Landmark, BookOpen } from 'lucide-react'

const courts = [
  {
    icon: Scale,
    title: 'Family Courts',
    desc: 'Dissolution, custody, maintenance, inheritance, and guardianship matters',
  },
  {
    icon: Landmark,
    title: 'Civil & District Courts',
    desc: 'Property, contract, consumer, labour, and banking cases',
  },
  {
    icon: BookOpen,
    title: 'High Court & Supreme Court',
    desc: 'Constitutional petitions, civil appeals, and miscellaneous matters',
  },
]

export default function Courts() {
  return (
    <section className="bg-surface py-24 px-6" aria-label="Courts we practice in">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-playfair font-bold text-4xl text-navy-deep">Courts We Practice In</h2>
          <div className="gold-rule mx-auto mt-3" />
        </div>

        <div className="flex flex-col md:flex-row">
          {courts.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className={`flex-1 flex flex-col items-center text-center px-8 py-8 ${
                i < courts.length - 1
                  ? 'border-b md:border-b-0 md:border-r border-border'
                  : ''
              }`}
            >
              <Icon size={32} className="text-gold mb-4" aria-hidden="true" />
              <h3 className="font-playfair font-semibold text-lg text-navy-deep mb-2">{title}</h3>
              <p className="font-inter text-[14px] text-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
