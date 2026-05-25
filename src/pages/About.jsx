import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const chapters = [
  {
    num: 'I',
    title: 'How It Began',
    text: '15 years ago, in the heart of Surat, one Guruji had a dream: to make authentic, classical yoga accessible to every person — not as exercise, but as a way of life. What began as a single class with a handful of devoted students grew into a movement that touched thousands of lives.',
    img: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=900&q=80&fit=crop',
    quote: 'The journey of a thousand asanas begins with a single breath.',
  },
  {
    num: 'II',
    title: 'What We Believe',
    text: 'True yoga is not about how far you can stretch — it is about how deeply you can live. At Real Life Yoga, we teach the complete science of yoga: asanas for the body, pranayama for the breath, meditation for the mind, and philosophy for the soul. This is not fitness. This is transformation.',
    img: 'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=900&q=80&fit=crop',
    quote: 'True yoga is not about the shape of your body, but the shape of your life.',
  },
  {
    num: 'III',
    title: 'Where We Are Today',
    text: 'Today, Real Life Yoga stands as Surat\'s most trusted wellness institution — 4 branches, 1000+ active members, and thousands of transformed lives. Members have cured blood pressure, reversed chronic pain, lost weight, conquered anxiety, and found something far more precious: inner peace.',
    img: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=900&q=80&fit=crop',
    quote: 'We are not just a yoga center. We are a home for those seeking their real life.',
  },
]

export default function About() {
  return (
    <div className="bg-cream texture-paper">

      {/* Header */}
      <section className="py-20 lg:py-28 text-center bg-cream-light border-b border-gold/20">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-gold-deep text-xs tracking-[0.4em] uppercase font-semibold">Our Journey</span>
          <h1 className="font-display text-5xl lg:text-7xl font-semibold text-charcoal mt-4 leading-tight">
            The Story of<br />
            <span className="italic text-gradient-maroon">Real Life Yoga</span>
          </h1>
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="w-20 h-px bg-gold/40" />
            <span className="text-gold text-xl">✦</span>
            <div className="w-20 h-px bg-gold/40" />
          </div>
          <p className="font-display text-xl italic text-maroon mt-6">યોગ: કર્મસુ કૌશલમ્</p>
          <p className="text-charcoal-soft text-sm mt-1">Yoga is excellence in action</p>
        </div>
      </section>

      {/* Chapters */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 space-y-24 lg:space-y-32">
          {chapters.map((ch, i) => {
            const isEven = i % 2 === 0
            return (
              <div key={ch.num} className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${isEven ? '' : 'lg:[&>*:first-child]:order-2'}`}>
                {/* Image */}
                <div className="relative">
                  <div className="absolute -top-4 -right-4 w-full h-full border-2 border-gold/40 rounded-3xl" />
                  <div className="relative rounded-3xl overflow-hidden shadow-xl">
                    <img src={ch.img} alt={ch.title} className="w-full h-80 lg:h-96 object-cover" />
                  </div>
                  <div className="absolute -top-8 -left-4 font-display text-9xl text-gold/30 font-bold leading-none select-none">
                    {ch.num}
                  </div>
                </div>

                {/* Text */}
                <div>
                  <div className="text-gold-deep text-xs tracking-[0.4em] uppercase font-semibold mb-3">Chapter {ch.num}</div>
                  <h2 className="font-display text-4xl lg:text-5xl font-semibold text-charcoal mb-6">{ch.title}</h2>
                  <p className="text-charcoal-soft text-lg leading-relaxed mb-6">{ch.text}</p>
                  <blockquote className="border-l-4 border-gold pl-6 italic font-display text-xl text-maroon">
                    "{ch.quote}"
                  </blockquote>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Guruji Quote */}
      <section className="py-20 bg-cream-deep">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="text-7xl text-gold/30 font-display leading-none mb-2">"</div>
          <p className="font-display text-2xl lg:text-3xl text-charcoal italic leading-relaxed mb-6">
            We have been operating for 15 years in Surat, seeking to bring happiness and joy into the lives of people — one breath, one asana, one life at a time.
          </p>
          <div className="text-maroon font-semibold tracking-widest text-sm uppercase">— Guruji, Founder · Real Life Yoga</div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-maroon text-cream text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-3xl lg:text-5xl font-semibold mb-4">Ready to Write Your Own Chapter?</h2>
          <p className="text-cream/80 mb-8 text-lg">Join 1000+ members who chose transformation.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal font-semibold px-10 py-4 rounded-full transition-all">
            Book FREE Trial Class <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
