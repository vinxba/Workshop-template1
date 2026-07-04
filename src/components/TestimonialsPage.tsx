import { Link } from 'react-router-dom'
import { Star, Quote, ChevronRight, Shield, Award, Users } from 'lucide-react'
import PageBanner from './PageBanner'
import EmergencyBanner from './EmergencyBanner'

const testimonials = [
  {
    name: 'Harumi Hava',
    role: 'Car Owner',
    text: 'Choosing Travice was one of the best decisions I made for my car. Their expert team meticulously cleaned and polished every scratch and swirl mark that had accumulated over the years. The result was simply breathtaking. But what truly sets Travice apart is their commitment to customer satisfaction. They patiently explained the repair process and offered honest recommendations.',
    rating: 5,
    initials: 'HH',
    service: 'Full Detailing',
  },
  {
    name: 'James Mitchell',
    role: 'Fleet Manager at BlueLine Transport',
    text: 'Outstanding service and attention to detail. They handle our entire fleet of 20+ vehicles and the quality is always consistent. The team is professional, punctual, and genuinely cares about maintaining the appearance and condition of our vehicles. Their fleet pricing is very competitive.',
    rating: 5,
    initials: 'JM',
    service: 'Fleet Services',
  },
  {
    name: 'Sarah Anderson',
    role: 'Tesla Model 3 Owner',
    text: 'The paint correction service brought my car back to showroom condition. I had deep scratches from a parking incident and they completely removed them. Professional team, honest pricing, and incredible results. The ceramic coating they applied has kept my car looking perfect for months.',
    rating: 5,
    initials: 'SA',
    service: 'Paint Correction',
  },
  {
    name: 'David Chen',
    role: 'BMW M4 Owner',
    text: 'I was amazed by the interior detailing service. They transformed my car\'s interior from worn-out to brand new. The leather seats look and feel incredible, and every surface was spotless. I highly recommend their interior detailing to anyone who wants their car to feel fresh again.',
    rating: 5,
    initials: 'DC',
    service: 'Interior Detailing',
  },
  {
    name: 'Maria Rodriguez',
    role: 'Audi Q5 Owner',
    text: 'After a minor collision, I needed both body work and paint correction. Travice handled everything seamlessly. The color matching was perfect and you can\'t even tell where the damage was. Their attention to detail and quality of work is unmatched.',
    rating: 5,
    initials: 'MR',
    service: 'Paint Correction',
  },
  {
    name: 'Robert Taylor',
    role: 'Mercedes-Benz GLE Owner',
    text: 'I\'ve been to many car detailing shops over the years, but Travice is by far the best. They use top-quality products, their technicians are highly skilled, and the results speak for themselves. My Mercedes has never looked this good. They\'ve earned a customer for life.',
    rating: 5,
    initials: 'RT',
    service: 'Full Detailing',
  },
  {
    name: 'Emily Watson',
    role: 'Honda Civic Owner',
    text: 'Great experience from start to finish. The booking process was smooth, the staff was friendly and knowledgeable, and the service was completed on time. My car looks amazing and the price was very fair. Will definitely be coming back for regular maintenance.',
    rating: 5,
    initials: 'EW',
    service: 'Exterior Detailing',
  },
  {
    name: 'Michael Park',
    role: 'Porsche 911 Owner',
    text: 'As a Porsche owner, I\'m very particular about who works on my car. Travice exceeded my expectations. The ceramic coating they applied is phenomenal — water beads right off and the gloss is incredible. Their expertise with luxury vehicles is evident.',
    rating: 5,
    initials: 'MP',
    service: 'Ceramic Coating',
  },
  {
    name: 'Lisa Nguyen',
    role: 'Ford Mustang Owner',
    text: 'The engine diagnostics service saved me from a potentially expensive repair. They identified the issue quickly, explained it clearly, and fixed it at a reasonable cost. Honest, reliable, and professional — exactly what you want in an auto shop.',
    rating: 4,
    initials: 'LN',
    service: 'Engine Diagnostics',
  },
]

