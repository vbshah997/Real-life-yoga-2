import { useState } from 'react'
import { CheckCircle, Phone, MessageCircle, MapPin, Mail, Instagram, Youtube, Facebook } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', branch: '', goal: '', time: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      const msg = encodeURIComponent(
        `🙏 New FREE Trial Booking!\n\nName: ${form.name}\nPhone: ${form.phone}\nBranch: ${form.branch}\nGoal: ${form.goal}\nTime: ${form.time}\n\nPlease confirm my FREE trial. Om Namah Shivay 🧘`
      )
      setTimeout(() => window.open(`https://wa.me/919979982229?text=${msg}`, '_blank'), 800)
    }, 1200)
  }

  return (
    <div className="bg-cream texture-paper">

      {/* Header */}
      <section className="py-20 lg:py-24 text-center bg-cream-light border-b border-gold/20">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-gold-deep text-xs tracking-[0.4em] uppercase font-semibold">Begin Today</span>
          <h1 className="font-display text-5xl lg:text-7xl font-semibold text-charcoal mt-4 leading-tight">
            Book Your<br />
            <span className="italic text-gradient-gold">FREE Trial Class</span>
          </h1>
          <p className="text-charcoal-soft text-lg mt-6 max-w-2xl mx-auto">
            No experience needed. No commitment required. Just show up — and let yoga do the rest.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-5 gap-10">

          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-display text-3xl font-semibold text-maroon mb-4">Get in Touch</h2>
              <p className="text-charcoal-soft mb-6">Choose the way that's easiest for you. We respond within hours.</p>
            </div>

            {/* Phone */}
            <a href="tel:+919979982229" className="block bg-cream-light rounded-2xl p-5 card-elegant border-elegant group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-maroon/10 flex items-center justify-center group-hover:bg-maroon/20 transition-colors">
                  <Phone className="text-maroon" size={20} />
                </div>
                <div>
                  <div className="text-xs text-charcoal-soft tracking-widest uppercase">Call Us</div>
                  <div className="font-display text-xl font-semibold text-charcoal">+91 99799 82229</div>
                </div>
              </div>
            </a>

            {/* WhatsApp */}
            <a href="https://wa.me/919979982229" target="_blank" rel="noopener noreferrer" className="block bg-cream-light rounded-2xl p-5 card-elegant border-elegant group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                  <MessageCircle className="text-green-600" size={20} />
                </div>
                <div>
                  <div className="text-xs text-charcoal-soft tracking-widest uppercase">WhatsApp</div>
                  <div className="font-display text-xl font-semibold text-charcoal">+91 99799 82229</div>
                </div>
              </div>
            </a>

            {/* Visit */}
            <div className="bg-cream-light rounded-2xl p-5 card-elegant border-elegant">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <MapPin className="text-gold" size={20} />
                </div>
                <div>
                  <div className="text-xs text-charcoal-soft tracking-widest uppercase">Visit Us</div>
                  <div className="font-display text-xl font-semibold text-charcoal">4 Branches in Surat</div>
                </div>
              </div>
              <div className="text-sm text-charcoal-soft pl-16 space-y-1">
                <div>• Adajan (HQ)</div>
                <div>• City Light</div>
                <div>• Katargam</div>
                <div>• Pandesara</div>
              </div>
            </div>

            {/* Social */}
            <div className="bg-cream-light rounded-2xl p-5 border-elegant">
              <div className="text-xs text-charcoal-soft tracking-widest uppercase mb-3">Follow Us</div>
              <div className="flex gap-3">
                <a href="https://www.instagram.com/reallife_yoga/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white hover:scale-110 transition-transform">
                  <Instagram size={16} />
                </a>
                <a href="https://www.youtube.com/@reallifeyoga" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white hover:scale-110 transition-transform">
                  <Youtube size={16} />
                </a>
                <a href="https://www.facebook.com/RealLifeYogaAdajan/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white hover:scale-110 transition-transform">
                  <Facebook size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-cream-light rounded-3xl p-12 text-center border-elegant card-elegant">
                <div className="w-20 h-20 rounded-full bg-green-100 mx-auto mb-6 flex items-center justify-center">
                  <CheckCircle className="text-green-600" size={40} />
                </div>
                <h3 className="font-display text-3xl text-maroon mb-3">Booking Received! 🙏</h3>
                <p className="text-charcoal-soft text-lg mb-6 leading-relaxed">
                  Our team will call you within 24 hours to confirm your FREE trial class.
                </p>
                <p className="font-display italic text-maroon text-lg">Om Namah Shivay 🧘</p>
                <div className="mt-6 text-xs text-charcoal-soft bg-cream-deep rounded-full inline-block px-4 py-2">
                  A WhatsApp message has been sent to confirm
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-cream-light rounded-3xl p-8 lg:p-10 border-elegant card-elegant space-y-5">
                <div className="text-center mb-6">
                  <h3 className="font-display text-3xl text-maroon">Quick Booking Form</h3>
                  <p className="text-charcoal-soft text-sm mt-1">Takes 30 seconds · No payment required</p>
                </div>

                <div>
                  <label className="block text-charcoal text-xs font-semibold tracking-widest uppercase mb-2">Full Name *</label>
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full bg-cream border border-gold/30 focus:border-maroon rounded-xl text-charcoal px-4 py-3.5 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-charcoal text-xs font-semibold tracking-widest uppercase mb-2">WhatsApp Number *</label>
                  <input
                    name="phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-cream border border-gold/30 focus:border-maroon rounded-xl text-charcoal px-4 py-3.5 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-charcoal text-xs font-semibold tracking-widest uppercase mb-2">Select Branch *</label>
                  <select
                    name="branch"
                    required
                    value={form.branch}
                    onChange={handleChange}
                    className="w-full bg-cream border border-gold/30 focus:border-maroon rounded-xl text-charcoal px-4 py-3.5 outline-none transition-all"
                  >
                    <option value="">Choose nearest branch</option>
                    <option value="Adajan">Adajan (HQ)</option>
                    <option value="City Light">City Light</option>
                    <option value="Katargam">Katargam</option>
                    <option value="Pandesara">Pandesara</option>
                  </select>
                </div>

                <div>
                  <label className="block text-charcoal text-xs font-semibold tracking-widest uppercase mb-2">Your Goal *</label>
                  <select
                    name="goal"
                    required
                    value={form.goal}
                    onChange={handleChange}
                    className="w-full bg-cream border border-gold/30 focus:border-maroon rounded-xl text-charcoal px-4 py-3.5 outline-none transition-all"
                  >
                    <option value="">What brings you here?</option>
                    <option value="Weight Loss">Weight Loss</option>
                    <option value="Stress Relief">Stress & Anxiety Relief</option>
                    <option value="Back/Joint Pain">Back / Joint Pain Relief</option>
                    <option value="General Wellness">General Wellness</option>
                    <option value="Spiritual Growth">Spiritual Growth</option>
                    <option value="Prenatal Yoga">Prenatal / Garbh Sanskar</option>
                    <option value="Blood Pressure">Blood Pressure / Chronic Condition</option>
                  </select>
                </div>

                <div>
                  <label className="block text-charcoal text-xs font-semibold tracking-widest uppercase mb-2">Preferred Time</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Morning (6–8 AM)', 'Evening (6–8 PM)'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setForm({ ...form, time: t })}
                        className={`py-3 rounded-xl text-sm border-2 transition-all ${
                          form.time === t
                            ? 'bg-maroon text-cream border-maroon font-semibold'
                            : 'bg-cream text-charcoal-soft border-gold/30 hover:border-maroon/50'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-maroon hover:bg-maroon-dark disabled:opacity-60 text-cream font-semibold py-4 rounded-full text-lg transition-all shadow-lg mt-4"
                >
                  {loading ? '🙏 Booking your class...' : 'Book My FREE Trial Class →'}
                </button>

                <p className="text-center text-charcoal-soft text-xs">
                  By booking, you agree to be contacted by Real Life Yoga. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
