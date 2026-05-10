import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import FilterPanel from '../components/FilterPanel'
import PropertyCard from '../components/PropertyCard'
import { PRICE_RANGES, filterProperties } from '../data/properties'

export default function ListingsPage() {
  const [searchParams] = useSearchParams()
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // Initialise filters from URL query params
  const [selectedCity,     setSelectedCity]     = useState(searchParams.get('city') || 'All')
  const [selectedPriceIdx, setSelectedPriceIdx] = useState(0)
  const [verifiedOnly,     setVerifiedOnly]     = useState(false)
  const [searchQuery,      setSearchQuery]      = useState('')

  // Sync URL params on mount
  useEffect(() => {
    const city = searchParams.get('city')
    if (city) setSelectedCity(city)
    const minP = Number(searchParams.get('minPrice') || 0)
    const maxP = Number(searchParams.get('maxPrice') || Infinity)
    const idx = PRICE_RANGES.findIndex(r => r.min === minP && r.max === maxP)
    if (idx >= 0) setSelectedPriceIdx(idx)
  }, [])

  const filteredProperties = useMemo(() => {
    const range = PRICE_RANGES[selectedPriceIdx]
    let results = filterProperties({
      city: selectedCity,
      minPrice: range.min,
      maxPrice: range.max,
    })
    if (verifiedOnly) results = results.filter(p => p.isVerified)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      results = results.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.neighborhood.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      )
    }
    return results
  }, [selectedCity, selectedPriceIdx, verifiedOnly, searchQuery])

  function clearFilters() {
    setSelectedCity('All')
    setSelectedPriceIdx(0)
    setVerifiedOnly(false)
    setSearchQuery('')
  }

  const hasActiveFilters =
    selectedCity !== 'All' || selectedPriceIdx !== 0 || verifiedOnly || searchQuery.trim() !== ''

  return (
    <div className="min-h-screen bg-warm-gradient pt-16">
      {/* ── Page header ── */}
      <div className="bg-white border-b border-sand-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-earth-900 mb-1">
            Accommodation in South Sudan
          </h1>
          <p className="font-body text-earth-500 text-sm">
            Verified guesthouses, hotels, and lodges — book directly via WhatsApp.
          </p>

          {/* Text search + mobile filter toggle */}
          <div className="flex gap-3 mt-5">
            <div className="flex-1 relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-earth-400 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search by name, city, or keyword…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="input-field w-full pl-9 pr-4"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-earth-400 hover:text-earth-600"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Mobile filter button */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden flex items-center gap-2 btn-secondary text-sm"
            >
              <SlidersHorizontal size={15} />
              Filters
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-brand-500 ml-0.5" />
              )}
            </button>
          </div>

          {/* Active filter chips */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mt-3">
              {selectedCity !== 'All' && (
                <span className="filter-chip filter-chip-active text-xs flex items-center gap-1.5">
                  📍 {selectedCity}
                  <button onClick={() => setSelectedCity('All')}><X size={11} /></button>
                </span>
              )}
              {selectedPriceIdx !== 0 && (
                <span className="filter-chip filter-chip-active text-xs flex items-center gap-1.5">
                  💰 {PRICE_RANGES[selectedPriceIdx].label}
                  <button onClick={() => setSelectedPriceIdx(0)}><X size={11} /></button>
                </span>
              )}
              {verifiedOnly && (
                <span className="filter-chip filter-chip-active text-xs flex items-center gap-1.5">
                  ✅ Verified only
                  <button onClick={() => setVerifiedOnly(false)}><X size={11} /></button>
                </span>
              )}
              <button
                onClick={clearFilters}
                className="font-body text-xs text-earth-500 hover:text-brand-600 transition-colors underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-7">

          {/* ── Desktop sidebar filters ── */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24">
              <FilterPanel
                selectedCity={selectedCity}
                setSelectedCity={setSelectedCity}
                selectedPriceIdx={selectedPriceIdx}
                setSelectedPriceIdx={setSelectedPriceIdx}
                verifiedOnly={verifiedOnly}
                setVerifiedOnly={setVerifiedOnly}
                totalCount={filteredProperties.length}
              />
            </div>
          </aside>

          {/* ── Mobile filters (collapsible) ── */}
          {showMobileFilters && (
            <div className="lg:hidden fixed inset-0 z-40 flex">
              {/* Backdrop */}
              <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={() => setShowMobileFilters(false)}
              />
              {/* Drawer */}
              <div className="relative ml-auto w-80 max-w-full bg-white h-full overflow-y-auto p-5 shadow-xl animate-scaleIn">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-display font-semibold text-earth-900">Filters</h2>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-2 rounded-lg hover:bg-sand-50"
                  >
                    <X size={18} className="text-earth-600" />
                  </button>
                </div>
                <FilterPanel
                  selectedCity={selectedCity}
                  setSelectedCity={setSelectedCity}
                  selectedPriceIdx={selectedPriceIdx}
                  setSelectedPriceIdx={setSelectedPriceIdx}
                  verifiedOnly={verifiedOnly}
                  setVerifiedOnly={setVerifiedOnly}
                  totalCount={filteredProperties.length}
                />
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="btn-primary w-full mt-5"
                >
                  Show {filteredProperties.length} results
                </button>
              </div>
            </div>
          )}

          {/* ── Listings grid ── */}
          <div className="flex-1 min-w-0">
            {filteredProperties.length === 0 ? (
              <div className="text-center py-24">
                <div className="text-5xl mb-4">🏠</div>
                <h3 className="font-display text-xl font-semibold text-earth-800 mb-2">
                  No properties found
                </h3>
                <p className="font-body text-earth-500 text-sm mb-6">
                  Try adjusting your filters or searching for a different location.
                </p>
                <button onClick={clearFilters} className="btn-primary">
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                <p className="font-body text-earth-500 text-sm mb-5">
                  Showing <strong className="text-earth-700">{filteredProperties.length}</strong>{' '}
                  {filteredProperties.length === 1 ? 'property' : 'properties'}
                  {selectedCity !== 'All' ? ` in ${selectedCity}` : ''}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredProperties.map((p, i) => (
                    <PropertyCard key={p.id} property={p} animationDelay={i * 60} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
