import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'

const programs = [
  {
    icon: '🧘‍♀️',
    title: 'Classical Yoga Sadhana',
    short: 'Authentic asanas in their purest traditional form.',
    long: 'Rooted in ancient Hatha and Ashtanga traditions. Learn 84 fundamental asanas, their proper alignment, breath integration, and the philosophy behind each pose. Not gym yoga — a complete life science.',
    benefits: ['Improved flexibility', 'Posture & alignment', 'Body awareness', 'Deep relaxation'],
    duration: 'Daily morning & evening',
    color: 'from-maroon/5 to-gold/5',
  },
  {
    icon: '🌬️',
    title: 'Pranayama & Breathwork',
    short: 'Ancient breathing techniques to heal from within.',
    long: 'Anulom Vilom, Kapalbhati, Bhramari, Bhastrika, and advanced Kumbhaka practices. Members have reversed respiratory issues, controlled blood pressure, and gained mental clarity within weeks.',
    benefits: ['Respiratory health', 'BP control', 'Lung capacity', 'Stress relief'],
    duration: '45-60 min sessions',
    color: 'from-gold/5 to-sage/5',
  },
  {
    icon: '🧠',
    title: 'Meditation & Mind Wellness',
    short: 'Guided meditation that permanently reduces stress and anxiety.',
    long: 'Drawing from Vedic, Buddhist, and yogic traditions. From simple breath awareness to advanced dharana and dhyana. Many have overcome decades of anxiety, depression, and sleep disorders.',
    benefits: ['Reduced anxiety', 'Better sleep', 'Emotional balance', 'Spiritual growth'],
    duration: '30-45 min sessions',
    color: 'from-sage/5 to-maroon/5',
  },
  {
    icon: '⚖️',
    title: 'Weight Loss Program',
    short: 'Holistic transformation with visible results in weeks.',
    long: 'Dynamic asana sequences + Kapalbhati pranayama + dietary guidance + lifestyle coaching. Sustainable. Members have lost 7-15 kg in a single month with consistent practice.',
    benefits: ['Sustainable fat loss', 'Better metabolism', 'No crash diets', 'Lifelong habits'],
    duration: 'Dedicated 3-month program',
    color: 'from-maroon/5 to-gold/5',
  },
  {
    icon: '💆',
    title: 'Pain & Chronic Condition Relief',
    short: 'Reverse back pain, joint pain, BP, and respiratory issues.',
    long: 'Therapeutic yoga is one of the most powerful tools for chronic conditions. Trained yoga therapists work with back pain, sciatica, arthritis, hypertension, diabetes, PCOD, and thyroid. Guruji personally oversees therapeutic cases.',
    benefits: ['Back & joint relief', 'BP management', 'Diabetes support', 'Hormonal balance'],
    duration: 'Personalized program',
    color: 'from-gold/5 to-sage/5',
  },
  {
    icon: '🏕️',
    title: 'Retreats & Special Workshops',
    short: 'Immersive experiences that take transformation deeper.',
    long: 'Weekend workshops, day-long immersions, and special programs for Yoga Day, Navratri, and seasonal transitions. Combines advanced asana, extended meditation, philosophical discourse, and community bonding.',
    benefits: ['Deep immersion', 'Community bonding', 'Advanced techniques', 'Wisdom transmission'],
    duration: 'Weekend & day retreats',
    color: 'from-sage/5 to-maroon/5',
  },
]

export default function Programs() {
  return (
    <div className="bg-cream texture-paper">

      {/* Header */}
      <section className="py-20 lg:py-28 text-center bg-cream-light border-b border-gold/20">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-gold-deep text-xs tracking-[0.4em] uppercase font-semibold">What We Offer</span>
          <h1 className="font-display text-5xl lg:text-7xl font-semibold text-charcoal mt-4 leading-tight">
            Programs That<br />
            <span className="italic text-gradient-gold">Transform Lives</span>
          </h1>
          <p className="text-charcoal-soft text-lg mt-6 max-w-2xl mx-auto">
            Each program is rooted in authentic yogic science, guided by experienced instructors, and designed to create permanent change.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          {programs.map((p, i) => (
            <div
              key={p.title}
              className={`bg-gradient-to-br ${p.color} bg-cream-light rounded-3xl p-8 lg:p-12 card-elegant border-elegant`}
            >
              <div className="grid lg:grid-cols-3 gap-8 items-start">
                {/* Icon + Title */}
                <div>
                  <div className="text-7xl mb-4">{p.icon}</div>
                  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-maroon mb-3">{p.title}</h2>
                  <p className="text-charcoal-soft italic">{p.short}</p>
                </div>

                {/* Description + Benefits */}
                <div className="lg:col-span-2">
                  <p className="text-charcoal-soft text-lg leading-relaxed mb-6">{p.long}</p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {p.benefits.map((b) => (
                      <div key={b} className="flex items-center gap-2 text-charcoal text-sm">
                        <Check size={16} className="text-gold flex-shrink-0" />
                        {b}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <div className="bg-cream rounded-full px-4 py-2 text-xs tracking-widest uppercase text-charcoal-soft border-elegant">
                      ⏱ {p.duration}
                    </div>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-cream font-semibold px-6 py-2.5 rounded-full text-sm transition-all"
                    >
                      Book This Program <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-maroon text-cream text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-3xl lg:text-5xl font-semibold mb-4">Not Sure Which Program?</h2>
          <p className="text-cream/80 mb-8 text-lg">Come for a FREE trial class. Our team will guide you to the perfect program.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal font-semibold px-10 py-4 rounded-full transition-all">
            Book FREE Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
