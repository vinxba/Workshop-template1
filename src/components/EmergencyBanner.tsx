import { Phone } from 'lucide-react'

export default function EmergencyBanner() {
  return (
    <section className="bg-navy-lighter border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20">
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm mb-1">Any Emergency Help ? Call Us</p>
            <a href="tel:+1234567890" className="text-3xl md:text-4xl font-bold text-gold hover:text-gold-dark transition-colors">
              +123-456-7890
            </a>
          </div>
          <div className="flex items-center gap-10">
            <div className="text-center">
              <p className="text-3xl font-bold text-white">250+</p>
              <p className="text-gray-400 text-sm mt-1">Project Complete</p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <p className="text-3xl font-bold text-white">1.5K</p>
              <p className="text-gray-400 text-sm mt-1">Happy Customer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
