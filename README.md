# 🏨 Nile Stay

**South Sudan's trusted accommodation platform** — connecting travellers with verified guesthouses, hotels, and lodges across Juba, Wau, and Malakal.

> Built as a production-ready MVP to demonstrate how travellers can search, browse, and book accommodation across South Sudan, while property owners can apply to list through a professional onboarding flow.

---

## 📸 Screenshots

| Home | Listings | Property Detail | Become a Host |
|------|----------|-----------------|---------------|
| Hero search, featured stays, city explorer | Filterable grid with sidebar | Gallery, amenities, WhatsApp CTA | Full host onboarding flow |

---

## ✨ Features

### For Travellers
- 🔍 **Search & filter** by city (Juba, Wau, Malakal) and price range
- 🏠 **Property listings** with verified badges, ratings, and real photos
- 📋 **Detailed property pages** with image gallery (lightbox), amenities, and map location
- 📱 **Book via WhatsApp** — direct link with pre-filled message, no middlemen
- 💾 **Save & share** properties

### For Hosts
- 📝 **Professional onboarding page** at `/become-a-host`
- 🔗 **Google Form integration** for host applications
- 🛡️ **Verification system** explainer — how the Nile Stay badge works
- ❓ **FAQ accordion** covering common host questions

### Platform
- ✅ **10 realistic mock properties** across 3 cities with full descriptions
- 📱 **Fully responsive** — mobile-first design
- ⚡ **Smooth animations** — fade-in, card hover lift, stagger delays
- 🎨 **Consistent design system** — earth tones, warm oranges, Playfair Display + DM Sans

