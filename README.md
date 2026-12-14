<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="showcase/public/images/destino-wordmark-dark.svg">
    <img src="assets/brand/destino-wordmark.svg" width="370" alt="DestIno">
  </picture>
</h1>

**Morocco in your pocket.** DestIno helps travelers find stays, meet local guides, and manage bookings across Morocco. The [mobile app](#mobile-app) is where travelers plan and book. The [showcase website](#showcase-website) lets visitors see how the app works without installing it or creating an account.

Developed through the **Explorer** program, DestIno takes its name from **Dest** for “destination” and **Ino** for “mine” in Amazigh. Together they mean “my destination.”

[Run the website](#run-the-showcase) · [Run the app and API](#run-the-mobile-app-and-api) · [Development checks](#development-checks)

## Mobile app

A traveler can filter stays by location and price, open a listing to see what’s included, and save it to a wishlist. For a guided visit, they can compare local guides by city, language, and interests. After booking, they can follow the status of their trip in Orders.

The app also includes account and profile management, notifications, and a directory of local SIM card agencies. Travelers can choose English, French, Spanish, or Arabic. Administrators have a separate dashboard for statistics, users, and bookings.

### Mobile app screenshots

Select any of these five captures from the running app to view it at full size.

| Home | Featured stays | Search filters | Local guides | Stay details |
| :---: | :---: | :---: | :---: | :---: |
| [![Chefchaouen and trip essentials](showcase/public/screens/home.png)](showcase/public/screens/home.png) | [![Atlas Retreat in featured experiences](showcase/public/screens/home2.png)](showcase/public/screens/home2.png) | [![Filter stays by category, location and price](showcase/public/screens/filter.png)](showcase/public/screens/filter.png) | [![Find guides by interests, language and city](showcase/public/screens/guide-order.png)](showcase/public/screens/guide-order.png) | [![Forest Dome amenities and nightly rate](showcase/public/screens/experience.png)](showcase/public/screens/experience.png) |

## Showcase website

The website introduces DestIno through three interactive phones. Select **Explore**, **Experiences**, or **Stays** to bring the matching app screen forward and change the landscape behind it.

The first row shows daylight and the second shows desert night. Select a screenshot to view it at full size.

| Explore | Experiences | Stays |
| :---: | :---: | :---: |
| [![Daylight — Explore over the Sahara dunes](showcase/review/showcase-light.jpg)](showcase/review/showcase-light.jpg) | [![Daylight — Featured experiences in Chefchaouen](showcase/review/showcase-experiences-light.jpg)](showcase/review/showcase-experiences-light.jpg) | [![Daylight — Forest Dome stay details](showcase/review/showcase-stays-light.jpg)](showcase/review/showcase-stays-light.jpg) |
| [![Desert night — Explore over the Sahara dunes](showcase/review/showcase-dark.jpg)](showcase/review/showcase-dark.jpg) | [![Desert night — Featured experiences in Chefchaouen](showcase/review/showcase-experiences-dark.jpg)](showcase/review/showcase-experiences-dark.jpg) | [![Desert night — Forest Dome stay details](showcase/review/showcase-stays-dark.jpg)](showcase/review/showcase-stays-dark.jpg) |

**Full-page screenshots** · [Desktop](showcase/review/desktop-1440.png) · [Desktop at night](showcase/review/night-1440.png) · [Tablet](showcase/review/tablet-768.png) · [Mobile](showcase/review/mobile-360.png) · [Mobile at night](showcase/review/night-360.png)

- **App tour.** Scroll through a stay, guide search, and booking status. Step buttons work throughout the tour and take over on short screens or when reduced motion is enabled.
- **Screen gallery.** Open a screen at full size, move with the arrow keys, and press Escape to return. The gallery distinguishes five real app captures from two illustrated previews of Wishlist and Orders.
- **Desert night.** The website follows the device theme until you choose daylight or night mode. It remembers your choice locally and preserves the original app screenshot colors.

The website is a standalone preview. It makes no reservations, processes no payments, and requires no account or backend connection. The Android download button appears once a verified public link is configured.

## Repository guide

| Component | Where to look | How it works |
| --- | --- | --- |
| Mobile app | [Routes](app/) · [Shared code](src/) · [Expo configuration](app.json) | React Native, Expo SDK 54, Expo Router, and TypeScript. The app calls the API for accounts, listings, wishlists, and bookings. |
| Backend | [API](backend/src/) · [Database schema](backend/prisma/schema.prisma) | Express and TypeScript serve the mobile app. Prisma reads and writes PostgreSQL data. Admin routes also manage guide, agency, and experience listings. |
| Showcase | [Website](showcase/) · [Components](showcase/src/components/) · [Screenshots](showcase/public/screens/) | React, TypeScript, and Vite build a static site with local images and fonts. |

## Run the showcase

For a quick look at DestIno, run only the website. Start in the repository root with Node.js 20.19+ or 22.12+ and npm. No environment variables are required.

```bash
cd showcase
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production build, run the following from `showcase/`.

```bash
npm run build
npm run preview
```

Deploy the generated `showcase/dist/` directory to a static host.

## Run the mobile app and API

Use two Linux terminals running Bash, both starting in the repository root. Install Node.js with npm, prepare an empty development PostgreSQL database (local or Supabase), and use an Expo Go client compatible with **SDK 54**, the version pinned in this checkout.

### Start the API in the first terminal

```bash
cd backend
npm ci
[ -e .env ] || cp .env.example .env
nano .env
```

Set all three required values in `backend/.env`.

| Variable | What to enter |
| --- | --- |
| `DATABASE_URL` | Your PostgreSQL connection URI. For Supabase, open the project's **Connect** dialog, copy the direct or session-pooler URI, and replace the password placeholder with your URL-encoded database password. Keep the host, username, port, and database name from that URI. Prisma uses this URI directly. No Supabase API key is required. |
| `JWT_SECRET` | A private random string of at least 32 characters for signing access tokens. |
| `JWT_REFRESH_SECRET` | A different private random string of at least 32 characters for signing refresh tokens. |

Run this command **twice** to generate the two secrets. Paste one output into each JWT field and keep both values stable across restarts.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

The remaining settings are optional. `PORT` defaults to `4000`. For Expo web, set `CORS_ORIGIN` to the browser origin, such as `http://localhost:8081`. Use commas between multiple origins. Replace any example LAN address with your own. `ACCESS_TOKEN_TTL` defaults to `15m`, `REFRESH_TOKEN_TTL_DAYS` defaults to `30`, and `STORAGE_BUCKET` can stay empty.

Use the following commands only with your development database. Seeding is optional.

```bash
npm run prisma:generate
npm run prisma:push
# Optional: populate a development database with demo accounts and listings
npm run prisma:seed
npm run dev
```

Keep this terminal open. Check for the database connection message in its output and open `http://localhost:4000/health` on the computer to verify that Express is reachable.

### Start Expo in the second terminal

From the **repository root**, install the mobile dependencies and create the separate frontend env file.

```bash
npm ci
[ -e .env ] || cp .env.example .env
ip -br -4 addr
nano .env
```

Set **`EXPO_PUBLIC_API_URL`** to the backend's base address, without `/api/v1`. Choose the address for the device running the app.

| Device | Example root `.env` setting |
| --- | --- |
| Physical phone on the same Wi-Fi | `EXPO_PUBLIC_API_URL=http://192.168.1.42:4000` (replace the IP with the computer's Wi-Fi IPv4 address from `ip -br -4 addr`) |
| Standard Android Studio emulator | `EXPO_PUBLIC_API_URL=http://10.0.2.2:4000` |
| Web browser on the backend computer | `EXPO_PUBLIC_API_URL=http://localhost:4000` |

If you changed the backend port, use that port here. Expo embeds public variables in the client bundle. Keep database credentials and signing secrets exclusively in the backend environment, and keep real `.env` files out of Git.

```bash
npm start -- --lan
```

Open Expo Go and scan the terminal QR code, or press `w` for web. On later runs, start `npm run dev` from `backend` and `npm start -- --lan` from the root.

### Connection checks

- **Phone loads the app but login or listings fail.** Open the configured API address followed by `/health` in the **phone browser**. If it works only on the computer, check the Wi-Fi address, network, and whether the Linux host firewall allows connections from your LAN to the backend port.
- **App reports a missing or old API URL.** Verify the variable is in the root `.env`, stop Expo with Ctrl+C, then run `npm start -- --clear --lan` and scan the new QR code.
- **Expo Go reports an SDK mismatch.** Select SDK 54 and your device on the [Expo Go download page](https://expo.dev/go). On Android, install the matching client.

## Development checks

Run each command in its listed directory after installing dependencies.

| Component | Directory | Commands |
| --- | --- | --- |
| Mobile app | Repository root | `npm run lint` |
| API | `backend/` | `npm test` and `npm run build` |
| Showcase | `showcase/` | `npm run build` and `npm run test:e2e` |

Before the first website test run, install Chromium with `npx playwright install chromium` from `showcase/`. The Playwright suite covers phone selection, scroll transitions, mobile navigation, theme persistence, gallery keyboard controls, focus restoration, reduced motion, and layouts from 320 to 1440 pixels wide.

## Maintain the showcase

### Update app screenshots

Use portrait captures with fictional account data. Store them in [the screenshots folder](showcase/public/screens/) and edit [the screen manifest](showcase/src/data/screens.ts). Set `assetPath` to a public path such as `/screens/wishlist.webp`, update `alt` and `caption`, and set `sourceType` to `capture`. Wishlist and Orders use illustrated previews while their paths are `null`.

The five current captures are `home.png`, `home2.png`, `filter.png`, `guide-order.png`, and `experience.png`. If you rename a file used by [the app tour](showcase/src/components/ProductTour.tsx), update its path there too. Keep the [website previews](showcase/review/) above in sync with changes to the layout.

### Publish the Android link

Set `DOWNLOAD_URL` in [site.ts](showcase/src/data/site.ts) to a verified public APK or store URL. Leave it `null` until the release is available. Set an absolute production URL for the Open Graph image in [index.html](showcase/index.html) when the public site address is known.

### Website assets

The site serves [local artwork](showcase/public/images/) and bundles DM Sans and Instrument Serif through Fontsource. The day and night oasis panoramas, Sahara scenes, and forest dome artwork are AI-generated. Confirm permission to distribute the remaining photography and app assets before publication.
