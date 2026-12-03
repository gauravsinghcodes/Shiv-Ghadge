# Shiv (Ghadge) Diagnosis Lab — Website Redesign

Redesigned, responsive website for **Shiv (Ghadge) Diagnosis Lab** (*Shiv(Ghadge) Clinical Computerised Laboratory*), located in Rahuri Factory, Ahilyanagar, Maharashtra.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React (`lucide-react`) + uniform custom medical/WhatsApp SVGs (zero emojis)
- **Motion:** Framer Motion (`framer-motion`)

## Brand Colour Palette

- **Primary Navy Blue:** `#172B3A`
- **Primary Vibrant Orange:** `#F4512A`
- **Primary White:** `#FFFFFF`
- **Supporting Surfaces:** `#F7F9FC`, `#EFF4F8`, `#FFF3EE`
- **Body Text & Borders:** `#526071`, `#E6EAF0`
- **Design Rule:** Strictly zero green used across the interface.

## Project Structure

- `public/logo.jpeg` — Official Shiv (Ghadge) Diagnosis Lab logo
- `public/images/` — Clinical photography & Mr. Nitin Ghadge's portrait (`owner-nitin-ghadge.jpeg`)
- `public/privacy-policy.html`, `public/refund-policy.html` — Legal & policy pages
- `public/sitemap.xml`, `public/robots.txt` — Search engine indexing files
- `src/data/` — Separated data layer (`labInfo.ts`, `tests.ts`, `packages.ts`, `reviews.ts`, `faqs.ts`)
- `src/components/` — Modular UI components (`Navbar`, `HeroSection`, `TestCategoryGrid`, `OurTestsSection`, `TestCard`, `TestDetailModal`, `GenderHealthSection`, `HealthPackagesSection`, `AboutSection`, `WhyChooseUs`, `GoogleReviews`, `FAQSection`, `ContactSection`, `Footer`, `BookTestModal`, `FloatingActions`, `MedicalIcon`, `WhatsAppIcon`)

## Setup & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Deployment Instructions

Deploy the generated `dist/` folder to any static/SPA host (Vercel, Netlify, Cloudflare Pages, or Nginx).

- If your host provides a `/api/contact` POST endpoint (matching the previous deployment), the **Get in Touch** form will submit directly to `/api/contact`.
- If hosted purely statically without `/api/contact`, the form automatically offers a one-click pre-filled **WhatsApp Enquiry** fallback to `+91 92261 39378`.

## Content & Owner Review Checklist Before Publishing

1. **Test & Package Pricing (`src/data/tests.ts`, `src/data/packages.ts`)**:
   - Currently set to `approvedPriceInr: null` (displays `"Price on enquiry"` / `"Confirm with lab"`). Update with owner-approved INR prices once confirmed.
2. **Google Reviews (`src/data/reviews.ts`)**:
   - `VERIFIED_GOOGLE_REVIEWS` is currently `[]` so no unverified or fabricated reviews are shown. Add verbatim, owner-approved reviews from the official Google Business Profile (`Shiv(Ghadge) Clinical Computerised Laboratory`, Rahuri Factory) before publishing.
3. **Contact Endpoint (`/api/contact`)**:
   - Verify whether `/api/contact` is wired on the target hosting server or keep the built-in WhatsApp enquiry integration.
4. **Address Pincode Confirmation**:
   - Confirm exact postal code (`413705` vs `413706`) with the owner if you wish to include it in the postal address display and JSON-LD.
