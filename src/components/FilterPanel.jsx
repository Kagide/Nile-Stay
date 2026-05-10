import { MapPin, SlidersHorizontal, ShieldCheck } from 'lucide-react'
import { CITIES, PRICE_RANGES } from '../data/properties'

/**
 * FilterPanel — sidebar/top-bar filters for the listings page.
 * Controlled component: all state lives in ListingsPage.
 */
export default function FilterPanel({
  selectedCity,
  setSelectedCity,
  selectedPriceIdx,
  setSelectedPriceIdx,
  verifiedOnly,
  setVerifiedOnly,
  totalCount,
}) {
  return (
    <div className="bg-white rounded-2xl border border-sand-200 shadow-card p-5">
      <div className="flex items-center gap-2 mb-5">
        <SlidersHorizontal size={16} className="text-brand-500" />
        <h3 className="font-display font-semibold text-earth-800 text-base">Filters</h3>
        <span className="ml-auto font-body text-xs text-earth-400">
          {totalCount} {totalCount === 1 ? 'property' : 'properties'}
        </span>
      </div>

      {/* City */}
      <div className="mb-6">
        <div className="flex items-center gap-1.5 mb-3">
          <MapPin size={13} className="text-brand-500" />
          <span className="font-body text-xs font-medium text-earth-500 uppercase tracking-wider">City</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {CITIES.map(city => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`filter-chip ${
                selectedCity === city ? 'filter-chip-active' : 'filter-chip-inactive'
              }`}
            >
              {city === 'All' ? 'All Cities' : city}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <div className="flex items-center gap-1.5 mb-3">
          <span className="font-body text-xs font-medium text-earth-500 uppercase tracking-wider">Price per night</span>
        </div>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map((range, i) => (
            <label
              key={range.label}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors
                              ${selectedPriceIdx === i
                                ? 'border-brand-500 bg-brand-500'
                                : 'border-earth-300 group-hover:border-brand-400'}`}
              >
                {selectedPriceIdx === i && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </div>
              <input
                type="radio"
                name="priceRange"
                className="sr-only"
                checked={selectedPriceIdx === i}
                onChange={() => setSelectedPriceIdx(i)}
              />
              <span className={`font-body text-sm transition-colors
                                ${selectedPriceIdx === i ? 'text-brand-600 font-medium' : 'text-earth-600'}`}>
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Verified Only */}
      <div className="border-t border-sand-100 pt-5">
        <label className="flex items-center gap-3 cursor-pointer group">
          <div
            onClick={() => setVerifiedOnly(!verifiedOnly)}
            className={`w-10 h-6 rounded-full transition-colors relative
                        ${verifiedOnly ? 'bg-brand-500' : 'bg-earth-200 group-hover:bg-earth-300'}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all
                            ${verifiedOnly ? 'left-5' : 'left-1'}`}
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-emerald-600" />
              <span className="font-body text-sm font-medium text-earth-700">Verified only</span>
            </div>
            <p className="font-body text-xs text-earth-400 mt-0.5">Properties vetted by StaySS team</p>
          </div>
        </label>
      </div>
    </div>
  )
}
