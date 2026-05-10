import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  MapPin, Star, ArrowLeft, ChevronLeft, ChevronRight,
  X, Share2, Heart, Check,
} from 'lucide-react'
import VerifiedBadge from '../components/VerifiedBadge'
import PropertyCard from '../components/PropertyCard'
import { getPropertyById, buildWhatsAppLink, AMENITIES_ICONS } from '../data/properties'
import PROPERTIES from '../data/properties'

/* WhatsApp SVG icon */
const WAIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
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
)

/* ── Lightbox ──────────────────────────────────────────────────── */
function Lightbox({ images, startIdx, onClose }) {
  const [current, setCurrent] = useState(startIdx)
  const prev = () => setCurrent(c => (c - 1 + images.length) % images.length)
  const next = () => setCurrent(c => (c + 1) % images.length)

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fadeIn"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-5 right-5 text-white/70 hover:text-white p-2 rounded-full
                   bg-white/10 hover:bg-white/20 transition-colors"
      >
        <X size={22} />
      </button>
      <button
        onClick={e => { e.stopPropagation(); prev() }}
        className="absolute left-4 text-white/70 hover:text-white p-3 rounded-full
                   bg-white/10 hover:bg-white/20 transition-colors"
      >
        <ChevronLeft size={24} />
      </button>
      <img
        src={images[current]}
        alt={`Photo ${current + 1}`}
        className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl animate-scaleIn"
        onClick={e => e.stopPropagation()}
      />
      <button
        onClick={e => { e.stopPropagation(); next() }}
        className="absolute right-4 text-white/70 hover:text-white p-3 rounded-full
                   bg-white/10 hover:bg-white/20 transition-colors"
      >
        <ChevronRight size={24} />
      </button>
      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-body text-white/60 text-sm">
        {current + 1} / {images.length}
      </p>
    </div>
  )
}

