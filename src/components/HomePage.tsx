import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Clock, Headphones, Users, Award, CheckCircle, Star, Phone, ChevronRight, Zap, Wrench, PaintBucket } from 'lucide-react'
import EmergencyBanner from './EmergencyBanner'

const services = [
  { 
    title: 'Exterior Detailing', 
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', 
    icon: <PaintBucket className="w-6 h-6" />, 
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Interior Detailing', 
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', 
    icon: <Wrench className="w-6 h-6" />, 
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Paint Correction', 
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', 
    icon: <PaintBucket className="w-6 h-6" />, 
    image: 'https://images.unsplash.com/photo-1528597469186-bddab681a37f?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Engine Diagnostics & Repair', 
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', 
    icon: <Wrench className="w-6 h-6" />, 
    image: 'https://images.unsplash.com/photo-1528597469186-bddab681a37f?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Electrical System Repairs', 
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', 
    icon: <Zap className="w-6 h-6" />, 
    image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Suspension & Brake Services', 
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.', 
    icon: <Shield className="w-6 h-6" />, 
    image: 'https://images.unsplash.com/photo-1708805282683-50a060eba80f?auto=format&fit=crop&w=800&q=80' 
  },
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

interface RevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right'
}

// Upgraded high-end tracking reveal engine
function Reveal({ children, delay = 0, className = '', direction = 'up' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const directions = {
    up: 'translate-y-12',
    down: '-translate-y-12',
    left: 'translate-x-12',
    right: '-translate-x-12',
  }

  return (
    <div
      ref={ref}
      className={`transition-all duration-[1000ms] cubic-bezier(0.16, 1, 0.3, 1) will-change-[transform,opacity] ${
        visible ? 'opacity-100 translate-y-0 translate-x-0 scale-100' : `opacity-0 ${directions[direction]} scale-[0.97]`
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-navy selection:bg-gold selection:text-navy">
      
      {/* ===== SECTION 1: HERO (IMPACT ANIMATION) ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 scale-105 animate-[subtle-zoom_20s_ease-out_infinite]">
          <img
            src="https://images.unsplash.com/photo-1619431856706-ca2cc58258f6?auto=format&fit=crop&w=1600&q=80"
            alt="Freshly detailed luxury car"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-navy/75 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent z-10" />
        
        {/* Neon Dynamic Glow Blobs */}
        <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-gold/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px]" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 w-full py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-gold/20 to-amber-500/5 border border-gold/30 rounded-full px-4 py-1.5 mb-8 animate-[fade-in_1s_ease-out]">
              <span className="w-2 h-2 bg-gold rounded-full animate-ping" />
              <span className="text-gold text-xs font-bold tracking-widest uppercase">Drive With Perfection</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black text-white tracking-tight leading-[0.95] mb-8">
              Premium Car<br />
              <span className="bg-gradient-to-r from-gold via-amber-300 to-white bg-clip-text text-transparent">
                Detailing
              </span> 
              <span className="text-white"> & Repair</span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-xl leading-relaxed animate-[fade-in_1.2s_ease-out]">
              Experience master-level automotive restoration. From precision paint corrections to complex system updates, we define modern vehicle care.
            </p>
            
            <div className="flex flex-wrap items-center gap-5">
              <Link
                to="/appointment"
                className="group relative inline-flex items-center gap-3 bg-gold text-navy font-black px-9 py-5 rounded-xl overflow-hidden hover:bg-amber-400 transition-all shadow-2xl shadow-gold/20"
              >
                MAKE APPOINTMENT
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-white font-semibold px-9 py-5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all"
              >
                EXPLORE SOLUTIONS
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 2: STATS COUNTER (CLEAN MATRIX) ===== */}
      <section className="relative bg-navy-lighter border-y border-white/5 z-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
            {[
              { number: '250+', label: 'Projects Complete', icon: <CheckCircle className="w-5 h-5 text-gold" /> },
              { number: '1.5K', label: 'Happy Customers', icon: <Users className="w-5 h-5 text-gold" /> },
              { number: '15+', label: 'Years Experience', icon: <Clock className="w-5 h-5 text-gold" /> },
              { number: '50+', label: 'Awards Won', icon: <Award className="w-5 h-5 text-gold" /> },
            ].map((stat, i) => (
              <div key={i} className="py-12 px-6 text-center group hover:bg-navy-light/40 transition-colors duration-500">
                <div className="flex justify-center mb-3 transform group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                <p className="text-4xl font-black text-white tracking-tight mb-1">{stat.number}</p>
                <p className="text-gray-500 text-sm font-medium tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: FEATURE CARDS (TRENDING BENTO GRID) ===== */}
      <section className="bg-navy py-24 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Shield className="w-8 h-8" />, title: 'Expertise & Professional', desc: 'Certified master technicians matching complex engineering frameworks across all luxury configurations.', bg: 'from-amber-500/20' },
              { icon: <Clock className="w-8 h-8" />, title: '24/7 Ready Support', desc: 'Instant dispatch schedules and persistent update status systems ready when emergencies unfold.', bg: 'from-blue-500/20' },
              { icon: <Headphones className="w-8 h-8" />, title: 'Free Consulting', desc: 'Transparent full diagnostics framework walkthroughs compiled before configuration execution layers.', bg: 'from-green-500/20' },
            ].map((f, i) => (
              <Reveal key={i} delay={i * 150} direction="up">
                <div className="group relative h-full bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 rounded-3xl p-8 hover:border-gold/40 transition-all duration-500 hover:-translate-y-1.5 shadow-xl hover:shadow-gold/[0.02]">
                  <div className={`w-14 h-14 mb-6 bg-gradient-to-br ${f.bg} to-transparent rounded-2xl flex items-center justify-center text-gold shadow-inner`} >
                    {f.icon}
                  </div>
                  <h3 className="text-white font-bold text-2xl mb-4 tracking-tight">{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: WHO WE ARE + CONTACT ===== */}
      <section className="bg-navy-light relative py-24">
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <Reveal direction="left">
              <div>
                <span className="text-gold text-xs font-bold tracking-widest uppercase bg-gold/10 px-3 py-1 rounded-full">Who We Are</span>
                <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-8 tracking-tight leading-tight">
                  Car Detailing & Repairs You Can Count On.
                </h2>
                <p className="text-gray-400 leading-relaxed mb-10 text-base">
                  We integrate premier cosmetic enhancement solutions with meticulous technical operations. From internal component overhauls to factory-grade optical corrections, your asset receives top-tier care.
                </p>

                {/* Animated Progress Track */}
                <div className="mb-10 group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white text-sm font-semibold tracking-wide">Client Satisfaction Status</span>
                    <span className="text-gold text-sm font-black">99.4%</span>
                  </div>
                  <div className="w-full h-2 bg-navy rounded-full overflow-hidden p-[1px]">
                    <div className="h-full bg-gradient-to-r from-gold via-amber-400 to-gold rounded-full relative w-0 animate-[progress_2s_ease-out_forward]" style={{ width: '99%' }} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  <div className="flex items-center gap-4 bg-navy/40 border border-white/5 rounded-2xl p-4 hover:border-white/10 transition-colors">
                    <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold"><Users className="w-5 h-5" /></div>
                    <span className="text-white text-sm font-semibold">Certified Craftsmen</span>
                  </div>
                  <div className="flex items-center gap-4 bg-navy/40 border border-white/5 rounded-2xl p-4 hover:border-white/10 transition-colors">
                    <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold"><Award className="w-5 h-5" /></div>
                    <span className="text-white text-sm font-semibold">Lifetime Diagnostics Warranty</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <Link to="/about" className="bg-gold text-navy font-black px-8 py-4 rounded-xl hover:bg-amber-400 transition-all text-sm shadow-xl shadow-gold/10">
                    READ STORY
                  </Link>
                  <a href="tel:+1234567890" className="inline-flex items-center gap-3 text-white font-bold hover:text-gold transition-colors group">
                    <span className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center group-hover:border-gold/50 transition-colors bg-white/5">
                      <Phone className="w-4 h-4" />
                    </span>
                    +123-456-7890
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Glassmorphic Live Request Engine */}
            <Reveal direction="right" delay={200}>
              <div className="bg-navy border border-white/10 rounded-3xl p-8 lg:p-10 shadow-2xl shadow-black/40 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />
                <h3 className="text-white font-black text-2xl mb-2 tracking-tight">Request Service Deck</h3>
                <p className="text-gray-500 text-xs mb-8">System response queues typically clear under 4 minutes.</p>
                
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <input type="text" placeholder="Your full name" className="w-full bg-navy-lighter border border-white/5 rounded-xl px-5 py-4 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all" />
                  </div>
                  <div>
                    <input type="email" placeholder="Secure email channel" className="w-full bg-navy-lighter border border-white/5 rounded-xl px-5 py-4 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all" />
                  </div>
                  <div>
                    <textarea placeholder="Specify asset status & requested adjustments..." rows={4} className="w-full bg-navy-lighter border border-white/5 rounded-xl px-5 py-4 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all resize-none" />
                  </div>
                  <button type="submit" className="w-full bg-gradient-to-r from-gold to-amber-500 text-navy font-black py-4 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-xl shadow-gold/10">
                    DISPATCH INTERACTION DECK
                  </button>
                </form>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ===== SECTION 5: SERVICES (HOVER MOTION LAB) ===== */}
      <section id="services" className="bg-navy py-24 relative">
        <div className="max-w-7xl mx-auto px-4">
          <Reveal direction="up">
            <div className="text-center mb-20">
              <span className="text-gold text-xs font-bold tracking-widest uppercase bg-gold/10 px-3 py-1 rounded-full">Our Blueprint</span>
              <h2 className="text-4xl md:text-6xl font-black text-white mt-4 tracking-tight leading-none">
                Precision Systems & Solutions.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <Reveal key={i} delay={i * 100} direction="up">
                <div className="group bg-navy-light/40 border border-white/5 hover:border-gold/30 rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 shadow-xl hover:shadow-black/50">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-110 group-hover:rotate-1"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent transition-opacity group-hover:opacity-90" />
                    
                    {/* Floating Tech Badges */}
                    <div className="absolute top-5 right-5 w-12 h-12 bg-navy/60 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-navy group-hover:rotate-12 shadow-lg">
                      {service.icon}
                    </div>
                  </div>
                  
                  <div className="p-8 relative">
                    <h3 className="text-white font-bold text-xl mb-3 tracking-tight group-hover:text-gold transition-colors">{service.title}</h3>
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed min-h-[60px]">{service.desc}</p>
                    <Link to="/services" className="inline-flex items-center gap-2 text-gold text-sm font-bold tracking-wider group/lnk">
                      ANALYZE SPECS <ArrowRight className="w-4 h-4 transition-transform group-hover/lnk:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 6: WHY CHOOSE US ===== */}
      <section className="bg-navy-light py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <Reveal direction="left">
              <div className="relative group rounded-3xl overflow-hidden h-[540px] border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1632733711679-529326f6db12?auto=format&fit=crop&w=1200&q=80"
                  alt="Detailing expert"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 bg-navy/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl">
                  <p className="text-4xl font-black text-gold tracking-tighter">15+ YRS</p>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Operational Range</p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={150}>
              <div>
                <span className="text-gold text-xs font-bold tracking-widest uppercase bg-gold/10 px-3 py-1 rounded-full">Operational Values</span>
                <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-8 tracking-tight">
                  Uncompromised Execution Parameters.
                </h2>

                <div className="space-y-6">
                  {[
                    { icon: <Award className="w-5 h-5" />, title: 'Elite Component Access', desc: 'We deploy specialized ceramic matrix formulations and verified factory hardware elements exclusively.' },
                    { icon: <CheckCircle className="w-5 h-5" />, title: 'Microscopic Tolerances', desc: 'Every calculation, paint gauge mapping step, and surface clearing process is cross-verified via strict diagnostic criteria.' },
                    { icon: <Star className="w-5 h-5" />, title: 'Client Centric Protocols', desc: 'Secure asset tracking systems keep you connected to your vehicles updates throughout every phase.' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-5 p-4 rounded-2xl hover:bg-navy/40 border border-transparent hover:border-white/5 transition-all duration-300">
                      <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg mb-1.5 tracking-tight">{item.title}</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ===== SECTION 7: PROMO CTA ===== */}
      <section className="relative overflow-hidden bg-gradient-to-r from-gold via-amber-400 to-yellow-500 py-20 z-20 shadow-2xl">
        <div className="relative max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div>
            <h3 className="text-3xl md:text-5xl font-black text-navy tracking-tight mb-2">
              Exclusive Allocation Framework
            </h3>
            <p className="text-navy/80 text-lg font-medium">
              Secure priority bookings directly online and unlock premium configurations.
            </p>
          </div>
          <Link
            to="/appointment"
            className="group shrink-0 inline-flex items-center gap-3 bg-navy text-gold font-black px-10 py-5 rounded-2xl hover:bg-navy-lighter transition-all shadow-2xl shadow-black/30 text-sm tracking-wider"
          >
            INITIALIZE PRIORITY ACCESS
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ===== SECTION 8: TESTIMONIALS ===== */}
      <section className="bg-navy py-24 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-gold text-xs font-bold tracking-widest uppercase bg-gold/10 px-3 py-1 rounded-full">Transmissions</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mt-4 tracking-tight"> Verified Operator Feedback.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {testimonials.map((t, i) => (
              <div key={i} className="group bg-gradient-to-b from-white/[0.02] to-transparent border border-white/5 rounded-3xl p-8 hover:border-gold/20 transition-all duration-500 relative">
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-8 min-h-[90px] font-medium">"{t.text}"</p>
                
                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center border border-gold/20">
                    <span className="text-gold font-black text-sm">{t.initials}</span>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm tracking-tight">{t.name}</p>
                    <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/testimonials" className="inline-flex items-center gap-2 bg-white/[0.03] text-white border border-white/15 px-8 py-4 rounded-xl hover:bg-gold hover:text-navy hover:border-gold font-bold transition-all text-sm tracking-wider">
              BROWSE DEEPER METRICS <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </div>
  )
}