export default function TestimonialsPage() {
  return (
    <div>
      <PageBanner title="Testimonials" breadcrumbs={[{ label: 'Testimonials' }]} />

      {/* Stats Bar */}
      <section className="bg-navy-lighter border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Star className="w-8 h-8 text-gold" />, number: '4.9/5', label: 'Average Rating' },
              { icon: <Users className="w-8 h-8 text-gold" />, number: '1,500+', label: 'Happy Customers' },
              { icon: <Award className="w-8 h-8 text-gold" />, number: '98%', label: 'Would Recommend' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-4 justify-center">
                <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{stat.number}</p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="bg-gradient-to-br from-navy-light to-navy border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/3 rounded-full blur-2xl" />
            <div className="relative z-10">
              <Quote className="w-12 h-12 text-gold/30 mb-6" />
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 max-w-4xl">
                "Choosing Travice was one of the best decisions I made for my car. Their expert team meticulously cleaned and polished every scratch and swirl mark that had accumulated over the years. The result was simply breathtaking. But what truly sets Travice apart is their commitment to customer satisfaction. They patiently explained the repair process and offered honest recommendations. It's refreshing to find a company that genuinely cares about their customers."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-gold/40 to-gold/10 rounded-full flex items-center justify-center">
                  <span className="text-gold font-bold text-lg">HH</span>
                </div>
                <div>
                  <p className="text-white font-bold text-lg">Harumi Hava</p>
                  <p className="text-gray-400 text-sm">Car Owner — Full Detailing Service</p>
                </div>
                <div className="ml-auto flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-14">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">What Our Clients Say</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
              Real Reviews From <span className="text-gold">Satisfied Customers</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {testimonials.map((t, i) => (
              <div key={i} className="group bg-navy border border-white/10 rounded-2xl p-7 hover:border-gold/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/5 relative flex flex-col">
                <div className="text-gold/10 text-6xl font-serif absolute top-3 left-5 group-hover:text-gold/20 transition-colors">"</div>
                {/* Stars + Service Badge */}
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="text-xs bg-gold/10 text-gold px-3 py-1 rounded-full font-medium">
                    {t.service}
                  </span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 relative z-10 flex-1">
                  {t.text}
                </p>
                <div className="flex items-center gap-3 pt-5 border-t border-white/5 relative z-10">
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
        </div>
      </section>

      {/* Why Trust Us */}
      <section className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-14">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Why Trust Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
              We Let Our <span className="text-gold">Work Speak</span> For Itself
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Shield className="w-8 h-8" />, title: 'Guaranteed Results', desc: 'Every service comes with our satisfaction guarantee. If you\'re not happy, we\'ll make it right — no questions asked.' },
              { icon: <Award className="w-8 h-8" />, title: 'Certified Experts', desc: 'Our team holds certifications from leading automotive detailing organizations. Your car is in qualified hands.' },
              { icon: <Users className="w-8 h-8" />, title: 'Community Trusted', desc: 'With 1,500+ happy customers and a 4.9/5 rating, our reputation is built on consistent, quality results.' },
            ].map((item, i) => (
              <div key={i} className="group text-center bg-navy-light border border-white/10 rounded-2xl p-8 hover:border-gold/30 transition-all duration-300">
                <div className="w-16 h-16 mx-auto mb-5 bg-gold/10 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-light relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Ready to Experience the Travice Difference?
              </h3>
              <p className="text-gray-400">Book your appointment today and see why our customers love us.</p>
            </div>
            <Link
              to="/appointment"
              className="shrink-0 group inline-flex items-center gap-2 bg-gold text-navy font-bold px-8 py-4 rounded-xl hover:bg-gold-dark transition-all shadow-lg shadow-gold/20"
            >
              BOOK NOW
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </div>
  )
}
