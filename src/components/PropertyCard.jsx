import { Link } from 'react-router-dom'
import { MapPin, Star } from 'lucide-react'
import VerifiedBadge from './VerifiedBadge'

/**
 * PropertyCard — used in listings grid and featured section.
 * Renders thumbnail, key info, price, and verified status.
 */
export default function PropertyCard({ property, animationDelay = 0 }) {
  const {
    id, name, city, neighborhood, pricePerNight,
    rating, reviewCount, isVerified, thumbnail, tags,
  } = property

  return (
    <Link
      to={`/property/${id}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-card card-lift border border-sand-100
                 animate-fadeInUp"
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden h-52">
        <img
          src={thumbnail}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Price badge */}
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-xl
                        px-3 py-1.5 shadow-md">
          <span className="font-display font-bold text-brand-600 text-base">
            ${pricePerNight}
          </span>
          <span className="font-body text-earth-500 text-xs">/night</span>
        </div>

        {/* Verified badge */}
        {isVerified && (
          <div className="absolute top-3 left-3">
            <VerifiedBadge size="sm" />
          </div>
        )}

        {/* Tag chips */}
        {tags && tags.length > 0 && (
          <div className="absolute top-3 right-3 flex flex-col items-end gap-1">
            {tags.slice(0, 1).map(tag => (
              <span key={tag} className="badge-city bg-black/40 text-white border-transparent text-xs">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Location */}
        <div className="flex items-center gap-1 mb-1.5">
          <MapPin size={12} className="text-brand-500 shrink-0" />
          <span className="font-body text-xs text-earth-500 truncate">
            {neighborhood}, {city}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-display font-semibold text-earth-900 text-base leading-snug
                       group-hover:text-brand-600 transition-colors line-clamp-2 mb-2">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-auto">
          <Star size={13} className="text-amber-400 fill-amber-400" />
          <span className="font-body font-medium text-earth-800 text-sm">{rating.toFixed(1)}</span>
          <span className="font-body text-earth-400 text-xs">({reviewCount} reviews)</span>
        </div>
      </div>
    </Link>
  )
}
