import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Star, ArrowRight, Phone } from 'lucide-react'

const HERO_IMG = 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1600&q=80&fit=crop'

function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

export default function Home() {
  const [heroRef, heroIn] = useInView(0.1)

  return (
    <div className="bg-cream texture-paper">

      {/* ═════════════ HERO ═════════════ */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 pattern-mandala opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center" ref={heroRef}>

            {/* LEFT: Content */}
            <div className={`transition-all duration-1000 ${heroIn ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              {/* Tagline */}
              <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                <span className="text-xs font-semibold text-gold-deep tracking-widest uppercase">15 Years · 1000+ Members · 4 Branches</span>
              </div>

              {/* Sanskrit */}
              <div className="font-display italic text-maroon text-lg mb-3">યોગ: કર્મસુ કૌશલમ્</div>

              {/* Headline */}
              <h1 className="font-display text-5xl lg:text-7xl font-semibold text-charcoal leading-[1.05] mb-6">
                This Is Not Just<br />
                <span className="text-gradient-maroon italic">Yoga.</span><br />
                This Is <span className="text-gradient-gold italic">Real Life.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-charcoal-soft text-lg lg:text-xl leading-relaxed mb-8 max-w-xl">
                Surat's most loved yoga & meditation center — where <span className="text-maroon font-semibold">bodies heal</span>, minds find stillness, and lives are <span className="text-maroon font-semibold">permanently transformed</span>.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link
                  to="/contact"
                  className="group bg-maroon hover:bg-maroon-dark text-cream font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl text-center inline-flex items-center justify-center gap-2"
                >
                  Book FREE Trial Class
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="tel:+919979982229"
                  className="border-2 border-maroon text-maroon hover:bg-maroon hover:text-cream font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300 text-center inline-flex items-center justify-center gap-2"
                >
                  <Phone size={18} /> 99799 82229
                </a>
              </div>

              {/* Trust */}
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#C8922A" className="text-gold" />)}
                  <span className="ml-2 text-charcoal-soft text-sm font-medium">5.0 on Google</span>
                </div>
                <div className="w-px h-6 bg-charcoal/20" />
                <div className="text-charcoal-soft text-sm font-medium">
                  <span className="text-maroon font-bold">1000+</span> Members
                </div>
              </div>
            </div>

            {/* RIGHT: Image */}
            <div className={`relative transition-all duration-1000 delay-200 ${heroIn ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="relative">
                {/* Decorative frames */}
                <div className="absolute -top-4 -right-4 w-full h-full border-2 border-gold rounded-3xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-maroon rounded-3xl" />

                {/* Main image */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img src={HERO_IMG} alt="Yoga at Real Life Yoga" className="w-full h-[500px] lg:h-[600px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-maroon/30 via-transparent to-transparent" />
                </div>

                {/* Floating stat card */}
                <div className="absolute -bottom-6 -left-6 bg-cream-light shadow-2xl rounded-2xl p-6 border-elegant max-w-[200px]">
                  <div className="text-4xl font-display font-bold text-maroon">15+</div>
                  <div className="text-xs text-charcoal-soft tracking-wider uppercase">Years Transforming<br />Lives in Surat</div>
                </div>

                {/* Top right badge */}
                <div className="absolute -top-3 right-8 bg-gold text-charcoal text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full shadow-lg">
                  Surat's #1
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="text-center mt-12 text-gold-deep/50">
          <ChevronDown size={24} className="mx-auto animate-bounce" />
        </div>
      </section>

      {/* ═════════════ STATS BAR ═════════════ */}
      <section className="bg-maroon py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { num: '15+', label: 'Years of Excellence' },
            { num: '1000+', label: 'Active Members' },
            { num: '4', label: 'Branches in Surat' },
            { num: '5★', label: 'Google Rated' },
          ].map((s) => (
            <div key={s.label} className="text-center text-cream">
              <div className="font-display text-5xl lg:text-6xl font-bold text-gold-light mb-1">{s.num}</div>
              <div className="text-xs lg:text-sm tracking-widest uppercase text-cream/80">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═════════════ WHY US ═════════════ */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-gold-deep text-xs tracking-[0.4em] uppercase font-semibold">Why Real Life Yoga</span>
            <h2 className="font-display text-4xl lg:text-6xl text-charcoal mt-3 leading-tight">
              More Than Yoga.<br />
              <span className="italic text-gradient-maroon">A Way of Life.</span>
            </h2>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="w-20 h-px bg-gold/40" />
              <span className="text-gold text-xl">✦</span>
              <div className="w-20 h-px bg-gold/40" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '🧘',
                title: 'Classical & Authentic',
                desc: 'Pure traditional yoga — not gym fitness. Asanas, pranayama, and meditation in their truest form.',
              },
              {
                icon: '👨‍🏫',
                title: 'Guruji\'s Guidance',
                desc: '15 years of teaching wisdom. Personal attention from instructors who genuinely care about every member.',
              },
              {
                icon: '✨',
                title: 'Proven Results',
                desc: 'Members have cured BP, reversed pain, lost weight, and found inner peace. Real transformations.',
              },
            ].map((item, i) => (
              <div key={item.title} className="bg-cream-light rounded-2xl p-8 card-elegant border-elegant">
                <div className="text-5xl mb-5">{item.icon}</div>
                <h3 className="font-display text-2xl font-semibold text-maroon mb-3">{item.title}</h3>
                <p className="text-charcoal-soft leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════ PROGRAMS PREVIEW ═════════════ */}
      <section className="py-20 lg:py-28 bg-cream-deep">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-gold-deep text-xs tracking-[0.4em] uppercase font-semibold">What We Offer</span>
            <h2 className="font-display text-4xl lg:text-6xl text-charcoal mt-3 leading-tight">
              Programs That<br />
              <span className="italic text-gradient-gold">Transform Lives</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🧘‍♀️', title: 'Classical Yoga', desc: 'Authentic asanas in traditional form' },
              { icon: '🌬️', title: 'Pranayama', desc: 'Healing breath techniques' },
              { icon: '🧠', title: 'Meditation', desc: 'Inner stillness and peace' },
              { icon: '⚖️', title: 'Weight Loss', desc: 'Holistic body transformation' },
              { icon: '💆', title: 'Pain Relief', desc: 'Reverse chronic conditions' },
              { icon: '🏕️', title: 'Retreats', desc: 'Deep immersion experiences' },
            ].map((p) => (
              <div key={p.title} className="bg-cream-light rounded-2xl p-6 card-elegant border-elegant flex items-start gap-4">
                <div className="text-4xl">{p.icon}</div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-maroon mb-1">{p.title}</h3>
                  <p className="text-charcoal-soft text-sm">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 text-maroon font-semibold border-b-2 border-maroon hover:border-gold hover:text-gold transition-all pb-1"
            >
              Explore All Programs <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═════════════ TESTIMONIAL FEATURE ═════════════ */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-6xl text-gold/30 font-display leading-none mb-4">"</div>
          <blockquote className="font-display text-2xl lg:text-4xl text-charcoal italic leading-relaxed mb-8">
            Felt like I'm in <span className="text-maroon">Isha Coimbatore</span>. The vibe is magical and super peaceful. There is something otherworldly about this place.
          </blockquote>
          <div className="flex items-center justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#C8922A" className="text-gold" />)}
          </div>
          <div className="text-maroon font-semibold">— Sneha J.</div>
          <div className="text-charcoal-soft text-sm">City Light Branch · 5-Star Review</div>

          <div className="mt-10">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-cream font-semibold px-8 py-3 rounded-full transition-all"
            >
              Read 200+ Member Reviews <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═════════════ FINAL CTA ═════════════ */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-maroon to-maroon-dark text-cream relative overflow-hidden">
        <div className="absolute inset-0 pattern-mandala opacity-10" />

        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <div className="text-gold-light font-script text-3xl mb-2">Begin your journey</div>
          <h2 className="font-display text-4xl lg:text-6xl font-semibold mb-6 leading-tight">
            Your <span className="italic text-gold-light">Real Life</span><br />
            Begins With One Class.
          </h2>
          <p className="text-cream/80 text-lg mb-10 max-w-2xl mx-auto">
            No experience needed. No commitment required. Just show up — and let yoga do the rest. Your first class is completely <span className="text-gold-light font-semibold">FREE</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-gold hover:bg-gold-light text-charcoal font-semibold text-lg px-10 py-4 rounded-full transition-all shadow-2xl"
            >
              📅 Book My FREE Trial →
            </Link>
            <a
              href="tel:+919979982229"
              className="border-2 border-cream text-cream hover:bg-cream hover:text-maroon font-semibold text-lg px-10 py-4 rounded-full transition-all"
            >
              📞 Call: 99799 82229
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
