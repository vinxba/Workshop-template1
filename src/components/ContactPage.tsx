import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import PageBanner from './PageBanner'

export default function ContactPage() {
  return (
    <div>
      <PageBanner title="Contact Us" breadcrumbs={[{ label: 'Contact Us' }]} />

      <section className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              <div className="bg-navy-light border border-white/10 rounded-xl p-6 hover:border-gold/30 transition-colors">
                <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">Our Address</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  99 Rowing St., Big City, PKU 12345
                </p>
              </div>

              <div className="bg-navy-light border border-white/10 rounded-xl p-6 hover:border-gold/30 transition-colors">
                <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">Phone Number</h3>
                <p className="text-gray-400 text-sm">
                  <a href="tel:+1234567890" className="hover:text-gold transition-colors">+123-456-7890</a>
                </p>
                <p className="text-gray-400 text-sm mt-1">
                  <a href="tel:+1234567891" className="hover:text-gold transition-colors">+123-456-7891</a>
                </p>
              </div>

              <div className="bg-navy-light border border-white/10 rounded-xl p-6 hover:border-gold/30 transition-colors">
                <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">Email Address</h3>
                <p className="text-gray-400 text-sm">
                  <a href="mailto:hello@awesomesite.com" className="hover:text-gold transition-colors">hello@awesomesite.com</a>
                </p>
                <p className="text-gray-400 text-sm mt-1">
                  <a href="mailto:support@awesomesite.com" className="hover:text-gold transition-colors">support@awesomesite.com</a>
                </p>
              </div>

              <div className="bg-navy-light border border-white/10 rounded-xl p-6 hover:border-gold/30 transition-colors">
                <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">Working Hours</h3>
                <div className="text-gray-400 text-sm space-y-1">
                  <p>Mon - Sat: 8:00 AM - 6:00 PM</p>
                  <p>Sunday: 8:00 AM - 3:00 PM</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-navy-light border border-white/10 rounded-2xl p-8 md:p-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Send Us A Message</h2>
                <p className="text-gray-400 text-sm mb-8">
                  Have a question or need a quote? Fill out the form below and we'll get back to you within 24 hours.
                </p>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Full Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 234 567 890"
                        className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Service Type</label>
                      <select className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-gold transition-colors appearance-none">
                        <option value="">Select a service</option>
                        <option value="exterior">Exterior Detailing</option>
                        <option value="interior">Interior Detailing</option>
                        <option value="paint">Paint Correction</option>
                        <option value="engine">Engine Diagnostics & Repair</option>
                        <option value="electrical">Electrical System Repairs</option>
                        <option value="suspension">Suspension & Brake Services</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Subject</label>
                    <input
                      type="text"
                      placeholder="How can we help you?"
                      className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Message</label>
                    <textarea
                      placeholder="Tell us about your car and what service you need..."
                      rows={5}
                      className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-gold text-navy font-semibold px-8 py-3.5 rounded-lg hover:bg-gold-dark transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                    SEND MESSAGE
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="bg-navy rounded-2xl overflow-hidden border border-white/10 h-80">
            <div className="w-full h-full bg-gradient-to-br from-navy-lighter to-navy flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gold mx-auto mb-3 opacity-50" />
                <p className="text-gray-400 text-sm">99 Rowing St., Big City, PKU 12345</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
