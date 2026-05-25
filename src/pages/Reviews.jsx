import { Link } from 'react-router-dom'
import { Star, ArrowRight, Quote } from 'lucide-react'
import { useState } from 'react'

const reviews = [
  { name: 'Sneha J.', branch: 'City Light', stars: 5, time: '1 year ago', text: 'Felt like I am in Isha Coimbatore. The vibe is magical and super peaceful. There is something otherworldly about this place. Surat has so many studios but this one has something special.' },
  { name: 'Jagruti D.', branch: 'Adajan', stars: 5, time: '2 years ago', text: 'Can\'t express how grateful I am to Real Life Yoga studio and their instructors. The meditation has helped me so much and especially I have cured my Blood pressure with the help of Real Life Yoga classes.' },
  { name: 'Anchal P.', branch: 'City Light', stars: 5, time: '2 years ago', text: 'It\'s home away from home. Every single day it feels so proactive to just get ready for the Meditation and Yoga. Been to other studios — no one comes close to Real Life Yoga.' },
  { name: 'Jeishan S.', branch: 'Adajan', stars: 5, time: '3 years ago', text: 'Have been a part of Real Life Yoga since 5 years. It is really a life changing experience in every way. I have learnt that "True Yoga is not about the shape of your body but the shape of your life."' },
  { name: 'Kanish P.', branch: 'Katargam', stars: 5, time: '2 years ago', text: 'The positive energy at Real Life Yoga is contagious. It\'s a place where I can let go of the outside world and focus solely on nurturing my mind, body, and soul.' },
  { name: 'Bhavika V.', branch: 'Adajan', stars: 5, time: '3 years ago', text: 'There is relief in back pain and joint pain. I feel energetic. I am having benefit in weight loss and my mind is getting fresh. Real Life Yoga gave me my health back.' },
  { name: 'Ila T.', branch: 'City Light', stars: 5, time: '2 years ago', text: 'Can\'t express, how grateful I am to Real Life Yoga and their instructors and they are so kind and compassionate towards us and our challenges. Guruji\'s daily tips have helped me towards my daily life problems.' },
  { name: 'Suryakant P.', branch: 'City Light', stars: 5, time: '2 years ago', text: 'I joined Real Life Yoga City Light 18 days ago and found the best place to calm my mind, activate my body. A great place to start my journey under a very pleasant atmosphere and excellent cooperative teacher.' },
  { name: 'Anju Naik', branch: 'Pandesara', stars: 5, time: '8 months ago', text: 'Real life yoga has changed my life for good. Practising yoga has increased my strength and overall well-being. It has emotionally and mentally made me strong and relaxing too. Thanks to Guruji and entire staff.' },
  { name: 'Net Pravin', branch: 'Adajan', stars: 5, time: '2 months ago', text: 'Great yoga center with a very calm and positive environment. The trainer is very knowledgeable and explains everything clearly. I have noticed real improvement in my health and flexibility after joining.' },
  { name: 'Mamta Panwala', branch: 'City Light', stars: 5, time: '8 months ago', text: 'Real life yoga is really help me for my physical health as well as mental health. Guruji helped me to go for my spiritual journey and life path.' },
  { name: 'Vinay Desai', branch: 'Adajan', stars: 5, time: '8 months ago', text: 'Excellent engagement during daily yoga class. Feeling great to be part of Real Life Yoga. The instructors are wonderful and very attentive.' },
  { name: 'Ramji Gopal Agarwal', branch: 'City Light', stars: 5, time: '2 years ago', text: 'Real Life Yoga: Surat\'s Ultimate Destination for Mind, Body, and Soul! From the moment I stepped into this studio, I knew I was in for something special. The tranquil atmosphere, skilled instructors, and variety of classes make it a haven.' },
  { name: 'Bharti Ahuja', branch: 'Adajan', stars: 5, time: '2 years ago', text: 'My journey at Real Life Yoga has been phenomenal and so transformative. My physical and mental health has improved tremendously. Can\'t be more grateful to Guruji and the kindest instructors.' },
  { name: 'Rita Patel', branch: 'Pandesara', stars: 5, time: '2 years ago', text: 'Real life studio has become a very important part of my daily lifestyle. The sessions have become a must for routine. Have majorly improved my mental and physical health.' },
  { name: 'Mauli Tandon', branch: 'City Light', stars: 5, time: '1 year ago', text: 'This Studio is so Stunningly beautiful and yoga is in the whole classical form. Have never been this at peace. My go to place.' },
  { name: 'Megha Vyas', branch: 'Adajan', stars: 5, time: '3 years ago', text: 'Best place to calm your mind, activate your body. Very soothing ambience and best and cooperative tutors. Perfect place to start your journey in yoga.' },
  { name: 'Saurabh Patel', branch: 'City Light', stars: 5, time: '2 years ago', text: 'Wonderful experience. 1 year with this class. Feel very energetic now. Improved my work and strength.' },
  { name: 'Heena Satasiya', branch: 'Katargam', stars: 5, time: '1 year ago', text: 'Surat\'s best Yoga studio. Super disciplined and the instructors are absolutely fantastic. Highly recommended for anyone serious about wellness.' },
  { name: 'Punit Narang', branch: 'Adajan', stars: 5, time: '2 years ago', text: 'Can\'t be more satisfied with the EXPERIENCE at Real Life Yoga. So energetic these days, no one to thank but Real Life Yoga Instructors.' },
  { name: 'Sushil Verma', branch: 'City Light', stars: 5, time: '2 years ago', text: 'Real Life Yoga has truly revolutionized my approach to mental wellness. The transformative power of their classes and workshops is simply unparalleled.' },
  { name: 'Cool Daddy', branch: 'Pandesara', stars: 5, time: '1 year ago', text: 'Yoga and Pranayama — what could be better combination? Real Life Yoga gives both in one place with excellent guidance.' },
  { name: 'Neha Parikh', branch: 'Adajan', stars: 5, time: '1 month ago', text: 'Real Life Yoga studio is home away from home. Such a compassionate team, has always supported us and helped us with our daily life challenges and health. Thanks to the meditation sessions and retreats.' },
  { name: 'Premlata Singhania', branch: 'City Light', stars: 5, time: '1 month ago', text: 'Was able to better up my lifestyle, not just diet but yoga and pranayam too. Got the whole package!' },
  { name: 'Anju Phatnani', branch: 'Adajan', stars: 5, time: '1 month ago', text: 'Mind calmness, body fitness and positive thinking. Nature loving atmosphere. Perfect place for transformation.' },
  { name: 'Nehalochan Ramani', branch: 'Pandesara', stars: 5, time: '1 month ago', text: 'It\'s yoga which makes inner healing and outside body healing together. Will make you connect to your soul and make body movements at the same time.' },
  { name: 'Sonu Danecha', branch: 'Katargam', stars: 5, time: '1 month ago', text: 'Surat\'s best yoga class. Period. The teachers, the atmosphere, the results — everything is top notch.' },
  { name: 'Sneha Jhawar', branch: 'City Light', stars: 5, time: '1 year ago', text: 'Surat has so many studios, but this has something magical about it. Felt like I am in Isha Coimbatore. The Vibe is super peaceful.' },
  { name: 'Mayani N.', branch: 'Adajan', stars: 5, time: '1 year ago', text: 'I had very good experience by doing yoga and meditation provided by Real Life Yoga. It also helped me lose weight and keep blood pressure under control.' },
  { name: 'Selina B.', branch: 'City Light', stars: 5, time: '1 year ago', text: 'I happened to walk in early one morning. Something caught my attention. While I sat for a 30 minute meditation, I felt complete transformation.' },
  { name: 'Anuj Manihar', branch: 'Adajan', stars: 5, time: '2 years ago', text: 'The positive energy at Real Life Yoga is contagious. It\'s a place where I can let go of the outside world and focus solely on nurturing my mind, body, and soul.' },
  { name: 'Krishna V.', branch: 'Pandesara', stars: 5, time: '2 years ago', text: 'Real Life Yoga has truly revolutionized my approach to mental wellness. The transformative power of their classes and workshops is simply unparalleled.' },
]

