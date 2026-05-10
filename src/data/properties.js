/**
 * Mock property data for StaySS — South Sudan accommodation platform.
 * Each property uses a curated Unsplash photo that reflects warm,
 * East African hospitality aesthetics.
 * 
 * Structure is designed to map 1-to-1 with a future REST API response.
 */

export const CITIES = ['All', 'Juba', 'Wau', 'Malakal']

export const PRICE_RANGES = [
  { label: 'All prices', min: 0,  max: Infinity },
  { label: 'Under $25',  min: 0,  max: 25 },
  { label: '$25 – $50',  min: 25, max: 50 },
  { label: '$50 – $80',  min: 50, max: 80 },
]

export const AMENITIES_ICONS = {
  'Free Wi-Fi':        '📶',
  'Air Conditioning':  '❄️',
  'Generator Backup':  '⚡',
  'Secure Parking':    '🔒',
  'Daily Housekeeping':'🧹',
  'Restaurant On-site':'🍽️',
  'Airport Pickup':    '🚗',
  'Water Supply 24/7': '💧',
  'Laundry Service':   '👕',
  'Rooftop Terrace':   '🌇',
  'Conference Room':   '📋',
  'Security Guard':    '🛡️',
  'Hot Shower':        '🚿',
  'Swimming Pool':     '🏊',
  'Bar & Lounge':      '🍹',
  'Breakfast Included':'☕',
}

