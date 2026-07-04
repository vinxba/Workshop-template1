import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import PageBanner from './PageBanner'
import EmergencyBanner from './EmergencyBanner'

const services = [
  {
    title: 'Exterior Detailing',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    icon: '🚗',
    image: 'https://images.unsplash.com/photo-1632823469850-2f77dd9c7f93?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Interior Detailing',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    icon: '🪑',
    image: 'https://images.unsplash.com/photo-1605437241278-c1806d14a4d9?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Paint Correction',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    icon: '🎨',
    image: 'https://images.unsplash.com/photo-1528597469186-bddab681a37f?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Engine Diagnostics & Repair',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    icon: '🔧',
    image: 'https://images.unsplash.com/photo-1632733711679-529326f6db12?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Electrical System Repairs',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    icon: '⚡',
    image: 'https://images.unsplash.com/photo-1708805282695-ef186db20192?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Suspension & Brake Services',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    icon: '🛞',
    image: 'https://images.unsplash.com/photo-1708805282683-50a060eba80f?auto=format&fit=crop&w=900&q=80',
  },
]

const steps = [
  { num: '01', title: 'Make An Appointment', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.' },
  { num: '02', title: 'Tell Us What You Need', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.' },
  { num: '03', title: 'We Will Work With Your Car', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.' },
]

const fallbackImage = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
    <rect width="100%" height="100%" fill="#111827" />
    <rect x="40" y="40" width="820" height="520" rx="28" fill="#1f2937" stroke="#f59e0b" stroke-width="4" />
    <circle cx="720" cy="170" r="90" fill="#f59e0b" opacity="0.15" />
    <path d="M240 390h420c24 0 44-20 44-44V252c0-24-20-44-44-44H240c-24 0-44 20-44 44v94c0 24 20 44 44 44Z" fill="#f59e0b" opacity="0.2" />
    <path d="M262 346 418 224l76 97 82-121 82 168Z" fill="#f59e0b" opacity="0.9" />
    <text x="450" y="320" text-anchor="middle" fill="#f59e0b" font-size="60" font-family="Arial, sans-serif" font-weight="700">Service</text>
    <text x="450" y="380" text-anchor="middle" fill="#f3f4f6" font-size="26" font-family="Arial, sans-serif">Image unavailable</text>
  </svg>
`)}`

// Lightweight scroll-reveal wrapper — fades + rises into place the first time
// it enters the viewport, then stays put. No animation libraries required.
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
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
      { threshold: 0.15 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function ServicesPage() {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({})
  const [heroImageFailed, setHeroImageFailed] = useState(false)

  const handleImageError = (index: number) => {
    setFailedImages((prev) => ({ ...prev, [index]: true }))
  }

  return (
    <div>
      <PageBanner title="Services" breadcrumbs={[{ label: 'Services' }]} />

      {/* Services Intro */}
      <section id="services-list" className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="text-gold text-sm font-semibold tracking-widest uppercase">Our Services</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
                  Delivering <span className="text-gold">Superior</span> Car Detailing & Repair <span className="text-gold">Solutions</span>
                </h2>
              </div>
              <p className="text-gray-400 text-sm max-w-md">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group bg-navy-light border border-white/10 rounded-xl overflow-hidden hover:border-gold/30 hover:-translate-y-1 transition-all duration-300">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={failedImages[i] ? fallbackImage : service.image}
                      alt={service.title}
                      loading="lazy"
                      onError={() => handleImageError(i)}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-navy/10" />
                    <div className="absolute top-4 right-4 w-12 h-12 bg-gold rounded-xl flex items-center justify-center shadow-lg shadow-gold/20 transition-transform duration-300 group-hover:rotate-6">
                      <span className="text-xl">{service.icon}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-white font-semibold text-lg mb-3">{service.title}</h3>
                    <p className="text-gray-400 text-sm mb-5 leading-relaxed">{service.desc}</p>
                    <Link to="/contact" className="inline-flex items-center gap-2 text-gold text-sm font-semibold hover:gap-3 transition-all">
                      READ MORE <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div>
                <span className="text-gold text-sm font-semibold tracking-widest uppercase">How It Works</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-8">
                  We Always Happy To Serve You
                </h2>

                <div className="space-y-8">
                  {steps.map((step, i) => (
                    <Reveal key={i} delay={150 + i * 120}>
                      <div className="flex items-start gap-5">
                        <div className="w-14 h-14 bg-gold rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-gold/20">
                          <span className="text-navy font-bold text-lg">{step.num}</span>
                        </div>
                        <div>
                          <h4 className="text-white font-semibold text-lg mb-1">{step.title}</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Image Area */}
            <Reveal delay={150}>
              <div className="group relative rounded-2xl overflow-hidden h-[500px] border border-white/10">
                <img
                  src={heroImageFailed ? fallbackImage : 'https://images.unsplash.com/photo-1619431856706-ca2cc58258f6?auto=format&fit=crop&w=1200&q=80'}
                  alt="Detailed sports car ready for pickup"
                  loading="lazy"
                  onError={() => setHeroImageFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </div>
  )
}