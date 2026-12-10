# Explorer

Explorer helps travelers plan trips in Morocco. The Expo mobile app connects to a TypeScript Express API that stores accounts, travel listings, wishlists, and bookings in PostgreSQL through Prisma.

## Features

- Explore featured stays and experiences, search and filter listings, and open detail pages.
- Browse guides and agencies, compare guide profiles, and explore nearby options.
- Create an account, sign in, manage your profile, and save experiences to your wishlist.
- Book guides and experiences and view your orders and booking status.
- Explore the app through onboarding, language selection, and a notifications screen.
- Use the admin dashboard to review statistics, users, and bookings. Admin API routes also manage guide, agency, and experience listings.

## Run locally

Use two PowerShell terminals, both starting in the repository root. Install Node.js with npm, prepare an empty development PostgreSQL database (local or Supabase), and use an Expo Go client compatible with **SDK 54**, the version pinned in this checkout.

### Terminal 1: backend

```powershell
cd backend
npm.cmd ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

Fill in these three **required** values in `backend/.env`:

| Variable | What to enter |
| --- | --- |
| `DATABASE_URL` | Your PostgreSQL connection URI. For Supabase, open the project's **Connect** dialog, copy the direct or session-pooler URI, and replace the password placeholder with your URL-encoded database password. Keep the host, username, port, and database name from that URI. Prisma connects directly; no Supabase API key is required. |
| `JWT_SECRET` | A private random string of at least 32 characters for signing access tokens. |
| `JWT_REFRESH_SECRET` | A different private random string of at least 32 characters for signing refresh tokens. |

Run this command **twice** to generate the two secrets. Paste one output into each JWT field and keep both values stable across restarts.

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

The remaining settings are optional. `PORT` defaults to `4000`. For Expo web, set `CORS_ORIGIN` to the browser origin, such as `http://localhost:8081`; separate multiple origins with commas. Replace any example LAN address with your own. `ACCESS_TOKEN_TTL` defaults to `15m`, `REFRESH_TOKEN_TTL_DAYS` defaults to `30`, and `STORAGE_BUCKET` can stay empty.

Initialize the development database and start the API:

```powershell
npm.cmd run prisma:generate
npm.cmd run prisma:push
# Optional: populate a development database with demo accounts and listings
npm.cmd run prisma:seed
npm.cmd run dev
```

Use `prisma:push` only against the intended development database. Keep this terminal open. Check for the database connection message in its output and open `http://localhost:4000/health` on the computer to verify that Express is reachable.

### Terminal 2: Expo app

From the **repository root**, install the mobile dependencies and create the separate frontend env file:

```powershell
npm.cmd ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
ipconfig
notepad .env
```

Set **`EXPO_PUBLIC_API_URL`** to the backend's base address, without `/api/v1`. Choose the address for the device running the app:

| Device | Example root `.env` setting |
| --- | --- |
| Physical phone on the same Wi-Fi | `EXPO_PUBLIC_API_URL=http://192.168.1.42:4000` (replace the IP with the computer's Wi-Fi IPv4 address from `ipconfig`) |
| Standard Android Studio emulator | `EXPO_PUBLIC_API_URL=http://10.0.2.2:4000` |
| Web browser on the backend computer | `EXPO_PUBLIC_API_URL=http://localhost:4000` |

If you changed the backend port, use that port here. Expo embeds public variables in the client bundle. Keep database credentials and signing secrets exclusively in the backend environment, and keep real `.env` files out of Git.

```powershell
npm.cmd start -- --lan
```

Open Expo Go and scan the terminal QR code, or press `w` for web. On later runs, start `npm.cmd run dev` from `backend` and `npm.cmd start -- --lan` from the root.

### Connection checks

- **Phone loads the app but login or listings fail:** open the configured API address followed by `/health` in the **phone browser**. If it works only on the computer, check the Wi-Fi address, network, and Windows Firewall private-network permission for Node.js.
- **App reports a missing or old API URL:** verify the variable is in the root `.env`, stop Expo with Ctrl+C, then run `npm.cmd start -- --clear --lan` and scan the new QR code.
- **Expo Go reports an SDK mismatch:** select SDK 54 and your device on the [Expo Go download page](https://expo.dev/go). On Android, install the matching client.

## Development checks

Run `npm.cmd run lint` from the project root. In `backend`, run `npm.cmd test` for the backend suite and `npm.cmd run build` to compile the API.
