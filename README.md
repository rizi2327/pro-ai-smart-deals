# AI Smart Deals — Premium AI Tools Store (Frontend)

**Your Trusted AI Deals Partner.** Smart Tools. Premium Deals. Better Prices.

A complete, production-quality **frontend-only** e-commerce website for AI Smart Deals.
There is no backend, database, login or payment gateway: customers browse the catalogue
and every order is completed personally on WhatsApp (**0316 7323559**).

## Tech stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion (animations)
- Lucide React (icons)

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this folder to a GitHub repository (or import the folder in Vercel).
2. In [Vercel](https://vercel.com), choose **Add New → Project** and import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables are required.
4. Click **Deploy**. Vercel runs `npm run build` automatically.
5. Optional: add your custom domain under **Project → Settings → Domains**, then update
   the placeholder domain `https://aismartdeals.example.com` in `app/layout.tsx`,
   `app/sitemap.ts` and `app/robots.ts` to your real domain for correct SEO/OG URLs.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home (hero, featured products, categories, why us, how it works, promo, testimonials placeholders, FAQs) |
| `/products` | All products with live search, category filters and sorting (`?q=` and `?category=` supported) |
| `/products/[slug]` | Product detail page (features, plan, price, availability, FAQs, related products, sticky mobile order bar) |
| `/about` | About Us |
| `/contact` | Contact channels + form that prepares a WhatsApp message |
| `/faq` | Full FAQ accordion |
| `/privacy` | Privacy Policy |
| `/terms` | Terms & Conditions |

## Editing products (single source of truth)

All product information lives in **`data/products.ts`**. To add or change a product,
edit that one file — the homepage, product grid, search/filters, detail pages, related
products and sitemap all update automatically.

- Set `priceValue: 1500` and `priceLabel: "Rs. 1,500"` for a listed price, or
  `priceValue: null` and `priceLabel: "Contact for Price"` when pricing is confirmed in chat.
- Set `whatsappMessage` for a custom pre-filled WhatsApp order message; otherwise a
  standard product message is generated automatically.

Categories live in `data/categories.ts`, FAQs in `data/faqs.ts`.

## WhatsApp ordering

All WhatsApp links are built in **`lib/whatsapp.ts`** using the international number
`923167323559` and the format `https://wa.me/923167323559?text=<encoded message>`.
To change the number, edit that one file. A floating WhatsApp button appears on every page.

## Project structure

```
app/            Routes (App Router), layout, SEO metadata, sitemap, robots
components/     Navbar, Footer, Hero, ProductCard, ProductGrid, ProductExplorer,
                CategorySection, Sections, FAQ, ContactForm, WhatsAppButton, …
data/           products.ts, categories.ts, faqs.ts (edit content here)
lib/            whatsapp.ts (all order links), utils.ts
public/         logo.svg
```

## Notes

- Testimonials on the homepage are clearly marked **sample placeholders** — replace them
  with genuine, permissioned customer reviews as you collect them.
- Only Veo 3.1 Ultra shows a listed price (Rs. 1,500 / 1 month / 45,000 credits);
  other products show "Contact for Price" so no pricing is invented.
- Product names belong to their respective owners; the footer states AI Smart Deals is
  an independent store.
