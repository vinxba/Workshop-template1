import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy-light border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-navy" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-white">
                TRAV<span className="text-gold">ICE</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 bg-gold/20 rounded flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="#" className="w-9 h-9 bg-gold/20 rounded flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
              </a>
              <a href="#" className="w-9 h-9 bg-gold/20 rounded flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2.5">
              {['Exterior Detailing', 'Interior Detailing', 'Paint Correction', 'Engine Diagnostics & Repair', 'Electrical System Repairs', 'Suspension & Brake Services'].map((service) => (
                <li key={service}>
                  <Link to="/services" className="text-gray-400 text-sm hover:text-gold transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <Mail className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                hello@awesomesite.com
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                +123-456-7890
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                99 Rowing St., Big City, PKU 12345
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <Clock className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <div>
                  <p>Work Hours:</p>
                  <p>Mon - Sat : 8am - 6pm</p>
                  <p>Sunday : 8am - 3pm</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Subscribe Our Blog & Article</h3>
            <p className="text-gray-400 text-sm mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email here"
                className="flex-1 bg-navy-lighter border border-white/10 rounded-l-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold"
              />
              <button className="bg-gold text-navy font-semibold px-5 py-2.5 rounded-r-lg text-sm hover:bg-gold-dark transition-colors">
                SUBSCRIBE NOW
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-3">
          <p>Copyright 2023 © All Right Reserved Design by Rometheme</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gold transition-colors">Term of use</a>
            <span>|</span>
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-gold transition-colors">Support</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
