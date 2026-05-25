import { Link } from 'react-router-dom'
import { MapPin, Phone, MessageCircle, ExternalLink, ArrowRight, Clock } from 'lucide-react'

const branches = [
  {
    name: 'Adajan',
    badge: 'HQ · Main Branch',
    address: 'Opp. Sachidanand Madhvanand, 1 Kalpana Chawla Marg, Karan Park, Adajan, Surat — 395009',
    phone: '+91 99799 82229',
    timing: '6:00 AM - 8:00 AM · 6:00 PM - 8:00 PM',
    mapLink: 'https://maps.google.com?q=Real+Life+Yoga+Kalpana+Chawla+Marg+Adajan+Surat',
    featured: true,
  },
  {
    name: 'City Light',
    badge: 'Premium Location',
    address: '16, Ashirwad Villa Society, New City Light Rd, Bharthana, City Light, Surat — 395007 (Near St. Thomas School)',
    phone: '+91 99799 82229',
    timing: '6:00 AM - 8:00 AM · 6:00 PM - 8:00 PM',
    mapLink: 'https://maps.google.com?q=16+Ashirwad+Villa+Society+City+Light+Surat',
  },
  {
    name: 'Katargam',
    badge: 'Community Centre',
    address: 'Vadla Circle, Gajera Road, Near Laxmi Residency, Katargam, Surat — 395004',
    phone: '+91 99799 82229',
    timing: '6:00 AM - 8:00 AM · 6:00 PM - 8:00 PM',
    mapLink: 'https://maps.google.com?q=Vadla+Circle+Katargam+Surat',
  },
  {
    name: 'Pandesara',
    badge: 'Wellness Hub',
    address: 'Terrace Floor, Above Tuli Hospital, Pandesara, Surat — 394221',
    phone: '+91 99799 82229',
    timing: '6:00 AM - 8:00 AM · 6:00 PM - 8:00 PM',
    mapLink: 'https://maps.google.com?q=Tuli+Hospital+Pandesara+Surat',
  },
]

export default function Branches() {
  return (
    <div className="bg-cream texture-paper">

      {/* Header */}
      <section className="py-20 lg:py-28 text-center bg-cream-light border-b border-gold/20">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-gold-deep text-xs tracking-[0.4em] uppercase font-semibold">Find Us</span>
          <h1 className="font-display text-5xl lg:text-7xl font-semibold text-charcoal mt-4 leading-tight">
            4 Branches Across<br />
            <span className="italic text-gradient-maroon">Surat, Gujarat</span>
          </h1>
          <p className="text-charcoal-soft text-lg mt-6 max-w-2xl mx-auto">
            We are always nearby. Find your closest Real Life Yoga branch and begin your transformation today.
          </p>
        </div>
      </section>

      {/* Branches Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          {branches.map((b) => (
            <div
              key={b.name}
              className={`rounded-3xl overflow-hidden card-elegant border-elegant ${
                b.featured ? 'bg-gradient-to-br from-maroon to-maroon-dark text-cream lg:col-span-2' : 'bg-cream-light'
              }`}
            >
              {/* Map preview area */}
              <div className={`h-48 relative overflow-hidden ${b.featured ? 'bg-maroon-dark/60' : 'bg-cream-deep'}`}>
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent('Real Life Yoga ' + b.name + ' Surat')}&output=embed`}
                  className="w-full h-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  title={b.name}
                />
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className={`text-xs tracking-widest uppercase font-semibold mb-1 ${b.featured ? 'text-gold-light' : 'text-gold-deep'}`}>
                      {b.badge}
                    </div>
                    <h2 className={`font-display text-3xl lg:text-4xl font-semibold ${b.featured ? 'text-cream' : 'text-maroon'}`}>
                      {b.name}
                    </h2>
                  </div>
                  {b.featured && <span className="text-3xl">⭐</span>}
                </div>

                {/* Address */}
                <div className={`flex gap-3 mb-3 ${b.featured ? 'text-cream/90' : 'text-charcoal-soft'}`}>
                  <MapPin size={18} className={`flex-shrink-0 mt-0.5 ${b.featured ? 'text-gold-light' : 'text-gold'}`} />
                  <p className="leading-relaxed">{b.address}</p>
                </div>

                {/* Timing */}
                <div className={`flex gap-3 mb-6 ${b.featured ? 'text-cream/80' : 'text-charcoal-soft'}`}>
                  <Clock size={18} className={`flex-shrink-0 mt-0.5 ${b.featured ? 'text-gold-light' : 'text-gold'}`} />
                  <p className="text-sm">{b.timing}</p>
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={`tel:${b.phone.replace(/\s/g, '')}`}
                    className={`flex items-center justify-center gap-2 py-3 rounded-full text-sm font-medium transition-all ${
                      b.featured
                        ? 'bg-gold text-charcoal hover:bg-gold-light'
                        : 'bg-maroon text-cream hover:bg-maroon-dark'
                    }`}
                  >
                    <Phone size={14} /> Call
                  </a>
                  <a
                    href="https://wa.me/919979982229"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-full text-sm font-medium transition-all"
                  >
                    <MessageCircle size={14} /> Chat
                  </a>
                  <a
                    href={b.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 py-3 rounded-full text-sm font-medium transition-all ${
                      b.featured
                        ? 'bg-cream/10 text-cream hover:bg-cream/20'
                        : 'bg-cream-deep text-charcoal hover:bg-gold/20'
                    }`}
                  >
                    <ExternalLink size={14} /> Map
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Universal contact */}
      <section className="py-16 bg-cream-deep text-center">
        <div className="max-w-2xl mx-auto px-4">
          <p className="text-charcoal-soft tracking-widest text-sm uppercase mb-3">One Number · All Branches</p>
          <a href="tel:+919979982229" className="font-display text-5xl lg:text-6xl font-bold text-maroon hover:text-maroon-dark transition-colors block mb-2">
            +91 99799 82229
          </a>
          <p className="text-charcoal-soft mb-8">Call or WhatsApp · We're here to help</p>

          <Link to="/contact" className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-cream font-semibold px-8 py-3 rounded-full transition-all">
            Book FREE Trial <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