export default function Reviews() {
  const [filter, setFilter] = useState('All')
  const branches = ['All', 'Adajan', 'City Light', 'Katargam', 'Pandesara']
  const filtered = filter === 'All' ? reviews : reviews.filter(r => r.branch === filter)

  return (
    <div className="bg-cream texture-paper">

      {/* Header */}
      <section className="py-20 lg:py-28 text-center bg-cream-light border-b border-gold/20">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-gold-deep text-xs tracking-[0.4em] uppercase font-semibold">Member Stories</span>
          <h1 className="font-display text-5xl lg:text-7xl font-semibold text-charcoal mt-4 leading-tight">
            What Our Members<br />
            <span className="italic text-gradient-maroon">Say About Us</span>
          </h1>

          {/* Rating summary */}
          <div className="mt-10 inline-flex items-center gap-6 bg-cream-light shadow-lg rounded-2xl px-8 py-5 border-elegant">
            <div>
              <div className="font-display text-6xl font-bold text-gold">5.0</div>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#C8922A" className="text-gold" />)}
              </div>
            </div>
            <div className="text-left border-l border-gold/30 pl-6">
              <div className="text-charcoal-soft text-sm">Based on</div>
              <div className="font-display text-3xl font-bold text-maroon">200+ Reviews</div>
              <div className="text-charcoal-soft text-xs">on Google</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter pills */}
      <section className="py-8 sticky top-[60px] lg:top-[88px] bg-cream/95 backdrop-blur-md z-30 border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-4 flex gap-2 overflow-x-auto">
          {branches.map((b) => (
            <button
              key={b}
              onClick={() => setFilter(b)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                filter === b
                  ? 'bg-maroon text-cream shadow-md'
                  : 'bg-cream-light text-charcoal-soft hover:bg-gold/10 border-elegant'
              }`}
            >
              {b} {b !== 'All' && <span className="text-xs opacity-60">Branch</span>}
            </button>
          ))}
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r, i) => (
              <div key={i} className="bg-cream-light rounded-2xl p-6 card-elegant border-elegant relative">
                {/* Quote icon */}
                <Quote className="absolute top-4 right-4 text-gold/20" size={32} />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(r.stars)].map((_, i) => <Star key={i} size={14} fill="#C8922A" className="text-gold" />)}
                </div>

                {/* Text */}
                <p className="text-charcoal-soft leading-relaxed mb-6 text-sm">
                  "{r.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gold/15">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-maroon to-maroon-dark flex items-center justify-center text-cream font-display font-semibold">
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-charcoal text-sm">{r.name}</div>
                    <div className="text-xs text-charcoal-soft">{r.branch} Branch · {r.time}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-charcoal-soft">No reviews from this branch yet.</div>
          )}
        </div>
      </section>

      {/* Google Reviews CTA */}
      <section className="py-16 bg-cream-deep text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h3 className="font-display text-3xl text-charcoal mb-4">Read All 200+ Reviews on Google</h3>
          <p className="text-charcoal-soft mb-6">See what every member has experienced at Real Life Yoga.</p>
          <a
            href="https://www.google.com/search?q=Real+Life+Yoga+Surat+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-cream-light hover:bg-cream shadow-md hover:shadow-lg text-charcoal font-semibold px-8 py-3 rounded-full transition-all border-elegant"
          >
            <span className="font-bold text-blue-600">G</span>oogle Reviews →
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-maroon text-cream text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-3xl lg:text-5xl font-semibold mb-4">Be the Next Story.</h2>
          <p className="text-cream/80 mb-8 text-lg">Join the 1000+ members who transformed their lives.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal font-semibold px-10 py-4 rounded-full transition-all">
            Book FREE Trial Class <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