/* ── Main component ──────────────────────────────────────────────── */
export default function PropertyPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const property = getPropertyById(id)

  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [saved, setSaved]             = useState(false)
  const [copied, setCopied]           = useState(false)

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 bg-warm-gradient">
        <div className="text-center px-4">
          <div className="text-6xl mb-4">🏚️</div>
          <h1 className="font-display text-2xl font-bold text-earth-900 mb-2">Property not found</h1>
          <p className="font-body text-earth-500 mb-6">
            This property may have been removed or the link is invalid.
          </p>
          <button onClick={() => navigate('/listings')} className="btn-primary">
            Browse all listings
          </button>
        </div>
      </div>
    )
  }

  const {
    name, city, neighborhood, pricePerNight, rating, reviewCount,
    isVerified, images, description, amenities, tags, whatsapp,
  } = property

  const waLink = buildWhatsAppLink(property)

  // Similar properties (same city, different id, max 3)
  const similar = PROPERTIES
    .filter(p => p.city === city && p.id !== id)
    .slice(0, 3)

  function handleShare() {
    if (navigator.share) {
      navigator.share({ title: name, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-warm-gradient pt-16">
      {/* Lightbox */}
      {lightboxIdx !== null && (
        <Lightbox
          images={images}
          startIdx={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

        {/* ── Breadcrumb / Back ── */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 font-body text-sm text-earth-500
                       hover:text-brand-600 transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
            Back
          </button>
          <span className="text-earth-300">/</span>
          <Link to="/listings" className="font-body text-sm text-earth-500 hover:text-brand-600 transition-colors">
            Listings
          </Link>
          <span className="text-earth-300">/</span>
          <span className="font-body text-sm text-earth-700 truncate max-w-xs">{name}</span>
        </div>

        {/* ── Image Gallery ── */}
        <div className="gallery-grid rounded-2xl overflow-hidden mb-8 h-72 sm:h-96">
          {/* Main image */}
          <div
            className="relative cursor-pointer overflow-hidden"
            onClick={() => setLightboxIdx(0)}
          >
            <img
              src={images[0]}
              alt={`${name} – main photo`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors" />
          </div>

          {/* Secondary images */}
          <div
            className="relative cursor-pointer overflow-hidden"
            onClick={() => setLightboxIdx(1)}
          >
            <img
              src={images[1]}
              alt={`${name} – photo 2`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div
            className="relative cursor-pointer overflow-hidden"
            onClick={() => setLightboxIdx(2)}
          >
            <img
              src={images[2]}
              alt={`${name} – photo 3`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            {images.length > 3 && (
              <div
                className="absolute inset-0 bg-black/45 flex items-center justify-center cursor-pointer"
                onClick={() => setLightboxIdx(2)}
              >
                <span className="font-body font-semibold text-white text-sm">
                  +{images.length - 3} photos
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ── Main content grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: details */}
          <div className="lg:col-span-2 space-y-8">

            {/* Title block */}
            <div className="animate-fadeInUp">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {isVerified && <VerifiedBadge size="md" />}
                {tags?.map(tag => (
                  <span key={tag} className="badge-city">{tag}</span>
                ))}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold text-earth-900 mb-2">
                {name}
              </h1>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-brand-500" />
                  <span className="font-body text-earth-500 text-sm">{neighborhood}, {city}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span className="font-body font-medium text-earth-800 text-sm">
                    {rating.toFixed(1)}
                  </span>
                  <span className="font-body text-earth-400 text-sm">({reviewCount} reviews)</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3 mt-4">
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 font-body text-sm text-earth-500
                             hover:text-brand-600 transition-colors"
                >
                  {copied ? <Check size={14} className="text-emerald-500" /> : <Share2 size={14} />}
                  {copied ? 'Copied!' : 'Share'}
                </button>
                <button
                  onClick={() => setSaved(!saved)}
                  className={`flex items-center gap-2 font-body text-sm transition-colors
                              ${saved ? 'text-rose-500' : 'text-earth-500 hover:text-rose-500'}`}
                >
                  <Heart size={14} className={saved ? 'fill-rose-500' : ''} />
                  {saved ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>

            {/* Divider */}
            <hr className="border-sand-200" />

            {/* Description */}
            <div className="animate-fadeInUp delay-100">
              <h2 className="font-display text-xl font-semibold text-earth-900 mb-4">
                About this property
              </h2>
              <div className="space-y-3">
                {description.split('\n\n').map((para, i) => (
                  <p key={i} className="font-body text-earth-600 text-sm leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Divider */}
            <hr className="border-sand-200" />

            {/* Amenities */}
            <div className="animate-fadeInUp delay-200">
              <h2 className="font-display text-xl font-semibold text-earth-900 mb-4">
                What's included
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {amenities.map(amenity => (
                  <div key={amenity} className="amenity-pill">
                    <span className="text-base">{AMENITIES_ICONS[amenity] || '✓'}</span>
                    <span className="font-body text-sm text-earth-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <hr className="border-sand-200" />

            {/* Location */}
            <div className="animate-fadeInUp delay-300">
              <h2 className="font-display text-xl font-semibold text-earth-900 mb-4">
                Location
              </h2>
              <div className="bg-sand-100 border border-sand-200 rounded-2xl overflow-hidden h-52
                              flex items-center justify-center relative">
                {/* Static map placeholder — swap with Mapbox/Leaflet in production */}
                <img
                  src={`https://api.mapbox.com/styles/v1/mapbox/outdoors-v12/static/
                    ${property.mapLng},${property.mapLat},12,0/640x300@2x
                    ?access_token=pk.placeholder`
                    .replace(/\s+/g, '')}
                  alt="Map"
                  className="w-full h-full object-cover opacity-0"
                  onError={() => {}}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center">
                    <MapPin size={22} className="text-brand-600" />
                  </div>
                  <div className="text-center">
                    <p className="font-display font-semibold text-earth-800">{neighborhood}, {city}</p>
                    <p className="font-body text-xs text-earth-500 mt-1">
                      {property.mapLat.toFixed(4)}°N, {property.mapLng.toFixed(4)}°E
                    </p>
                  </div>
                  <a
                    href={`https://www.google.com/maps?q=${property.mapLat},${property.mapLng}`}
                    target="_blank" rel="noopener noreferrer"
                    className="btn-secondary text-xs py-2 px-4"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Booking card ── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl border border-sand-200 shadow-card p-6 animate-fadeInUp delay-100">

                {/* Price */}
                <div className="flex items-end gap-1 mb-1">
                  <span className="font-display text-3xl font-bold text-earth-900">
                    ${pricePerNight}
                  </span>
                  <span className="font-body text-earth-400 text-sm mb-1">/night</span>
                </div>
                <div className="flex items-center gap-1 mb-5">
                  <Star size={13} className="text-amber-400 fill-amber-400" />
                  <span className="font-body text-sm font-medium text-earth-700">{rating.toFixed(1)}</span>
                  <span className="font-body text-xs text-earth-400">· {reviewCount} reviews</span>
                </div>

                {/* Info rows */}
                <div className="space-y-3 mb-5">
                  <div className="flex items-center justify-between py-2 border-b border-sand-100">
                    <span className="font-body text-sm text-earth-500">Location</span>
                    <span className="font-body text-sm font-medium text-earth-800 text-right max-w-[55%]">
                      {neighborhood}, {city}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-sand-100">
                    <span className="font-body text-sm text-earth-500">Status</span>
                    {isVerified ? (
                      <VerifiedBadge size="sm" />
                    ) : (
                      <span className="font-body text-xs text-earth-400">Unverified</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="font-body text-sm text-earth-500">Contact</span>
                    <span className="font-body text-sm font-medium text-earth-800">+{whatsapp}</span>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href={waLink}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <WAIcon />
                  Book via WhatsApp
                </a>

                <p className="font-body text-xs text-earth-400 text-center mt-3 leading-relaxed">
                  Opens WhatsApp with a pre-filled message. Free to contact — no booking fees.
                </p>
              </div>

              {/* Trust note */}
              <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="text-emerald-600 mt-0.5">
                    <Check size={16} />
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-emerald-800">
                      {isVerified ? 'StaySS Verified Property' : 'Direct Booking'}
                    </p>
                    <p className="font-body text-xs text-emerald-700 mt-0.5 leading-relaxed">
                      {isVerified
                        ? 'This property has been inspected by our local team for quality and safety.'
                        : 'Contact the property directly via WhatsApp to confirm details before booking.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Similar properties ── */}
        {similar.length > 0 && (
          <section className="mt-16 pt-12 border-t border-sand-200">
            <h2 className="font-display text-2xl font-bold text-earth-900 mb-6">
              More stays in {city}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {similar.map((p, i) => (
                <PropertyCard key={p.id} property={p} animationDelay={i * 80} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ── Mobile sticky footer CTA ── */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-sand-200 p-4 shadow-lg">
        <div className="flex items-center justify-between max-w-sm mx-auto gap-4">
          <div>
            <span className="font-display text-xl font-bold text-earth-900">${pricePerNight}</span>
            <span className="font-body text-earth-400 text-sm">/night</span>
          </div>
          <a
            href={waLink}
            target="_blank" rel="noopener noreferrer"
            className="flex-1 btn-whatsapp py-3 text-base"
          >
            <WAIcon />
            Book via WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom padding for mobile CTA */}
      <div className="lg:hidden h-24" />
    </div>
  )
}
