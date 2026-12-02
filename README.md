# DeepCytes Webstore Redesign

A multi-page React UI/UX redesign prototype for the [DeepCytes Sanctum Suite Webstore](https://webstore.deepcytes.io/), preserving the original dark obsidian surfaces and cyan/blue cybersecurity palette while improving visual hierarchy, typography, responsiveness, and interactive flows.

Repository: `https://github.com/mandar1818/deepcytes-webstore-redesign`

## Routes & Features

- **`/` — Homepage:** Interactive Sanctum Core device shield showcasing 6 protected mobile surfaces, a 5-pillar *The Reality* threat brief explorer, and an interactive *8-Layer Ecosystem* selector.
- **`/products` — Products Catalog:** All 8 Sanctum Core modules (`Guardient`, `AltSafe`, `Secure Line`, `LockGuard+`, `NoSurveil`, `CIB- Cyber Investigations Battleground`, `DeepCloak`, and `BlackoutMode`) with real-time search, tier filtering (`All Modules`, `Free Access`, `Pro Modules`), and synced multi-currency pricing (`INR`, `USD`, `GBP`).
- **`/guardient` — Guardient Product Details:** Dedicated product showcase with free Android APK install modal and Google Play action, 5-screenshot horizontal gallery with keyboard-accessible lightbox, feature category filters, *App Info* and *Data Safety* panels, formatted *Privacy Policy* and *Terms of Service* accordions, and ratings/reviews.
- **`/why-sanctum` — Why Sanctum:** Filterable deep-dive into the 5 mobile threat vectors, verified on-device privacy architecture principles, and threat-to-module defense mapping.
- **Shared Navigation & Commerce Shell:** Sticky responsive `Navbar`, tablet/mobile `MobileNavDrawer` with scroll locking, slide-over `CartDrawer` with live currency subtotals, and a *Store Account Portal* `LoginModal`.

## Tech Stack

- **Framework:** React 19 (JSX) + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Linting:** Oxlint

## Project Structure

```text
public/
  favicon.svg
  images/
    dclogoUK.png
    guardient/          # WebP app screenshots (6.webp–10.webp)
    products/           # Module icons
    threats/            # Threat pillar artwork
src/
  components/
    guardient/          # Hero, gallery/lightbox, specs, features, legal, reviews, CTA
    home/               # HeroSection, ThreatRealitySection, EcosystemSection
    layout/             # Navbar, MobileNavDrawer, CartDrawer, LoginModal, Footer, Layout
    products/           # ProductCard
    ui/                 # Badge, Button, Card, Container, SanctumMark, SectionHeading
    why-sanctum/        # WhySanctumHero, ThreatDeepDive, ArchitecturePillars, EcosystemMapping
  context/              # StoreProvider & useStore (routing, currency, cart, toast)
  data/                 # Verified copy, module pricing, Guardient & Why Sanctum data
  pages/                # HomePage, ProductsPage, GuardientPage, WhySanctumPage
  utils/                # cn class utility
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

## Scripts

- `npm run dev` — Start Vite development server with HMR.
- `npm run lint` — Run Oxlint checks across the codebase.
- `npm run build` — Build the production bundle into `dist/`.
- `npm run preview` — Preview the production build locally.

## Notes

- This is a frontend UI/UX redesign prototype; authentication (`LoginModal`) and cart checkout (`CartDrawer`) operate client-side and link to `https://webstore.deepcytes.io/` for live account and subscription workflows.
- When deploying to static hosting, configure fallback rewrites to `index.html` so direct navigation to `/products`, `/guardient`, or `/why-sanctum` resolves cleanly.