---

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| [React](https://react.dev) | 18.2 | UI framework |
| [Vite](https://vitejs.dev) | 5.1 | Build tool & dev server |
| [React Router](https://reactrouter.com) | 6.22 | Client-side routing |
| [Tailwind CSS](https://tailwindcss.com) | 3.4 | Utility-first styling |
| [Lucide React](https://lucide.dev) | 0.383 | Icons |

---

## 📁 Project Structure

```
nile-stay/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Responsive nav, transparent-on-hero, mobile menu
│   │   ├── Footer.jsx          # 4-column footer with contact & links
│   │   ├── PropertyCard.jsx    # Listing card with image, price, badge, hover lift
│   │   ├── SearchBar.jsx       # City + price range search → navigates to /listings
│   │   ├── FilterPanel.jsx     # Sidebar filters (city chips, price radio, verified toggle)
│   │   └── VerifiedBadge.jsx   # Reusable verified badge (sm / md / lg sizes)
│   ├── data/
│   │   └── properties.js       # Mock data + helper functions (ready for API swap)
│   ├── pages/
│   │   ├── HomePage.jsx        # Hero, stats, featured listings, cities, trust, CTA
│   │   ├── ListingsPage.jsx    # Search, filters, grid, empty state
│   │   ├── PropertyPage.jsx    # Gallery, lightbox, amenities, booking card, similar properties
│   │   └── BecomeAHostPage.jsx # Full host onboarding — benefits, steps, FAQ, CTA
│   ├── services/               # Reserved for future API calls
│   ├── App.jsx                 # Router setup + ScrollToTop
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles, Tailwind layers, animations
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json                 # SPA routing fix for Vercel
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** `v18` or higher — [Download](https://nodejs.org)
- **npm** `v9` or higher (comes with Node) — or use `yarn` / `pnpm`

Check your versions:
```bash
node --version   # should be v18+
npm --version    # should be v9+
```

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/nile-stay.git
cd nile-stay
```

**2. Install dependencies**
```bash
npm install
```

This installs:
- `react` + `react-dom` — UI framework
- `react-router-dom` — page routing
- `lucide-react` — icons
- `vite` + `@vitejs/plugin-react` — dev server & bundler
- `tailwindcss` + `postcss` + `autoprefixer` — styling

**3. Start the development server**
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## ⚙️ Configuration

### Add Your Google Form Link

The host onboarding flow uses a placeholder Google Form URL. Replace it in **two files**:

**`src/pages/BecomeAHostPage.jsx`** — line 14:
```js
const GOOGLE_FORM_URL = 'YOUR_GOOGLE_FORM_LINK'
// Replace with:
const GOOGLE_FORM_URL = 'https://forms.google.com/your-actual-form-id'
```

**`src/pages/HomePage.jsx`** — the "Apply to Become a Host" button in the CTA banner:
```jsx
href="YOUR_GOOGLE_FORM_LINK"
// Replace with:
href="https://forms.google.com/your-actual-form-id"
```

### Update WhatsApp Number

The booking and host support WhatsApp number is set in multiple places. Search for `211920000000` across the `src/` folder and replace with your real number (international format, no `+` or spaces):

```bash
# Find all occurrences
grep -r "211920000000" src/
```

### Update Property Data

All mock properties live in `src/data/properties.js`. Edit, add, or remove properties in the `PROPERTIES` array. Each property follows this shape:

```js
{
  id: 'juba-001',                  // unique slug
  name: 'Acacia Lodge Juba',
  city: 'Juba',                    // 'Juba' | 'Wau' | 'Malakal'
  neighborhood: 'Juba Town Centre',
  pricePerNight: 65,               // USD
  rating: 4.8,
  reviewCount: 142,
  isVerified: true,
  isFeatured: true,                // appears on homepage
  whatsapp: '211920000001',        // number only, no + or spaces
  thumbnail: 'https://...',        // main card image
  images: ['https://...', ...],    // gallery images (min 3)
  shortDescription: '...',
  description: `...`,              // full multi-paragraph description
  amenities: ['Free Wi-Fi', ...],  // keys from AMENITIES_ICONS map
  tags: ['Popular', 'Business'],
  mapLat: 4.8594,
  mapLng: 31.5713,
}
```

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local dev server at `localhost:5173` |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |

---

## 🌐 Deploying to Vercel (Recommended)

Vercel is the easiest deployment option for this project. The `vercel.json` file is already included to handle client-side routing correctly.

### Option A — Vercel Dashboard (No CLI needed)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Vercel auto-detects Vite — leave all settings as default:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
6. Click **Deploy**

Your site will be live at `https://your-project.vercel.app` in about 60 seconds.

### Option B — Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project root
vercel

# Follow the prompts, then deploy to production:
vercel --prod
```

---

## 🌐 Deploying to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) → **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub repository
4. Set build settings:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
5. Click **Deploy site**

**Important:** Netlify needs a redirect rule for client-side routing. Create a file at:

```
public/_redirects
```

With this content:
```
/*  /index.html  200
```

---

## 🌐 Deploying to GitHub Pages

GitHub Pages requires a base path configuration.

**1. Install the gh-pages package:**
```bash
npm install --save-dev gh-pages
```

**2. Update `vite.config.js`:**
```js
export default defineConfig({
  plugins: [react()],
  base: '/nile-stay/',   // replace with your repo name
})
```

**3. Add deploy scripts to `package.json`:**
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

**4. Deploy:**
```bash
npm run deploy
```

---

## 🌐 Deploying to Render

1. Push to GitHub
2. Go to [render.com](https://render.com) → **New** → **Static Site**
3. Connect your repository
4. Settings:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
5. Add a rewrite rule: `/* → /index.html` (200)
6. Click **Create Static Site**

---

## 🔮 Roadmap — Future API Integration

The project is structured for a clean backend swap. The `src/services/` directory is reserved for API calls. The helper functions in `src/data/properties.js` (`getPropertyById`, `filterProperties`, `getFeaturedProperties`) match the shape of typical REST responses and can be replaced with `fetch` calls without touching any component.

Planned features:
- [ ] Real property database (Supabase / Firebase / custom API)
- [ ] Host dashboard to manage listings
- [ ] Guest inquiry tracking
- [ ] Admin verification workflow
- [ ] Email notifications on new applications
- [ ] Interactive Mapbox/Leaflet map on property pages
- [ ] Multi-language support (English + Arabic)

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — you are free to use, modify, and distribute it.

---

## 📬 Contact

Built for South Sudan 🇸🇸

For partnership or listing enquiries:
- **WhatsApp:** [+211 920 000 000](https://wa.me/211920000000)
- **Email:** hello@nilestay.com
- **Website:** [nilestay.com](https://nilestay.com)

---

<p align="center">
  Built with ❤️ for South Sudan
</p>
