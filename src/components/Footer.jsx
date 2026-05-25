import { Link } from 'react-router-dom'
import { Phone, MapPin, Instagram, Youtube, Facebook, Mail } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80 pt-16 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <Logo size={64} showText={false} />
            <div className="mt-4">
              <div className="font-display text-2xl italic text-cream font-semibold">Real Life Yoga</div>
              <div className="text-xs text-gold-light tracking-widest mt-1">આરોગ્ય • આનંદ • શાંતિ</div>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed mt-4">
              Surat's most trusted yoga & meditation center. Transforming lives for 15+ years.
            </p>
            <div className="flex gap-2 mt-5">
              <a href="https://www.instagram.com/reallife_yoga/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-cream/10 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 flex items-center justify-center transition-all">
                <Instagram size={15} className="text-cream" />
              </a>
              <a href="https://www.youtube.com/@reallifeyoga" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-cream/10 hover:bg-red-600 flex items-center justify-center transition-all">
                <Youtube size={15} className="text-cream" />
              </a>
              <a href="https://www.facebook.com/RealLifeYogaAdajan/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-cream/10 hover:bg-blue-600 flex items-center justify-center transition-all">
                <Facebook size={15} className="text-cream" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-gold-light mb-5">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-gold-light transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold-light transition-colors">Our Story</Link></li>
              <li><Link to="/programs" className="hover:text-gold-light transition-colors">Programs</Link></li>
              <li><Link to="/reviews" className="hover:text-gold-light transition-colors">Reviews</Link></li>
              <li><Link to="/branches" className="hover:text-gold-light transition-colors">Branches</Link></li>
              <li><Link to="/contact" className="hover:text-gold-light transition-colors">Book Trial Class</Link></li>
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="font-display text-lg text-gold-light mb-5">Our Branches</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Adajan (HQ)', addr: 'Karan Park, Surat — 395009' },
                { name: 'City Light', addr: 'Ashirwad Villa, Surat — 395007' },
                { name: 'Katargam', addr: 'Vadla Circle, Surat — 395004' },
                { name: 'Pandesara', addr: 'Above Tuli Hospital — 394221' },
              ].map((b) => (
                <li key={b.name} className="flex gap-2">
                  <MapPin size={13} className="text-gold flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-cream font-medium">{b.name}</div>
                    <div className="text-cream/50 text-xs">{b.addr}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-gold-light mb-5">Contact</h4>
            <a href="tel:+919979982229" className="flex items-center gap-3 mb-4 hover:text-gold-light transition-colors">
              <div className="w-9 h-9 rounded-full bg-cream/10 flex items-center justify-center">
                <Phone size={14} />
              </div>
              <div>
                <div className="text-xs text-cream/50">Call / WhatsApp</div>
                <div className="text-sm font-medium">+91 99799 82229</div>
              </div>
            </a>
            <Link to="/contact" className="block bg-gold hover:bg-gold-light text-charcoal text-center font-semibold py-3 rounded-full transition-all">
              Book FREE Trial →
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="gold-line mb-6 opacity-30" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/40">
          <div>© 2025 Real Life Yoga. Surat, Gujarat. All Rights Reserved.</div>
          <div className="font-display italic text-gold-light">"યોગ: કર્મસુ કૌશલમ્" — Yoga is excellence in action</div>
          <div>Made with 🙏 in Surat</div>
        </div>
      </div>
    </footer>
  )
}
