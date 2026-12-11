# Explorer showcase

A standalone, frontend-only product showcase for the Explorer mobile app. It includes an editorial landing page, product tour, interactive sample journey, accessible screen gallery, and a download area. It does not connect to the mobile app, Express, PostgreSQL, Expo, Supabase, or any API.

## Run locally (Linux)

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
cd showcase
npm ci
npm run dev
```

Open the local URL printed by Vite. For a production build:

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` directory to any static host. No environment variables are required.

## Browser smoke tests

Install Chromium once, then run the six responsive and interaction checks:

```bash
npx playwright install chromium
npm run test:e2e
```

The seven tests cover the complete sample journey, duplicate prevention, real-capture loading, gallery focus restoration, reduced motion, API independence, and horizontal overflow at 360, 768, and 1440 pixels. Review captures are available in `review/desktop-1440.png`, `review/tablet-768.png`, and `review/mobile-360.png`.

## Interactive preview

The preview uses two local fixtures from `src/data/stays.ts`: Desert Glamping and Forest Dome. Explore, save, open details, add a sample booking, and inspect its Pending status in Orders. Sample data is held in memory only. Reset, Replay, or a page reload clears it. No reservation or payment is made.

## Add real app screenshots

The gallery uses five real app captures and two labeled HTML illustrations (Wishlist and Orders). Add or replace portrait screenshots under `public/screens/`, then update only `src/data/screens.ts`:

1. Set the entry's `assetPath` to `/screens/home.webp`, `/screens/search.webp`, etc.
2. Update `alt` and `caption` to describe the actual capture.
3. Change `sourceType` from `illustration` to `capture`.

Current capture files:

- `home.png` — Home and hero
- `home2.png` — Featured stays
- `filter.png` — Search and filters
- `guide-order.png` — Guide discovery
- `experience.png` — Experience details and product tour

Optional remaining captures: `wishlist.webp` and `orders.webp`.

Use one portrait aspect ratio and fictional account data. Null asset paths intentionally render illustrations, so missing captures never create broken images.

## Configure the download button

Edit `src/data/site.ts` and set `DOWNLOAD_URL` to a verified public APK or store URL. While it is `null`, the download button is visibly disabled and the site explains that the public link is coming soon. Do not use an unverified or placeholder URL.

## Assets and design

Used photography and artwork are self-hosted under `public/images/` and copied from the app's existing assets. Confirm permission before public distribution. There are no runtime font, image, analytics, or API service dependencies.

The site uses semantic React/HTML, TypeScript, plain CSS, native dialog controls, keyboard-focus restoration, reduced-motion support, and responsive layouts for mobile, tablet, and desktop.
