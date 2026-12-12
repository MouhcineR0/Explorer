# DestIno showcase

DestIno is the app developed through the Explorer program. Its name combines “Dest” from “destination” with “Ino,” meaning “mine” in Amazigh.

A standalone, frontend-only product showcase for the DestIno mobile app. It includes an editorial landing page, product tour, accessible screen gallery, and a download area. It does not connect to the mobile app, Express, PostgreSQL, Expo, Supabase, or any API.

## Run locally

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

Install Chromium once, then run the browser checks:

```bash
npx playwright install chromium
npm run test:e2e
```

The tests cover scroll-driven phone transitions, manual tour navigation, mobile navigation, landscape changes, gallery scrolling, keyboard shortcuts, real-capture loading, gallery focus restoration, reduced motion, API independence, and horizontal overflow at 320, 360, 768, 1024, and 1440 pixels. Review captures are available in `review/desktop-1440.png`, `review/tablet-768.png`, and `review/mobile-360.png`.

## Desert night

The sun or moon button in the header switches between daylight and desert night. The site follows the system color scheme until a visitor chooses a theme. It saves that choice locally when browser storage is available. The moonlit Sahara is an AI-generated variation of the original scene. App screenshots keep their original colors.

## App tour

Scroll through the tour to move between stays, local guides, and sample orders. The step buttons jump directly to each screen. The tour uses manual navigation when reduced motion is enabled or the viewport is shorter than 650 pixels. It uses native scrolling and CSS sticky positioning.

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

Edit `src/data/site.ts` and set `DOWNLOAD_URL` to a verified public APK or store URL. While it is `null`, the site shows the Android availability message and offers an app tour and GitHub link. Do not use an unverified or placeholder URL.

## Assets and design

Photography and artwork are self-hosted under `public/images/`. The Sahara and Forest Dome scenes (`sahara.jpg` and `dome.jpg`) are AI-generated illustrations. The remaining artwork comes from the app. DM Sans and Instrument Serif are bundled locally via Fontsource. Set an absolute production URL for the Open Graph image in `index.html` when the public site origin is known. Confirm permission before public distribution. There are no runtime font, image, analytics, or API service dependencies.

The site uses semantic React/HTML, TypeScript, plain CSS, native dialog controls, keyboard-focus restoration, reduced-motion support, and responsive layouts for mobile, tablet, and desktop.
