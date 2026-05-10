import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  TrendingUp, Users, ShieldCheck, Star, Globe, Zap,
  ClipboardList, Search, BadgeCheck, Rocket,
  Camera, DollarSign, List, FileText, AlignLeft,
  ChevronDown, ChevronUp, ArrowRight, CheckCircle2,
} from 'lucide-react'

/* ─────────────────────────────────────────────────────────────────
   CONSTANTS — swap YOUR_GOOGLE_FORM_LINK with the real form URL
───────────────────────────────────────────────────────────────── */
const GOOGLE_FORM_URL = 'YOUR_GOOGLE_FORM_LINK'

/* ── Data ──────────────────────────────────────────────────────── */

const BENEFITS = [
  {
    icon: <TrendingUp size={22} className="text-brand-500" />,
    title: 'Grow Your Bookings',
    desc: "Reach a steady stream of NGO workers, UN staff, diplomats, business travellers, and diaspora visitors actively looking for trusted accommodation in South Sudan",
  },
  {
    icon: <Users size={22} className="text-brand-500" />,
    title: 'Access New Guests',
    desc: "Nile Stay connects you with both local and international guests you would never reach through word of mouth alone — expanding your market without extra effort",
  },
  {
    icon: <ShieldCheck size={22} className="text-emerald-600" />,
    title: 'Verified & Trusted',
    desc: "The Nile Stay Verified badge signals to travellers that your property meets our quality and safety standards — giving guests the confidence to choose you",
  },
  {
    icon: <Star size={22} className="text-amber-500" />,
    title: 'Build Your Reputation',
    desc: "Genuine guest reviews published on your listing help build long-term trust and a growing track record that brings repeat bookings season after season",
  },
  {
    icon: <Globe size={22} className="text-brand-500" />,
    title: 'International Visibility',
    desc: "Be discoverable by organisations, travel planners, and individuals researching accommodation in South Sudan — from anywhere in the world",
  },
  {
    icon: <Zap size={22} className="text-brand-500" />,
    title: 'Simple Onboarding',
    desc: "No complex contracts or technical setup. Our team guides you through the process step by step, and your listing can be live within days of approval",
  },
]

const STEPS = [
  {
    number: '01',
    icon: <ClipboardList size={24} className="text-brand-500" />,
    title: 'Submit Your Application',
    desc: "Fill in our short Google Form with your property details, photos, pricing, and contact information. It takes under 10 minutes",
  },
  {
    number: '02',
    icon: <Search size={24} className="text-brand-500" />,
    title: 'Nile Stay Reviews & Verifies',
    desc: "Our local team reviews your submission and, where possible, arranges a brief on-site visit to confirm quality and safety standards",
  },
  {
    number: '03',
    icon: <BadgeCheck size={24} className="text-emerald-600" />,
    title: 'Property Approved',
    desc: "Once approved, you receive confirmation and your Verified badge. We'll work with you to finalise your listing copy and photos.",
  },
  {
    number: '04',
    icon: <Rocket size={24} className="text-brand-500" />,
    title: 'Your Listing Goes Live',
    desc: "Your property is published on Nile Stay and becomes instantly visible to travellers searching for accommodation across South Sudan",
  },
]

const PREPARE_ITEMS = [
  {
    icon: <Camera size={20} className="text-brand-500" />,
    title: 'Property Photos',
    desc: "At least 4 clear, well-lit photos of your rooms, common areas, exterior, and any standout features. Good photos are the single biggest driver of bookings",
  },
  {
    icon: <DollarSign size={20} className="text-brand-500" />,
    title: 'Pricing Information',
    desc: "Your nightly rate per room type. You can update pricing at any time after listing — just give us a starting rate for your application",
  },
  {
    icon: <List size={20} className="text-brand-500" />,
    title: 'Amenities List',
    desc: "A list of what you offer: Wi-Fi, generator backup, air conditioning, parking, meals, security, hot water, and any other services guests should know about",
  },
  {
    icon: <FileText size={20} className="text-brand-500" />,
    title: 'Proof of Ownership or Licence',
    desc: "A copy of your business registration, property ownership document, or operating licence. This is required for all Verified listings",
  },
  {
    icon: <AlignLeft size={20} className="text-brand-500" />,
    title: 'Property Description',
    desc: "A short description of your property — its location, character, who it's suited for, and anything that makes it stand out. We can help you write this",
  },
]

const TRUST_POINTS = [
  'Every property is manually reviewed before going live',
  'On-site visits conducted where logistically possible',
  'Verification badge clearly displayed on approved listings',
  'Ongoing quality monitoring via guest reviews',
  'Direct removal process for properties that fall below standard',
]

