# Deperfumania

A luxury perfume e-commerce storefront built with Next.js 14. Deperfumania is a Ghana-based fragrance boutique located in East Legon, Accra, offering a curated selection of premium perfumes from world-renowned brands.

---

## About the Business

**Deperfumania** is a luxury fragrance retailer passionate about bringing the finest scents to customers who appreciate the art of perfumery. The store carries iconic brands including Chanel, Dior, Lancôme, Yves Saint Laurent, Giorgio Armani, and Carolina Herrera.

- **Location:** East Legon (opposite Tenko Plaza Hotel), Accra, Greater Accra, Ghana
- **Phone:** +233 20 431 9050
- **Email:** info@deperfumania.com
- **Instagram:** [@de_perfumania](https://www.instagram.com/de_perfumania/)
- **Hours:** Mon–Fri 9AM–8PM · Sat–Sun 10AM–4PM

---

## Features

- **Hero landing page** with animated gradient headline and a "Shop Now" CTA
- **Featured Collections** — 6 curated fragrance categories displayed in an interactive hover grid:
  - Luxury, Seasonal, Classic Elegance, Oriental Treasures, Floral Dreams, Woody Essence
- **Products page** — catalogue of individual perfumes with brand, price, and description
- **Collections pages** — browseable collection index and dynamic detail pages per collection
- **Instagram feed section** — showcases recent posts linking directly to the brand's Instagram profile
- **About page** — brand story, core values (Quality, Authenticity, Expertise), and team profiles
- **Contact page** — business info (address, phone, email, hours) alongside a contact form
- **Shopping cart** — slide-in cart UI with item management
- **Authentication modals** — sign-in and sign-up UI flows

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 14](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations and transitions |
| Instagram Graph API | Server-side Instagram feed integration |

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout (Header + Footer)
│   ├── globals.css               # Global styles
│   ├── about/page.tsx            # About page
│   ├── contact/page.tsx          # Contact page
│   ├── products/page.tsx         # Products listing
│   ├── collections/
│   │   ├── page.tsx              # Collections index
│   │   └── [id]/page.tsx         # Dynamic collection detail
│   └── api/
│       └── instagram/route.ts    # Instagram Graph API route
├── components/
│   ├── Header.tsx                # Site header with navigation
│   ├── Navigation.tsx            # Nav links
│   ├── Footer.tsx                # Site footer
│   ├── Cart.tsx                  # Shopping cart sidebar
│   ├── ProductCard.tsx           # Reusable product card
│   ├── Auth.tsx                  # Auth wrapper component
│   ├── SignInModal.tsx            # Sign-in / sign-up modal
│   └── InstagramEmbed.tsx        # Instagram embed component
└── data/
    └── products.ts               # Product data and types
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/onGod-dot/depefumina.git
cd depefumina

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Instagram Graph API (for the Instagram feed integration)
INSTAGRAM_ACCESS_TOKEN=your_access_token_here
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Product Catalogue

The current catalogue includes:

| Product | Brand | Price |
|---|---|---|
| Bleu de Chanel | Chanel | $129.99 |
| La Vie Est Belle | Lancôme | $89.99 |
| Black Opium | Yves Saint Laurent | $99.99 |
| Acqua di Gio | Giorgio Armani | $79.99 |
| Good Girl | Carolina Herrera | $109.99 |
| Sauvage | Dior | $119.99 |

---

## Roadmap

- [ ] Connect cart to product cards (add-to-cart functionality)
- [ ] Individual product detail pages (`/products/[id]`)
- [ ] Checkout flow and payment integration
- [ ] Wire Instagram API route to the homepage feed
- [ ] Backend for contact form submissions
- [ ] Authentication with a real auth provider

---

## License

Private — all rights reserved by Deperfumania.
