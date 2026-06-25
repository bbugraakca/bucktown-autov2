# Bucktown Auto Repair & Body Shop

Premium redesign of [bucktownautorepair.com](https://bucktownautorepair.com) — a modern, dark-themed auto repair & body shop website built with Next.js 14.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** — custom design tokens (dark theme, accent red-orange)
- **Framer Motion** — scroll reveals, animated counters, hero animations
- **lucide-react** — icons

## Project Structure

```
app/              → Pages (/, /about, /services, /body-shop, /contact)
components/       → Reusable UI sections (Header, Hero, Services, etc.)
lib/constants.ts  → Business data, services, testimonials
lib/images.ts     → Image paths & alt text (single source of truth)
public/images/    → All section & service photos (replace with your own)
```

## Images (`public/images/`)

Every image is automotive-only and used in **one section only**. Replace any file with your own photo — keep the filename or update `lib/images.ts`.

| File | Used for |
|------|----------|
| `hero-sportscar.jpg` | Homepage hero background — dark sports car |
| `about-garage.jpg` | About page hero — vehicle on lift in garage |
| `about-technician.jpg` | About page story — mechanic at work |
| `bodyshop-paintbooth.jpg` | Homepage body shop spotlight |
| `bodyshop-collision.jpg` | Body shop page hero — collision repair |
| `bodyshop-spray.jpg` | Body shop page process section — refinishing |
| `services-hero-engine.jpg` | Services page hero — engine bay |
| `cta-banner.jpg` | Bottom CTA banner background — workshop |
| `service-maintenance.jpg` | Maintenance service card |
| `service-brakes.jpg` | Brake repair service card — rotors/pads |
| `service-shocks.jpg` | Shocks & struts service card |
| `service-diagnosis.jpg` | System diagnosis service card |
| `service-ac.jpg` | A/C services card |
| `service-tires.jpg` | Tires & wheel balancing card |
| `service-tuning.jpg` | Performance tuning card — engine/ECU |
| `service-painting.jpg` | Body repair & painting card |

Image registry and alt text: `lib/images.ts`

## Other Customization

### Google Maps Embed

The map iframe is in `components/MapSection.tsx`. To update:

1. Go to [Google Maps](https://maps.google.com), search for your address
2. Click **Share → Embed a map**
3. Copy the iframe `src` URL and replace the existing `src` in `MapSection.tsx`

### Contact / Callback Form

The callback form in `components/CallbackForm.tsx` currently shows a success message on submit with a `// TODO: connect form` comment. To connect:

- **Formspree:** Set `action="https://formspree.io/f/YOUR_ID"` on the `<form>` and use `method="POST"`
- **Resend / custom API:** Create an API route at `app/api/contact/route.ts` and POST form data there

## SEO

- Per-page `metadata` in each `app/*/page.tsx`
- LocalBusiness JSON-LD schema in `components/JsonLd.tsx`
- Open Graph tags in root `app/layout.tsx`

## Build & Deploy

```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or any Node.js host.

---

© 2026 Bucktown Auto Repair & Body Shop