const FAQS = [
  {
    q: 'How long does the verification process take?',
    a: "Most applications are reviewed within 3–5 business days. If an on-site visit is needed, this may extend to 7–10 days depending on location. We'll keep you informed at every step.",
  },
  {
    q: 'Is listing on Nile Stay free?',
    a: 'Yes — submitting your application and getting listed is currently free of charge. Nile Stay is building its network across South Sudan and welcomes quality properties at no cost during this phase.',
  },
  {
    q: 'What types of properties are accepted?',
    a: 'We accept guesthouses, lodges, hotels, serviced apartments, and residential properties offered as short-term accommodation. Properties must be in Juba, Wau, Malakal, or other major South Sudanese towns.',
  },
  {
    q: 'Do I need a formal business licence to list?',
    a: 'A business licence or official registration is required for the Verified badge. If you are operating informally, you can still apply — our team will advise you on the best path forward for your situation.',
  },
  {
    q: 'How will guests contact me after finding my listing?',
    a: 'Guests reach you directly via WhatsApp using your registered number. Nile Stay pre-fills a message with your property name so every enquiry arrives with full context — no middlemen, no commission per booking.',
  },
  {
    q: 'Can I update my listing after it goes live?',
    a: 'Yes. You can request updates to your photos, description, pricing, or amenities at any time by contacting the Nile Stay team on WhatsApp. Major changes may require a brief re-review.',
  },
]

/* ── Sub-components ─────────────────────────────────────────────── */

