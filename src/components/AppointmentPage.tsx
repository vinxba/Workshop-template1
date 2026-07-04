import { ArrowRight } from 'lucide-react'
import PageBanner from './PageBanner'

const steps = [
  {
    num: '01',
    title: 'Make An Appointment',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
  },
  {
    num: '02',
    title: 'Tell Us What You Need',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
  },
  {
    num: '03',
    title: 'We Will Work With Your Car',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
  },
]

export default function AppointmentPage() {
  return (
    <div>
      <PageBanner title="Appointment" breadcrumbs={[{ label: 'Appointment' }]} />

      <section className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: How It Works */}
            <div>
              <span className="text-gold text-sm font-semibold tracking-widest uppercase">How It Works</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-8">
                We Always Happy To Serve You
              </h2>
              <p className="text-gray-400 leading-relaxed mb-10">
                Lorem elementum purusnis. In volutpat rutini sest. A semperio felis. Duis id nunc urna. Donec maximus mauris a faucibus semper.
              </p>

              <div className="space-y-8">
                {steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-5">
                    <div className="w-14 h-14 bg-gold rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-gold/20">
                      <span className="text-navy font-bold text-lg">{step.num}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg mb-1">{step.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Appointment Form */}
            <div className="bg-navy-light border border-white/10 rounded-2xl p-8 md:p-10">
              <h3 className="text-white font-semibold text-xl mb-6">Book An Appointment</h3>

              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1.5">Name *</label>
                    <input
                      type="text"
                      placeholder="Your name here"
                      className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1.5">Email *</label>
                    <input
                      type="email"
                      placeholder="Your email here"
                      className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1.5">Select Services *</label>
                  <select className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-gold transition-colors appearance-none">
                    <option value="">Select service</option>
                    <option value="exterior">Exterior Detailing</option>
                    <option value="interior">Interior Detailing</option>
                    <option value="paint">Paint Correction</option>
                    <option value="engine">Engine Diagnostics & Repair</option>
                    <option value="electrical">Electrical System Repairs</option>
                    <option value="suspension">Suspension & Brake Services</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1.5">Date *</label>
                    <input
                      type="date"
                      className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1.5">Time *</label>
                    <input
                      type="time"
                      className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1.5">Message</label>
                  <textarea
                    placeholder="Input Message Here"
                    rows={4}
                    className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold text-navy font-semibold py-3.5 rounded-lg hover:bg-gold-dark transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                  MAKE AN APPOINTMENT
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
