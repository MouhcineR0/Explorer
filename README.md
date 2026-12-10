# Explorer

Explorer helps travelers plan trips in Morocco. The Expo mobile app connects to a TypeScript Express API that stores accounts, travel listings, wishlists, and bookings in PostgreSQL through Prisma.

## Features

- Explore featured stays and experiences, search and filter listings, and open detail pages.
- Browse guides and agencies, compare guide profiles, and explore nearby options.
- Create an account, sign in, manage your profile, and save experiences to your wishlist.
- Book guides and experiences and view your orders and booking status.
- Explore the app through onboarding, language selection, and a notifications screen.
- Use the admin dashboard to review statistics, users, and bookings. Admin API routes also manage guide, agency, and experience listings.

## Set up the backend

Install Node.js with npm and prepare an empty development PostgreSQL database. A Supabase-hosted PostgreSQL database also works. From the project root in PowerShell:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

In `backend/.env`, set `DATABASE_URL` to the database connection URI and set `JWT_SECRET` and `JWT_REFRESH_SECRET` to separate random secrets. For web development, include the Expo web origin in `CORS_ORIGIN`.

```powershell
npm run prisma:generate
npm run prisma:push
npm run prisma:seed
npm run dev
```

The push creates the tables in your development database. The optional seed adds sample listings and demo accounts. Open `http://localhost:4000/health` to check that the API is running.

## Run the app

Open a second terminal in the project root:

```powershell
npm ci
Copy-Item .env.example .env
```

Set `EXPO_PUBLIC_API_URL` in the root `.env` to the backend address reachable from your device. Use `http://localhost:4000` for a browser on the same computer, `http://10.0.2.2:4000` for the standard Android emulator, or your computer's LAN IP on port 4000 for a phone on the same Wi-Fi network.

Run `npm start` and scan the QR code with a compatible Expo Go client, or press `w` to open the web app. Keep the backend running in the first terminal.

## Development checks

Run `npm run lint` from the project root. In `backend`, run `npm test` for the backend suite and `npm run build` to compile the API.