function SectionLabel({ children }) {
  return (
    <p className="font-body text-brand-500 font-medium uppercase tracking-widest text-xs mb-2">
      {children}
    </p>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-200
                     ${open ? 'border-brand-300 bg-white shadow-card' : 'border-sand-200 bg-white hover:border-brand-200'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
        aria-expanded={open}
      >
        <span className={`font-body font-medium text-sm sm:text-base transition-colors
                          ${open ? 'text-brand-600' : 'text-earth-800'}`}>
          {q}
        </span>
        <span className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-0' : ''}`}>
          {open
            ? <ChevronUp size={18} className="text-brand-500" />
            : <ChevronDown size={18} className="text-earth-400" />}
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 animate-fadeIn">
          <p className="font-body text-sm text-earth-600 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

/* ── Page ───────────────────────────────────────────────────────── */

export default function BecomeAHostPage() {
  return (
    <div className="bg-warm-gradient min-h-screen">

      {/* ══════════════════════════════════════════════════════════
          1. HERO
      ══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1600&auto=format&fit=crop&q=75)',
          }}
        />
        {/* Warm overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-earth-950/85 via-earth-900/80 to-brand-900/70" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm
                          border border-white/20 rounded-full px-4 py-2 mb-6 animate-fadeIn">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            <span className="font-body text-white/90 text-sm font-medium">
              Now accepting host applications
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white
                         leading-tight mb-5 animate-fadeInUp">
            Grow Your Property Business<br className="hidden sm:block" />
            <span className="text-brand-300 italic"> with Nile Stay</span>
          </h1>

          <p className="font-body text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10
                        leading-relaxed animate-fadeInUp delay-200">
            Join South Sudan's trusted accommodation platform and connect with travellers,
            diaspora visitors, NGO workers, business travellers, and international guests.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4
                          animate-fadeInUp delay-300">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center gap-2.5 text-base px-8 py-4 rounded-2xl w-full sm:w-auto justify-center"
            >
              Apply to Become a Host
              <ArrowRight size={18} />
            </a>
            <Link
              to="/listings"
              className="font-body text-sm text-white/70 hover:text-white transition-colors underline underline-offset-4"
            >
              Browse existing listings first
            </Link>
          </div>

          {/* Social proof strip */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 animate-fadeInUp delay-400">
            {[
              { value: '10+', label: 'Verified hosts' },
              { value: '3', label: 'Cities' },
              { value: 'Free', label: 'To list' },
              { value: '24/7', label: 'Host support' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="font-display text-2xl font-bold text-white">{s.value}</p>
                <p className="font-body text-xs text-white/60 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          2. BENEFITS
      ══════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <SectionLabel>Why join</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900 mb-3">
            Everything you gain as a host
          </h2>
          <p className="font-body text-earth-500 max-w-xl mx-auto text-sm sm:text-base">
            Nile Stay is built around helping property owners succeed — not just listing and disappearing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map((b, i) => (
            <div
              key={b.title}
              className="bg-white rounded-2xl border border-sand-200 p-6 shadow-card card-lift
                         animate-fadeInUp"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div className="w-11 h-11 rounded-xl bg-sand-50 border border-sand-200
                              flex items-center justify-center mb-4">
                {b.icon}
              </div>
              <h3 className="font-display font-semibold text-earth-900 text-base mb-2">{b.title}</h3>
              <p className="font-body text-earth-500 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          3. ONBOARDING PROCESS
      ══════════════════════════════════════════════════════════ */}
      <section className="bg-sand-50 border-y border-sand-200 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <SectionLabel>How it works</SectionLabel>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900 mb-3">
              From application to live listing
            </h2>
            <p className="font-body text-earth-500 max-w-lg mx-auto text-sm sm:text-base">
              A straightforward four-step process designed to get quality properties
              in front of travellers as quickly as possible.
            </p>
          </div>

          {/* Steps — desktop horizontal, mobile vertical */}
          <div className="relative">
            {/* Connector line (desktop only) */}
            <div className="hidden lg:block absolute top-12 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)]
                            h-0.5 bg-gradient-to-r from-brand-200 via-brand-400 to-emerald-400 z-0" />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-4 relative z-10">
              {STEPS.map((step, i) => (
                <div
                  key={step.number}
                  className="flex flex-col items-center text-center animate-fadeInUp"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {/* Number circle */}
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4
                                   border-2 shadow-md font-display font-bold text-lg
                                   ${i === 2
                                     ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                                     : 'bg-white border-brand-300 text-brand-600'}`}>
                    {step.number}
                  </div>

                  {/* Card */}
                  <div className="bg-white rounded-2xl border border-sand-200 p-5 shadow-card w-full">
                    <div className="flex justify-center mb-3">{step.icon}</div>
                    <h3 className="font-display font-semibold text-earth-900 text-sm sm:text-base mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body text-earth-500 text-xs sm:text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mid-section CTA */}
          <div className="text-center mt-12">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              Start Your Application
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          4. VERIFICATION & TRUST
      ══════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: image */}
          <div className="relative rounded-3xl overflow-hidden h-72 sm:h-96 shadow-hero animate-fadeInUp">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&auto=format&fit=crop&q=75"
              alt="Verified property interior"
              className="w-full h-full object-cover"
            />
            {/* Verified badge overlay */}
            <div className="absolute top-5 left-5">
              <div className="inline-flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 shadow-md">
                <ShieldCheck size={16} className="text-emerald-600" />
                <span className="font-body font-semibold text-emerald-700 text-sm">Nile Stay Verified</span>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          {/* Right: text */}
          <div className="animate-fadeInUp delay-200">
            <SectionLabel>Our standard</SectionLabel>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900 mb-4">
              Verification guests can trust
            </h2>
            <p className="font-body text-earth-600 text-sm sm:text-base leading-relaxed mb-6">
              Every property on Nile Stay goes through a manual verification process to ensure
              quality, trust, and safety for travellers. Our local team takes the time to assess
              each listing — because a trusted platform starts with trusted properties.
            </p>

            <ul className="space-y-3">
              {TRUST_POINTS.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 animate-fadeInUp"
                  style={{ animationDelay: `${(i + 1) * 80}ms` }}
                >
                  <CheckCircle2 size={17} className="text-emerald-500 mt-0.5 shrink-0" />
                  <span className="font-body text-sm text-earth-700">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
              <p className="font-body text-sm text-emerald-800 leading-relaxed">
                <span className="font-semibold">The Verified badge matters.</span>{' '}
                Travellers specifically filter for verified properties — earning it puts you ahead
                of unverified competition and builds long-term guest confidence in your brand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          5. WHAT TO PREPARE
      ══════════════════════════════════════════════════════════ */}
      <section className="bg-earth-950 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <SectionLabel>
              <span className="text-brand-300">Be ready</span>
            </SectionLabel>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
              What to prepare before applying
            </h2>
            <p className="font-body text-sand-400 max-w-lg mx-auto text-sm sm:text-base">
              Having these ready will make your application smooth and your verification faster.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PREPARE_ITEMS.map((item, i) => (
              <div
                key={item.title}
                className="bg-earth-900 border border-earth-800 rounded-2xl p-5 animate-fadeInUp
                           hover:border-brand-600 transition-colors duration-200"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-earth-800 border border-earth-700
                                flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display font-semibold text-white text-base mb-2">{item.title}</h3>
                <p className="font-body text-sand-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}

            {/* CTA card */}
            <div className="bg-brand-600 rounded-2xl p-5 flex flex-col justify-between
                            animate-fadeInUp"
                 style={{ animationDelay: `${PREPARE_ITEMS.length * 80}ms` }}>
              <div>
                <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center mb-4">
                  <Rocket size={20} className="text-white" />
                </div>
                <h3 className="font-display font-semibold text-white text-base mb-2">
                  Ready to go?
                </h3>
                <p className="font-body text-brand-200 text-sm leading-relaxed mb-4">
                  Don't wait — submit your application now and our team will be in touch within 48 hours.
                </p>
              </div>
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-brand-600
                           hover:bg-sand-50 font-body font-semibold text-sm px-5 py-3 rounded-xl
                           transition-colors shadow-md"
              >
                Apply Now <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          6. WHO WE SERVE / GUEST TYPES
      ══════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <SectionLabel>Your future guests</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900 mb-3">
            Who books through Nile Stay
          </h2>
          <p className="font-body text-earth-500 max-w-lg mx-auto text-sm sm:text-base">
            South Sudan attracts a diverse range of travellers — all actively searching for
            accommodation they can trust.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { emoji: '🏢', label: 'NGO Workers' },
            { emoji: '🌍', label: 'UN & Diplomats' },
            { emoji: '💼', label: 'Business Travellers' },
            { emoji: '✈️', label: 'Diaspora Visitors' },
            { emoji: '📰', label: 'Journalists' },
            { emoji: '🎓', label: 'Researchers' },
          ].map((g, i) => (
            <div
              key={g.label}
              className="bg-white border border-sand-200 rounded-2xl p-4 text-center
                         shadow-card card-lift animate-fadeInUp"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="text-3xl mb-2">{g.emoji}</div>
              <p className="font-body text-xs font-medium text-earth-700">{g.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          7. FAQ
      ══════════════════════════════════════════════════════════ */}
      <section className="bg-sand-50 border-t border-sand-200 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900 mb-3">
              Common questions from hosts
            </h2>
            <p className="font-body text-earth-500 text-sm sm:text-base">
              If your question isn't answered here, reach out to us directly on WhatsApp.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>

          {/* WhatsApp support link */}
          <div className="mt-8 text-center">
            <p className="font-body text-sm text-earth-500 mb-3">Still have questions?</p>
            <a
              href="https://wa.me/211920000000?text=I%20have%20a%20question%20about%20listing%20my%20property%20on%20Nile%20Stay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-sm font-medium
                         text-[#25D366] hover:text-[#1ebe5d] transition-colors"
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
              Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          8. BOTTOM CTA
      ══════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="relative bg-gradient-to-br from-brand-600 to-brand-800 rounded-3xl
                        overflow-hidden px-8 sm:px-16 py-16 text-center shadow-hero">
          {/* Decorative circles */}
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-brand-500/40 rounded-full blur-2xl" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-earth-900/30 rounded-full blur-2xl" />
          <div className="absolute top-6 left-8 w-3 h-3 bg-brand-300 rounded-full opacity-60" />
          <div className="absolute bottom-8 right-12 w-2 h-2 bg-white rounded-full opacity-40" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20
                            rounded-full px-4 py-1.5 mb-6">
              <Star size={13} className="text-amber-300 fill-amber-300" />
              <span className="font-body text-white/90 text-xs font-medium">
                Trusted by hosts across South Sudan
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Ready to Grow Your<br className="hidden sm:block" /> Property Business?
            </h2>
            <p className="font-body text-brand-200 text-sm sm:text-base leading-relaxed mb-10 max-w-lg mx-auto">
              Join the growing community of South Sudanese property owners building a sustainable
              hospitality business on Nile Stay. Your listing could be live within days.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-brand-700 hover:bg-sand-50 font-body font-bold
                           px-10 py-4 rounded-2xl transition-all duration-200 shadow-lg
                           hover:shadow-xl text-base flex items-center gap-2.5 w-full sm:w-auto justify-center"
              >
                Start Your Host Application
                <ArrowRight size={18} />
              </a>
              <Link
                to="/listings"
                className="font-body text-sm text-white/70 hover:text-white transition-colors
                           underline underline-offset-4"
              >
                See what listed properties look like
              </Link>
            </div>

            {/* Mini trust row */}
            <div className="flex flex-wrap justify-center gap-6 mt-10 pt-8 border-t border-white/15">
              {[
                { icon: '✅', text: 'Free to list' },
                { icon: '⚡', text: 'Live within days' },
                { icon: '🤝', text: 'No booking commission' },
                { icon: '📞', text: 'Dedicated host support' },
              ].map(t => (
                <div key={t.text} className="flex items-center gap-1.5">
                  <span className="text-sm">{t.icon}</span>
                  <span className="font-body text-xs text-white/70 font-medium">{t.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
