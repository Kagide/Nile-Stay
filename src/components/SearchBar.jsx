import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, DollarSign } from 'lucide-react'
import { CITIES, PRICE_RANGES } from '../data/properties'

/**
 * SearchBar — used on the hero section.
 * Navigates to /listings with query params on submit.
 *
 * @param {'light'|'dark'} theme
 */
export default function SearchBar({ theme = 'light' }) {
  const navigate = useNavigate()
  const [city, setCity]       = useState('All')
  const [priceIdx, setPriceIdx] = useState(0)

  function handleSearch(e) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (city !== 'All') params.set('city', city)
    const range = PRICE_RANGES[priceIdx]
    if (range.min > 0)          params.set('minPrice', range.min)
    if (range.max !== Infinity)  params.set('maxPrice', range.max)
    navigate(`/listings?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSearch}
      className="bg-white rounded-2xl shadow-hero p-2 flex flex-col sm:flex-row gap-2"
    >
      {/* City selector */}
      <div className="flex items-center gap-2 flex-1 bg-sand-50 rounded-xl px-4 py-3 border border-sand-200">
        <MapPin size={16} className="text-brand-500 shrink-0" />
        <div className="flex flex-col flex-1 min-w-0">
          <label className="font-body text-xs text-earth-400 font-medium uppercase tracking-wide">
            Location
          </label>
          <select
            value={city}
            onChange={e => setCity(e.target.value)}
            className="font-body text-sm text-earth-800 bg-transparent border-none outline-none cursor-pointer
                       appearance-none font-medium"
          >
            {CITIES.map(c => (
              <option key={c} value={c}>{c === 'All' ? 'Anywhere in South Sudan' : c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px bg-sand-200 my-2" />

      {/* Price range */}
      <div className="flex items-center gap-2 flex-1 bg-sand-50 rounded-xl px-4 py-3 border border-sand-200">
        <DollarSign size={16} className="text-brand-500 shrink-0" />
        <div className="flex flex-col flex-1 min-w-0">
          <label className="font-body text-xs text-earth-400 font-medium uppercase tracking-wide">
            Price Range
          </label>
          <select
            value={priceIdx}
            onChange={e => setPriceIdx(Number(e.target.value))}
            className="font-body text-sm text-earth-800 bg-transparent border-none outline-none cursor-pointer
                       appearance-none font-medium"
          >
            {PRICE_RANGES.map((r, i) => (
              <option key={r.label} value={i}>{r.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="btn-primary flex items-center justify-center gap-2 sm:px-6 py-3 rounded-xl"
      >
        <Search size={17} />
        <span className="font-body font-semibold">Search</span>
      </button>
    </form>
  )
}
