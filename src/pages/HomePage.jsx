import { useNavigate } from 'react-router-dom'
import { ShieldCheck, Smartphone, Star, ArrowRight, MapPin } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import PropertyCard from '../components/PropertyCard'
import { getFeaturedProperties } from '../data/properties'

const FEATURED = getFeaturedProperties()

/* ── Trust / How it works data ──────────────────────────────────── */
const TRUST_ITEMS = [
  {
    icon: <ShieldCheck size={28} className="text-emerald-600" />,
    title: 'Verified Properties',
    desc: 'Every verified listing is physically inspected by our local team for cleanliness, safety, and honest pricing before it earns the badge.',
  },
  {
    icon: <Smartphone size={28} className="text-brand-500" />,
    title: 'Book via WhatsApp',
    desc: 'No complicated forms. Connect directly with property owners over WhatsApp — the channel South Sudanese trust most.',
  },
  {
    icon: <Star size={28} className="text-amber-500" />,
    title: 'Real Guest Reviews',
    desc: 'Ratings from verified guests who have actually stayed at the property — not curated marketing copy.',
  },
]

const STATS = [
  { value: '120+', label: 'Listed properties' },
  { value: '3',    label: 'Cities covered' },
  { value: '98%',  label: 'Guest satisfaction' },
  { value: '24/7', label: 'WhatsApp support' },
]

const CITIES_SHOWCASE = [
  {
    name: 'Juba',
    desc: 'Capital & commercial hub',
    img: 'https://images.unsplash.com/photo-1604537529428-15bcbeecfe4d?w=600&auto=format&fit=crop&q=70',
  },
  {
    name: 'Wau',
    desc: 'Western Bahr el Ghazal',
    img: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&auto=format&fit=crop&q=70',
  },
  {
    name: 'Malakal',
    desc: 'Upper Nile gateway',
    img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&auto=format&fit=crop&q=70',
  },
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="bg-warm-gradient">

      {/* ── HERO ────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&auto=format&fit=crop&q=75)',
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-hero-overlay" />

        {/* Pattern overlay */}
        <div className="absolute inset-0 hero-pattern" />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-24 pb-20">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm
                          border border-white/25 rounded-full px-4 py-2 mb-6 animate-fadeIn">
            <MapPin size={14} className="text-brand-300" />
            <span className="font-body text-white/90 text-sm font-medium">
              South Sudan's #1 Accommodation Platform
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white
                         leading-tight mb-5 animate-fadeInUp">
            Find your perfect<br />
            <span className="text-brand-300 italic">stay</span> in South Sudan
          </h1>

          <p className="font-body text-lg sm:text-xl text-white/80 max-w-xl mx-auto mb-10
                        animate-fadeInUp delay-200">
            Verified guesthouses, hotels, and lodges across Juba, Wau, and Malakal.
            Book directly — no middlemen, no hidden fees.
          </p>

          {/* Search bar */}
          <div className="animate-fadeInUp delay-300 max-w-2xl mx-auto">
            <SearchBar />
          </div>

          {/* Quick city pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-5 animate-fadeInUp delay-400">
            <span className="font-body text-white/60 text-sm self-center">Quick search:</span>
            {['Juba', 'Wau', 'Malakal'].map(city => (
              <button
                key={city}
                onClick={() => navigate(`/listings?city=${city}`)}
                className="font-body text-sm text-white bg-white/15 hover:bg-white/25
                           border border-white/25 px-4 py-1.5 rounded-full transition-colors"
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ─────────────────────────────────────────── */}
      <section className="bg-brand-600 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-brand-500">
            {STATS.map((s, i) => (
              <div key={i} className="text-center lg:px-8">
                <p className="font-display text-3xl font-bold text-white mb-1">{s.value}</p>
                <p className="font-body text-brand-200 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED LISTINGS ───────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-body text-brand-500 font-medium uppercase tracking-widest text-xs mb-2">
              Featured
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900">
              Handpicked stays
            </h2>
          </div>
          <button
            onClick={() => navigate('/listings')}
            className="hidden sm:flex items-center gap-2 font-body text-brand-600 font-medium
                       hover:text-brand-700 transition-colors text-sm group"
          >
            View all
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED.map((p, i) => (
            <PropertyCard key={p.id} property={p} animationDelay={i * 80} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <button
            onClick={() => navigate('/listings')}
            className="btn-secondary"
          >
            View all properties
          </button>
        </div>
      </section>

      {/* ── CITIES SHOWCASE ─────────────────────────────────────── */}
      <section className="bg-sand-50 border-y border-sand-200 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="font-body text-brand-500 font-medium uppercase tracking-widest text-xs mb-2">
              Where we operate
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900">
              Explore South Sudan
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {CITIES_SHOWCASE.map((city, i) => (
              <button
                key={city.name}
                onClick={() => navigate(`/listings?city=${city.name}`)}
                className="group relative h-56 rounded-2xl overflow-hidden shadow-card animate-fadeInUp"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <img
                  src={city.img}
                  alt={city.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 text-left">
                  <p className="font-display text-xl font-bold text-white">{city.name}</p>
                  <p className="font-body text-sm text-white/75">{city.desc}</p>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100
                                transition-opacity bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <ArrowRight size={14} className="text-white" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS / TRUST ────────────────────────────────── */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <p className="font-body text-brand-500 font-medium uppercase tracking-widest text-xs mb-2">
            Why StaySS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900 mb-3">
            Built on trust
          </h2>
          <p className="font-body text-earth-500 max-w-md mx-auto">
            We designed StaySS around the realities of travelling in South Sudan —
            where trust, local knowledge, and clear communication matter most.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRUST_ITEMS.map((item, i) => (
            <div key={i} className="trust-card animate-fadeInUp" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="w-14 h-14 rounded-2xl bg-sand-50 border border-sand-200
                              flex items-center justify-center mb-5">
                {item.icon}
              </div>
              <h3 className="font-display font-semibold text-earth-900 text-lg mb-2">{item.title}</h3>
              <p className="font-body text-earth-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────────────── */}
      <section className="mx-4 sm:mx-6 mb-20 max-w-5xl lg:mx-auto">
        <div className="relative bg-brand-600 rounded-3xl overflow-hidden px-8 py-14 text-center shadow-hero">
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-500 rounded-full opacity-50" />
          <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-brand-700 rounded-full opacity-50" />

          <div className="relative z-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
              Do you own a property?
            </h2>
            <p className="font-body text-brand-200 max-w-md mx-auto mb-8 text-sm sm:text-base">
              List on StaySS and start receiving bookings from travellers across South Sudan and beyond.
              It's free to get started.
            </p>
            <a
              href="YOUR_GOOGLE_FORM_LINK"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-brand-600 hover:bg-sand-50
                         font-body font-semibold px-8 py-3.5 rounded-xl transition-colors shadow-md"
            >
              Apply to Become a Host
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
