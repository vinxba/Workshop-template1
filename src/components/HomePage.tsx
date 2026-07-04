import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Clock, Headphones, Users, Award, CheckCircle, Star, Phone, ChevronRight, Zap, Wrench, PaintBucket } from 'lucide-react'
import EmergencyBanner from './EmergencyBanner'

const services = [
  { title: 'Exterior Detailing', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', icon: <PaintBucket className="w-7 h-7" />, color: 'from-amber-500/20' },
  { title: 'Interior Detailing', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', icon: <Wrench className="w-7 h-7" />, color: 'from-blue-500/20' },
  { title: 'Paint Correction', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', icon: <PaintBucket className="w-7 h-7" />, color: 'from-purple-500/20' },
  { title: 'Engine Diagnostics & Repair', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', icon: <Wrench className="w-7 h-7" />, color: 'from-red-500/20' },
  { title: 'Electrical System Repairs', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', icon: <Zap className="w-7 h-7" />, color: 'from-yellow-500/20' },
  { title: 'Suspension & Brake Services', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', icon: <Shield className="w-7 h-7" />, color: 'from-green-500/20' },
]

const testimonials = [
  {
    name: 'Harumi Hava',
    role: 'Car Owner',
    text: 'Choosing Travice was one of the best decisions I made for my car. Their expert team meticulously cleaned and polished every scratch. The result was simply breathtaking.',
    rating: 5,
    initials: 'HH',
  },
  {
    name: 'James Mitchell',
    role: 'Fleet Manager',
    text: 'Outstanding service and attention to detail. They handle our entire fleet of 20+ vehicles and the quality is always consistent. Highly recommend their services.',
    rating: 5,
    initials: 'JM',
  },
  {
    name: 'Sarah Anderson',
    role: 'Tesla Model 3 Owner',
    text: 'The paint correction service brought my car back to showroom condition. Professional team, honest pricing, and incredible results. Will definitely be back!',
    rating: 5,
    initials: 'SA',
  },
]

export default function HomePage() {
  return (
    <div>
      {/* ===== SECTION 1: HERO ===== */}
      <section className="relative min-h-[650px] flex items-center overflow-hidden">
        {/* Layered background */}
        <div className="absolute inset-0 bg-navy" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent z-10" />
        {/* Decorative circles */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-40 w-64 h-64 bg-gold/3 rounded-full blur-2xl" />
        {/* Car silhouette */}
        <svg className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[65%] h-auto opacity-[0.07] text-white z-[5]" viewBox="0 0 800 300" fill="currentColor">
          <path d="M150,200 Q200,120 300,110 Q400,100 500,110 Q600,120 650,200 L660,210 Q680,220 700,220 L720,220 Q740,220 750,210 L760,200 Q770,190 760,180 L740,170 Q720,150 680,140 L620,130 Q580,90 500,70 Q420,55 340,70 Q260,90 220,130 L160,140 Q120,150 100,170 L80,180 Q70,190 80,200 L90,210 Q100,220 120,220 L140,220 Q145,220 150,210 Z M200,210 A30,30 0 1,1 260,210 A30,30 0 1,1 200,210 Z M600,210 A30,30 0 1,1 660,210 A30,30 0 1,1 600,210 Z"/>
        </svg>

        <div className="relative z-20 max-w-7xl mx-auto px-4 py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              <span className="text-gold text-xs font-semibold tracking-widest uppercase">Drive With Confidence</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
              Premium Car{' '}
              <span className="text-gold relative">
                Detailing
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                  <path d="M2 6C50 2 150 2 198 6" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
                </svg>
              </span>
              <br />& Repair{' '}
              <span className="text-gold relative">
                Solutions
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                  <path d="M2 6C50 2 150 2 198 6" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
                </svg>
              </span>
            </h1>
            <p className="text-gray-400 text-lg mb-10 max-w-lg leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/appointment"
                className="group inline-flex items-center gap-2 bg-gold text-navy font-bold px-8 py-4 rounded-xl hover:bg-gold-dark transition-all shadow-lg shadow-gold/20 hover:shadow-gold/30"
              >
                MAKE APPOINTMENT
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-white font-medium px-8 py-4 rounded-xl border-2 border-white/15 hover:border-gold/40 hover:text-gold transition-all"
              >
                READ MORE
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 2: STATS COUNTER ===== */}
      <section className="relative bg-navy-lighter border-y border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-gold/5" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
            {[
              { number: '250+', label: 'Projects Complete', icon: <CheckCircle className="w-5 h-5 text-gold" /> },
              { number: '1.5K', label: 'Happy Customers', icon: <Users className="w-5 h-5 text-gold" /> },
              { number: '15+', label: 'Years Experience', icon: <Clock className="w-5 h-5 text-gold" /> },
              { number: '50+', label: 'Awards Won', icon: <Award className="w-5 h-5 text-gold" /> },
            ].map((stat, i) => (
              <div key={i} className="py-8 px-6 text-center">
                <div className="flex justify-center mb-2">{stat.icon}</div>
                <p className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.number}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: FEATURE CARDS ===== */}
      <section className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Shield className="w-8 h-8" />, title: 'Expertise & Professional', desc: 'Duismod dictum id mattis purus laboris dapibus. Our certified technicians bring years of experience.', bg: 'from-amber-500/10' },
              { icon: <Clock className="w-8 h-8" />, title: '24/7 Ready Support', desc: 'Duismod dictum id mattis purus laboris dapibus. We are always available when you need us.', bg: 'from-blue-500/10' },
              { icon: <Headphones className="w-8 h-8" />, title: 'Free Consulting', desc: 'Duismod dictum id mattis purus laboris dapibus. Get expert advice before any service.', bg: 'from-green-500/10' },
            ].map((f, i) => (
              <div key={i} className="group relative bg-navy-light border border-white/10 rounded-2xl p-8 text-center hover:border-gold/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/5">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-b from-gold/20 to-transparent rounded-2xl rotate-45 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`relative w-16 h-16 mx-auto mb-5 bg-gradient-to-br ${f.bg} to-transparent rounded-2xl flex items-center justify-center text-gold`}>
                  {f.icon}
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: WHO WE ARE + CONTACT ===== */}
      <section className="bg-navy-light relative overflow-hidden">
        {/* Decorative element */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative max-w-7xl mx-auto px-4 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold text-sm font-semibold tracking-widest uppercase">Who We Are ?</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-6 leading-tight">
                Car Detailing And Repair Services You Can Rely On
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                Proin id erat pharetra, consectetur est at, tincidunt turpis. Nullam ac purus velit. Curabitur a consectetur enim. Vestibulum feugiat quis nisi volutpat rhoncus. Nulla non augue neque. Pellentesque molestie tincidunt felis vel commodo.
              </p>

              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white text-sm font-medium">Client Satisfaction</span>
                  <span className="text-gold text-sm font-bold">90%</span>
                </div>
                <div className="w-full h-2.5 bg-navy rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-gold to-gold-dark rounded-full relative" style={{ width: '90%' }}>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-gold rounded-full shadow-lg shadow-gold/40" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="flex items-center gap-3 bg-navy/50 rounded-xl p-3">
                  <div className="w-11 h-11 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-white text-sm font-medium">Professional & Creative Staff</span>
                </div>
                <div className="flex items-center gap-3 bg-navy/50 rounded-xl p-3">
                  <div className="w-11 h-11 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-white text-sm font-medium">Warrantees & Guarantees</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 bg-gold text-navy font-bold px-7 py-3.5 rounded-xl hover:bg-gold-dark transition-all text-sm shadow-lg shadow-gold/20"
                >
                  READ MORE
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="tel:+1234567890" className="inline-flex items-center gap-2.5 text-white font-medium hover:text-gold transition-colors text-sm">
                  <span className="w-10 h-10 border-2 border-white/20 rounded-full flex items-center justify-center hover:border-gold/40 transition-colors">
                    <Phone className="w-4 h-4" />
                  </span>
                  +123-456-7890
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-navy border border-white/10 rounded-2xl p-8 shadow-2xl shadow-black/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-gold-dark to-gold" />
              <h3 className="text-white font-bold text-xl mb-6">Request A Service</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-gray-400 text-sm mb-1.5 font-medium">Name</label>
                  <input
                    type="text"
                    placeholder="Your name here"
                    className="w-full bg-navy-lighter border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1.5 font-medium">Email</label>
                  <input
                    type="email"
                    placeholder="Your email here"
                    className="w-full bg-navy-lighter border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1.5 font-medium">Message</label>
                  <textarea
                    placeholder="Input Message Here"
                    rows={4}
                    className="w-full bg-navy-lighter border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gold text-navy font-bold py-3.5 rounded-xl hover:bg-gold-dark transition-all flex items-center justify-center gap-2 shadow-lg shadow-gold/20"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                  REQUEST A SERVICE
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: OUR SERVICES ===== */}
      <section id="services" className="bg-navy relative">
        <div className="max-w-7xl mx-auto px-4 py-24">
          <div className="text-center mb-14">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Our Services</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 leading-tight">
              Delivering <span className="text-gold">Superior</span> Car Detailing
              <br />& Repair <span className="text-gold">Solutions</span>
            </h2>
            <p className="text-gray-400 text-base max-w-xl mx-auto mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service, i) => (
              <div key={i} className="group bg-navy-light border border-white/10 rounded-2xl overflow-hidden hover:border-gold/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/5">
                <div className={`relative h-56 bg-gradient-to-br ${service.color} to-navy-light flex items-center justify-center overflow-hidden`}>
                  <div className="text-gold/20 group-hover:text-gold/30 transition-all group-hover:scale-110 duration-500">
                    {service.icon}
                  </div>
                  <div className="absolute top-4 right-4 w-12 h-12 bg-gold rounded-xl flex items-center justify-center shadow-lg shadow-gold/20 text-navy">
                    {service.icon}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-6">
                  <h3 className="text-white font-bold text-lg mb-2">{service.title}</h3>
                  <p className="text-gray-400 text-sm mb-5 leading-relaxed">{service.desc}</p>
                  <Link to="/services" className="group/link inline-flex items-center gap-2 text-gold text-sm font-bold hover:gap-3 transition-all">
                    READ MORE <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 6: WHY CHOOSE US ===== */}
      <section className="bg-navy-light relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        <div className="relative max-w-7xl mx-auto px-4 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Side */}
            <div className="relative">
              <div className="bg-gradient-to-br from-navy to-navy-lighter rounded-2xl overflow-hidden h-[480px] border border-white/10 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/8 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[120px] opacity-10">🏎️</span>
                </div>
                {/* Floating badge */}
                <div className="absolute bottom-6 left-6 bg-gold rounded-xl px-6 py-4 shadow-xl shadow-gold/20">
                  <p className="text-3xl font-bold text-navy">15+</p>
                  <p className="text-navy/70 text-xs font-medium">Years of Excellence</p>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div>
              <span className="text-gold text-sm font-semibold tracking-widest uppercase">Why Choose Us ?</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-6 leading-tight">
                Unleash The Sparkle, Car Detailing And Repair Excellence
              </h2>
              <p className="text-gray-400 leading-relaxed mb-10">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
              </p>

              <div className="space-y-7">
                {[
                  { icon: <Award className="w-6 h-6" />, title: 'Expertise & Experience', desc: 'Our team brings years of professional experience to every car we service.' },
                  { icon: <CheckCircle className="w-6 h-6" />, title: 'Attention To Detail', desc: 'Every detail matters. We treat your car as if it were our own.' },
                  { icon: <Star className="w-6 h-6" />, title: 'Customer Satisfaction', desc: 'Your satisfaction is our top priority. 90% client satisfaction rate.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-5 group">
                    <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center shrink-0 text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 7: PROMO CTA ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold via-gold-dark to-gold" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-2 border-white rounded-full" />
          <div className="absolute bottom-10 right-20 w-60 h-60 border-2 border-white rounded-full" />
          <div className="absolute top-1/2 left-1/3 w-20 h-20 border-2 border-white rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-navy mb-1">
                Use Our Services &
              </h3>
              <h3 className="text-2xl md:text-3xl font-bold text-navy/80">
                Get <span className="text-white font-extrabold">25% Cut Off</span> For Every Service Until August
              </h3>
            </div>
            <Link
              to="/appointment"
              className="shrink-0 inline-flex items-center gap-2 bg-navy text-gold font-bold px-8 py-4 rounded-xl hover:bg-navy-light transition-colors shadow-xl shadow-black/20"
            >
              MAKE AN APPOINTMENT NOW
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SECTION 8: TESTIMONIALS PREVIEW ===== */}
      <section className="bg-navy relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold/3 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 py-24">
          <div className="text-center mb-14">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Testimonial</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
              What They Say <span className="text-gold">About Us</span> ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {testimonials.map((t, i) => (
              <div key={i} className="group bg-navy-light border border-white/10 rounded-2xl p-7 hover:border-gold/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/5 relative">
                <div className="text-gold/15 text-7xl font-serif absolute top-3 left-5 group-hover:text-gold/25 transition-colors">"</div>
                {/* Stars */}
                <div className="flex items-center gap-1 mb-4 relative z-10">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 relative z-10 min-h-[80px]">
                  {t.text}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5 relative z-10">
                  <div className="w-11 h-11 bg-gradient-to-br from-gold/30 to-gold/10 rounded-full flex items-center justify-center">
                    <span className="text-gold font-bold text-sm">{t.initials}</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/testimonials"
              className="group inline-flex items-center gap-2 bg-gold/10 text-gold font-bold px-8 py-3.5 rounded-xl border border-gold/20 hover:bg-gold hover:text-navy transition-all"
            >
              VIEW ALL TESTIMONIALS
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SECTION 9: EMERGENCY BANNER ===== */}
      <EmergencyBanner />
    </div>
  )
}