const PROPERTIES = [
  // ── Juba ──────────────────────────────────────────────────────────────────
  {
    id: 'juba-001',
    name: 'Acacia Lodge Juba',
    city: 'Juba',
    neighborhood: 'Juba Town Centre',
    pricePerNight: 65,
    rating: 4.8,
    reviewCount: 142,
    isVerified: true,
    isFeatured: true,
    whatsapp: '211920000001',
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&auto=format&fit=crop&q=70',
    ],
    shortDescription: 'A tranquil retreat in the heart of Juba with lush garden views and impeccable service.',
    description: `Acacia Lodge Juba is the city's most beloved boutique property — a haven of calm amid the energy of South Sudan's capital. Set within manicured tropical gardens and shaded by mature acacia trees, the lodge offers 24 well-appointed rooms that blend African craftsmanship with modern comfort.

Each room is fitted with quality linens, blackout curtains, powerful air conditioning, and a reliable generator that ensures uninterrupted power through the night. The in-house restaurant serves a full breakfast buffet each morning and a rotating menu of local and continental dishes in the evening.

The lodge is a favourite among NGO professionals, diplomats, and business travellers who value consistent quality and a genuinely welcoming atmosphere. Our dedicated staff speak English and Arabic and are available around the clock to assist with everything from transport bookings to recommendations for local markets.

Guests consistently highlight the dependable Wi-Fi, the freshly prepared meals, and the feeling of security that comes with 24-hour on-site guards and secure gated parking.`,
    amenities: [
      'Free Wi-Fi', 'Air Conditioning', 'Generator Backup',
      'Secure Parking', 'Daily Housekeeping', 'Restaurant On-site',
      'Airport Pickup', 'Water Supply 24/7', 'Security Guard', 'Breakfast Included',
    ],
    tags: ['Popular', 'Business'],
    mapLat: 4.8594,
    mapLng: 31.5713,
  },
  {
    id: 'juba-002',
    name: 'Nile View Guesthouse',
    city: 'Juba',
    neighborhood: 'Kator',
    pricePerNight: 40,
    rating: 4.5,
    reviewCount: 87,
    isVerified: true,
    isFeatured: true,
    whatsapp: '211920000002',
    thumbnail: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&auto=format&fit=crop&q=70',
    ],
    shortDescription: 'Clean, affordable rooms steps from the Nile with a breezy rooftop terrace perfect for sunsets.',
    description: `Nile View Guesthouse sits just three minutes' walk from the White Nile, offering guests spectacular water views from the rooftop terrace and from the upper-floor rooms. It's the ideal base for budget-conscious travellers who refuse to compromise on cleanliness or safety.

The guesthouse has 18 rooms in three categories — standard, superior, and family suite — all featuring freshly laundered cotton sheets, mosquito nets, ceiling fans, and air conditioning units. A communal kitchen is available for guest use, and a simple continental breakfast is included in every booking.

Owner-run by the Akec family since 2016, the guesthouse has cultivated a warm, community feel. Many long-term visitors return season after season, drawn by the honest pricing, spotless rooms, and the staff's genuine care. The rooftop terrace, with its string lights and canvas parasols, is the spot for evening drinks and conversation as the Nile catches the setting sun.`,
    amenities: [
      'Free Wi-Fi', 'Air Conditioning', 'Generator Backup',
      'Rooftop Terrace', 'Water Supply 24/7', 'Laundry Service',
      'Security Guard', 'Breakfast Included',
    ],
    tags: ['Budget-Friendly', 'Nile View'],
    mapLat: 4.8455,
    mapLng: 31.5870,
  },
  {
    id: 'juba-003',
    name: 'Capital Executive Suites',
    city: 'Juba',
    neighborhood: 'Hai Jalaba',
    pricePerNight: 80,
    rating: 4.7,
    reviewCount: 63,
    isVerified: true,
    isFeatured: false,
    whatsapp: '211920000003',
    thumbnail: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=800&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=1200&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&auto=format&fit=crop&q=70',
    ],
    shortDescription: 'Premium serviced suites for executives and long-stay guests — Juba\'s finest self-catering option.',
    description: `Capital Executive Suites redefines the standard for extended-stay accommodation in Juba. Twelve full apartment suites, each with a private kitchen, living area, and dedicated workspace, cater to professionals on longer assignments who need the comforts of home alongside hotel-grade reliability.

Every suite is fitted with a full-size refrigerator, microwave, induction hob, and full laundry facilities. Complimentary fibre Wi-Fi reaches all areas of the property, with dedicated bandwidth per suite to support video calls. The building runs on a commercial generator, guaranteeing 24/7 power.

A private conference room seats up to 12 and can be booked at preferential rates for guests. Secure underground parking, a swimming pool, and a lounge bar complete an offering that sets Capital Executive Suites apart as the premier choice for UN staff, NGO directors, and corporate clients working in Juba.`,
    amenities: [
      'Free Wi-Fi', 'Air Conditioning', 'Generator Backup',
      'Secure Parking', 'Swimming Pool', 'Conference Room',
      'Bar & Lounge', 'Laundry Service', 'Water Supply 24/7',
      'Security Guard', 'Airport Pickup',
    ],
    tags: ['Premium', 'Long-Stay'],
    mapLat: 4.8710,
    mapLng: 31.5812,
  },
  {
    id: 'juba-004',
    name: 'Sunrise Inn Juba',
    city: 'Juba',
    neighborhood: 'Gudele',
    pricePerNight: 28,
    rating: 4.2,
    reviewCount: 55,
    isVerified: false,
    isFeatured: false,
    whatsapp: '211920000004',
    thumbnail: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=70',
    ],
    shortDescription: 'Friendly neighbourhood guesthouse with home-cooked meals and comfortable basics done well.',
    description: `Sunrise Inn is a no-frills neighbourhood guesthouse in the growing Gudele district of Juba. Run by a local family with a long tradition of welcoming travellers, the inn offers 10 clean, air-conditioned rooms at a price point that makes it popular with local business travellers, visiting traders, and volunteers.

Meals are prepared fresh daily by the owner's household — expect hearty breakfasts of eggs, beans, bread, and chai, and simple but satisfying dinners on request. The communal sitting area, shaded by a corrugated iron roof and cooled by a large ceiling fan, is a natural meeting place where guests exchange stories and local tips.

Parking is available within the compound, and the inn sits close to major bus routes making it easy to access all parts of Juba. While not yet verified, the property has maintained consistently positive feedback from guests for honest pricing and genuine hospitality.`,
    amenities: [
      'Air Conditioning', 'Generator Backup',
      'Secure Parking', 'Daily Housekeeping',
      'Water Supply 24/7', 'Hot Shower',
    ],
    tags: ['Family-Run', 'Budget'],
    mapLat: 4.8350,
    mapLng: 31.5520,
  },

  // ── Wau ───────────────────────────────────────────────────────────────────
  {
    id: 'wau-001',
    name: 'Wau Garden Hotel',
    city: 'Wau',
    neighborhood: 'Wau Town',
    pricePerNight: 45,
    rating: 4.6,
    reviewCount: 78,
    isVerified: true,
    isFeatured: true,
    whatsapp: '211920000005',
    thumbnail: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&auto=format&fit=crop&q=70',
    ],
    shortDescription: 'Wau\'s most trusted hotel — established, comfortable, and surrounded by flowering gardens.',
    description: `Wau Garden Hotel has been the city's benchmark for reliable hospitality since 2011. Situated on a generous plot in the centre of Wau, the hotel's lush gardens, flowering bougainvillea, and mango trees create a surprisingly peaceful environment in the midst of Western Bahr el Ghazal's largest urban centre.

The 30-room property offers a range of room types, from standard doubles to an executive suite, all fully air-conditioned and generator-backed. The ground-floor restaurant is well regarded throughout the region for its blend of Dinka traditional dishes and continental staples, and is a popular venue for local business lunches.

The dedicated conference centre seats 40 and comes equipped with a projector, whiteboard, and reliable Wi-Fi. Hotel staff can arrange guided visits to local cultural sites including the Wau Cathedral and the city's vibrant weekly markets. Airport pickup is available for guests who pre-book.`,
    amenities: [
      'Free Wi-Fi', 'Air Conditioning', 'Generator Backup',
      'Secure Parking', 'Daily Housekeeping', 'Restaurant On-site',
      'Conference Room', 'Airport Pickup', 'Water Supply 24/7',
      'Security Guard', 'Breakfast Included',
    ],
    tags: ['Established', 'Conference'],
    mapLat: 7.7009,
    mapLng: 27.9870,
  },
  {
    id: 'wau-002',
    name: 'Bahr el Ghazal Guesthouse',
    city: 'Wau',
    neighborhood: 'Hai Nile',
    pricePerNight: 22,
    rating: 4.3,
    reviewCount: 41,
    isVerified: true,
    isFeatured: false,
    whatsapp: '211920000006',
    thumbnail: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&auto=format&fit=crop&q=70',
    ],
    shortDescription: 'Affordable, well-kept rooms in a quiet residential neighbourhood — a great base for Wau visits.',
    description: `Bahr el Ghazal Guesthouse is a compact, 12-room property tucked into Wau's residential Hai Nile district. Clean, quiet, and very honestly priced, it has become the go-to for researchers, journalists, health workers, and budget travellers who need a dependable bed in Wau without paying premium rates.

Rooms come with single or double beds, ceiling fans, air conditioning units, and mosquito nets. The shared garden terrace offers a pleasant space to work or relax in the early morning coolness. A simple breakfast of bread, eggs, and hot drinks is prepared daily by the caretaker family.

Management is flexible on long-stay discounts for guests staying more than five nights, and can assist with motorcycle taxi connections, local SIM cards, and introductions to trusted guides for trips into the surrounding region.`,
    amenities: [
      'Air Conditioning', 'Generator Backup',
      'Secure Parking', 'Water Supply 24/7',
      'Hot Shower', 'Breakfast Included',
    ],
    tags: ['Quiet', 'Budget-Friendly'],
    mapLat: 7.7120,
    mapLng: 27.9940,
  },
  {
    id: 'wau-003',
    name: 'Green Hill Lodge',
    city: 'Wau',
    neighborhood: 'Green Hill',
    pricePerNight: 55,
    rating: 4.4,
    reviewCount: 29,
    isVerified: true,
    isFeatured: false,
    whatsapp: '211920000007',
    thumbnail: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=70',
    ],
    shortDescription: 'Modern comforts on the outskirts of Wau — perfect for those wanting space, privacy, and fresh air.',
    description: `Green Hill Lodge is a newer property occupying a hillside plot just outside Wau's busy centre. The elevated position means cooler evenings, a natural breeze, and wide views over the surrounding countryside — a refreshing contrast to the heat of the valley town below.

The lodge's 16 rooms are designed in a contemporary style with terracotta tile floors, local wood furniture, and large windows. All rooms have strong air conditioning, full generator backing, and en-suite bathrooms with consistent hot water. The communal areas include a shaded outdoor dining terrace and a small but well-stocked bar serving cold drinks from early evening.

Green Hill is particularly popular with aid organisation teams and international NGO groups who book multiple rooms for project visits. Group rates and tailored meal packages are available on request. The property is set within a secure perimeter with a full-time security team.`,
    amenities: [
      'Free Wi-Fi', 'Air Conditioning', 'Generator Backup',
      'Secure Parking', 'Bar & Lounge', 'Daily Housekeeping',
      'Water Supply 24/7', 'Security Guard', 'Hot Shower',
    ],
    tags: ['Modern', 'Groups Welcome'],
    mapLat: 7.6950,
    mapLng: 27.9760,
  },

  // ── Malakal ───────────────────────────────────────────────────────────────
  {
    id: 'malakal-001',
    name: 'Upper Nile Resthouse',
    city: 'Malakal',
    neighborhood: 'Malakal Town',
    pricePerNight: 35,
    rating: 4.5,
    reviewCount: 52,
    isVerified: true,
    isFeatured: true,
    whatsapp: '211920000008',
    thumbnail: 'https://images.unsplash.com/photo-1594560913095-9d79d7d57a76?w=800&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1594560913095-9d79d7d57a76?w=1200&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1598928636135-d146006ff4be?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1603204077779-bed963ea7d0e?w=800&auto=format&fit=crop&q=70',
    ],
    shortDescription: 'A reliable, comfortable base in Malakal — clean rooms, honest pricing, and Nile proximity.',
    description: `Upper Nile Resthouse has earned its reputation as Malakal's most dependable guesthouse through a decade of consistent, reliable service. Located 10 minutes from the banks of the Nile and close to the UNMISS base and main market, the property is ideally positioned for humanitarian workers, traders, and regional travellers alike.

Sixteen rooms are on offer, split between standard single, double, and twin configurations. All rooms have air conditioning, generator backup, and private bathrooms with showers. The resthouse runs a solar water heating system that ensures hot water is available even during extended generator rest periods.

The dining area serves a fixed menu of local and international dishes three times a day. Cold drinks, bottled water, and basic provisions are stocked in the in-house tuck shop. The manager, a local resident of 30 years, maintains an extensive network of contacts and can assist guests in accessing services, arranging travel, or navigating the local administration.`,
    amenities: [
      'Free Wi-Fi', 'Air Conditioning', 'Generator Backup',
      'Secure Parking', 'Daily Housekeeping', 'Restaurant On-site',
      'Water Supply 24/7', 'Security Guard', 'Hot Shower',
    ],
    tags: ['Reliable', 'Central'],
    mapLat: 9.5342,
    mapLng: 31.6594,
  },
  {
    id: 'malakal-002',
    name: 'Sobat River Inn',
    city: 'Malakal',
    neighborhood: 'Sobat Junction',
    pricePerNight: 18,
    rating: 4.0,
    reviewCount: 33,
    isVerified: false,
    isFeatured: false,
    whatsapp: '211920000009',
    thumbnail: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1613553507747-5f8d62ad5904?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=70',
    ],
    shortDescription: 'The most affordable option in Malakal — simple, safe, and centrally located near the main market.',
    description: `Sobat River Inn is the budget traveller's first choice in Malakal. Eight basic rooms, all clean and with functional air conditioning, make this the most affordable guesthouse in town. The property is not yet formally verified but has built a quiet reputation for honesty and basic comfort.

Rooms come with single beds, mosquito nets, fans, and shared bathrooms. The communal sitting area doubles as a small canteen where the owner's wife prepares a daily menu of local staples — fish stew, ful, and rice dishes that fill you up for the day's work ahead.

The location near Sobat Junction means easy access to local transport heading east toward Ethiopia or south down the Nile. Staff are helpful with information on local routes and can store luggage safely for guests travelling onward.`,
    amenities: [
      'Air Conditioning', 'Generator Backup',
      'Water Supply 24/7', 'Security Guard',
    ],
    tags: ['Budget', 'Local Experience'],
    mapLat: 9.5410,
    mapLng: 31.6720,
  },
  {
    id: 'malakal-003',
    name: 'Nile Star Guesthouse',
    city: 'Malakal',
    neighborhood: 'Airport Road',
    pricePerNight: 48,
    rating: 4.6,
    reviewCount: 44,
    isVerified: true,
    isFeatured: true,
    whatsapp: '211920000010',
    thumbnail: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=70',
      'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&auto=format&fit=crop&q=70',
    ],
    shortDescription: 'Smartly designed rooms on Airport Road — the preferred choice for arriving and departing guests.',
    description: `Nile Star Guesthouse occupies a prime position on Airport Road, making it the natural first-night choice for travellers arriving into Malakal by air. Check-in is smooth and swift, airport pickup is included in all room rates, and the 10-minute journey between the airport and the guesthouse ensures minimal travel fatigue.

The property's 20 rooms were fully renovated in 2022 and represent the most modern standard of accommodation currently available in Malakal. Rooms feature queen beds, tile floors, large wall-mounted fans, air conditioning, and fast Wi-Fi. Fibre connectivity, where available from the local provider, is supplemented by a dedicated VSAT system ensuring consistent speeds for work calls.

The rooftop terrace is a highlight — a well-designed social space with comfortable seating, cold drink service, and striking views of the Upper Nile plains at dawn and dusk. Breakfast is freshly cooked and included in all room rates.`,
    amenities: [
      'Free Wi-Fi', 'Air Conditioning', 'Generator Backup',
      'Secure Parking', 'Rooftop Terrace', 'Airport Pickup',
      'Water Supply 24/7', 'Security Guard', 'Breakfast Included', 'Hot Shower',
    ],
    tags: ['Airport Nearby', 'Modern'],
    mapLat: 9.5580,
    mapLng: 31.6430,
  },
]

export default PROPERTIES

/**
 * Service-layer style helpers — ready to swap with real API calls.
 */
export function getPropertyById(id) {
  return PROPERTIES.find(p => p.id === id) || null
}

export function getFeaturedProperties() {
  return PROPERTIES.filter(p => p.isFeatured)
}

export function filterProperties({ city = 'All', minPrice = 0, maxPrice = Infinity } = {}) {
  return PROPERTIES.filter(p => {
    const cityMatch = city === 'All' || p.city === city
    const priceMatch = p.pricePerNight >= minPrice && p.pricePerNight <= maxPrice
    return cityMatch && priceMatch
  })
}

export function buildWhatsAppLink(property) {
  const text = encodeURIComponent(
    `Hello! I am interested in booking ${property.name} in ${property.city}. Could you please share availability and details?`
  )
  return `https://wa.me/${property.whatsapp}?text=${text}`
}
