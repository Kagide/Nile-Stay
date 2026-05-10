import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-earth-950 text-sand-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <span className="font-display font-bold text-white text-sm">S</span>
              </div>
              <span className="font-display font-semibold text-xl text-white">
                Stay<span className="text-brand-400">SS</span>
              </span>
            </Link>
            <p className="font-body text-sm leading-relaxed text-sand-400 mb-5">
              South Sudan's first dedicated accommodation platform — connecting travellers with
              verified, trustworthy places to stay across the country.
            </p>
            <a
              href="https://wa.me/211920000000"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white
                         font-body font-medium text-sm px-4 py-2.5 rounded-xl transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94
                  1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059
                  -.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371
                  -.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01
                  -.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198
                  2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719
                  2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.858L.057 23.857a.5.5 0 00.609.61
                  l6.098-1.525A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.953 9.953 0
                  01-5.144-1.43l-.369-.22-3.822.956.974-3.742-.242-.385A9.953 9.953 0 012 12C2 6.477 6.477 2 12
                  2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              Chat with us
            </a>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-base">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'All Listings',    to: '/listings' },
                { label: 'Stays in Juba',   to: '/listings?city=Juba' },
                { label: 'Stays in Wau',    to: '/listings?city=Wau' },
                { label: 'Stays in Malakal',to: '/listings?city=Malakal' },
                { label: 'Verified Only',   to: '/listings?verified=true' },
              ].map(link => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-body text-sm text-sand-400 hover:text-brand-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-base">Company</h4>
            <ul className="space-y-2.5">
              {[
                'About StaySS',
                'List Your Property',
                'Become a Partner',
                'Verified Badge Program',
                'Privacy Policy',
                'Terms of Service',
              ].map(item => (
                <li key={item}>
                  <a href="#" className="font-body text-sm text-sand-400 hover:text-brand-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-base">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-brand-400 mt-0.5 shrink-0" />
                <span className="font-body text-sm text-sand-400">
                  Juba, Central Equatoria<br />South Sudan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-brand-400 shrink-0" />
                <a href="tel:+211920000000" className="font-body text-sm text-sand-400 hover:text-brand-400 transition-colors">
                  +211 920 000 000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-brand-400 shrink-0" />
                <a href="mailto:hello@stayss.com" className="font-body text-sm text-sand-400 hover:text-brand-400 transition-colors">
                  hello@stayss.com
                </a>
              </li>
            </ul>

            {/* Cities served */}
            <div className="mt-6">
              <p className="font-body text-xs text-sand-500 uppercase tracking-wider mb-3">Cities Served</p>
              <div className="flex flex-wrap gap-2">
                {['Juba', 'Wau', 'Malakal'].map(city => (
                  <span key={city} className="badge-city bg-earth-900 text-sand-400 border-earth-800">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-earth-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-sand-500">
            © {new Date().getFullYear()} StaySS. All rights reserved.
          </p>
          <p className="font-body text-xs text-sand-500 flex items-center gap-1">
            Built with <Heart size={11} className="text-brand-500 fill-brand-500" /> for South Sudan
          </p>
        </div>
      </div>
    </footer>
  )
}
