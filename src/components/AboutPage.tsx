import { Link } from 'react-router-dom'
import { Award, Users, CheckCircle, ArrowRight, Star } from 'lucide-react'
import PageBanner from './PageBanner'
import EmergencyBanner from './EmergencyBanner'

const whyChooseUs = [
  {
    icon: <Award className="w-6 h-6 text-gold" />,
    title: 'Expertise & Experience',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
  },
  {
    icon: <CheckCircle className="w-6 h-6 text-gold" />,
    title: 'Attention To Detail',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
  },
  {
    icon: <Users className="w-6 h-6 text-gold" />,
    title: 'Customer Satisfaction',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
  },
]

export default function AboutPage() {
  return (
    <div>
      <PageBanner title="About Us" breadcrumbs={[{ label: 'About Us' }]} />

      {/* Detailing Made Easy */}
      <section className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Images Grid */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-navy-light rounded-xl overflow-hidden h-48 border border-white/10">
                    <div className="w-full h-full bg-gradient-to-br from-gold/20 to-navy-lighter flex items-center justify-center">
                      <span className="text-5xl">🚗</span>
                    </div>
                  </div>
                  <div className="bg-navy-light rounded-xl overflow-hidden h-64 border border-white/10">
                    <div className="w-full h-full bg-gradient-to-br from-gold/10 to-navy-lighter flex items-center justify-center">
                      <span className="text-5xl">🔧</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-navy-light rounded-xl overflow-hidden h-64 border border-white/10">
                    <div className="w-full h-full bg-gradient-to-br from-gold/15 to-navy-lighter flex items-center justify-center">
                      <span className="text-5xl">🛠️</span>
                    </div>
                  </div>
                  <div className="bg-navy-light rounded-xl overflow-hidden h-48 border border-white/10">
                    <div className="w-full h-full bg-gradient-to-br from-gold/20 to-navy-lighter flex items-center justify-center">
                      <span className="text-5xl">✨</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Stats Badge */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-gold rounded-xl px-8 py-4 text-center shadow-lg shadow-gold/20">
                <p className="text-3xl font-bold text-navy">250+</p>
                <p className="text-navy/70 text-sm font-medium">Project Complete</p>
              </div>
            </div>

            <div className="pt-12">
              <span className="text-gold text-sm font-semibold tracking-widest uppercase">Transform Your Car's Appearance</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-5">
                Detailing And Repair Made Easy
              </h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                Vivamus congue condimentum magna, ut fringilla enim pulvinar molestie. Mollis eu ex consequat, tempor lacus in, hendrerit risus.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Nulla non augue neque, efficitur vel augue cursus, tincidunt mattis ipsum. Sed egestas dui a pharetra fermentum. Cras euismod consequat tempus. Sed mollis dolor augue, vitae posuere velit blandit.
              </p>

              {/* Founder */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-navy-light rounded-xl border border-white/10">
                <div className="w-14 h-14 bg-gold/20 rounded-full flex items-center justify-center">
                  <span className="text-gold font-bold text-lg">DK</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dyas Kardinal</p>
                  <p className="text-gray-400 text-sm">Founder of Travice</p>
                </div>
                <div className="ml-auto text-gold/50 font-serif text-2xl italic">Dyas K.</div>
              </div>

              <p className="text-gray-400 text-sm">
                Need any help ? Call us now : <a href="tel:+1234567890" className="text-gold font-medium">+123-456-7890</a> or{' '}
                <a href="mailto:hello@awesomesite.com" className="text-gold font-medium">hello@awesomesite.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative bg-navy-light overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/10 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Use Our Services &
              </h3>
              <h3 className="text-2xl md:text-3xl font-bold text-gold">
                Get 25% Cut Off For Every Service Until August
              </h3>
            </div>
            <Link
              to="/appointment"
              className="shrink-0 inline-flex items-center gap-2 bg-gold text-navy font-semibold px-8 py-4 rounded-lg hover:bg-gold-dark transition-colors"
            >
              MAKE AN APPOINTMENT NOW
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="bg-navy-light rounded-2xl overflow-hidden h-96 border border-white/10">
              <div className="w-full h-full bg-gradient-to-br from-gold/10 to-navy-lighter flex items-center justify-center">
                <span className="text-8xl opacity-30">🏎️</span>
              </div>
            </div>

            <div>
              <span className="text-gold text-sm font-semibold tracking-widest uppercase">Why Choose Us ?</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-5">
                Unleash The Sparkle, Car Detailing And Repair Excellence
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
              </p>

              <div className="space-y-6">
                {whyChooseUs.map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center shrink-0 mt-1">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Testimonial</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">What They Say <span className="text-gold">About Us</span> ?</h2>
          </div>

          <div className="max-w-3xl mx-auto bg-navy border border-white/10 rounded-2xl p-8 md:p-10 relative">
            <div className="text-gold text-6xl font-serif absolute top-4 left-8 opacity-30">"</div>
            <p className="text-gray-300 leading-relaxed mb-6 relative z-10 pt-4">
              Choosing Travice was one of the best decisions I made for my car. Their expert team meticulously cleaned and polished every scratch and swirl mark that had accumulated over the years. The result was simply breathtaking. But what truly sets Travice apart is their commitment to customer satisfaction. They patiently explained the repair process and offered honest recommendations. It's refreshing to find a company that genuinely cares about their customers. I highly recommend their services to anyone in need of exceptional car detailing and repair.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                <span className="text-gold font-bold">HH</span>
              </div>
              <div>
                <p className="text-white font-semibold">Harumi Hava</p>
                <p className="text-gray-400 text-sm">Designation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </div>
  )
}
