# Setup And Commands

## Root Frontend Commands

Run from project root:

```bash
npm run start
```

Starts Expo.

```bash
npm run android
```

Runs Android build.

```bash
npm run ios
```

Runs iOS build.

```bash
npm run web
```

Runs Expo web.

```bash
npm run lint
```

Runs Expo lint checks.

## Backend Commands

Run from `backend`:

```bash
npm run dev
```

Starts backend dev server with watch mode.

```bash
npm run build
```

TypeScript build check.

```bash
npm run start
```

Runs compiled backend from `dist/server.js`.

```bash
npm run test
```

Runs backend tests with Vitest.

## Prisma Commands

Run from `backend`:

```bash
npm run prisma:generate
```

Generates Prisma client.

If this fails on Windows with `EPERM` for `query_engine-windows.dll.node`, stop any running backend/Node process and retry.

```bash
npm run prisma:migrate
```

Creates/applies a development migration.

```bash
npm run prisma:push
```

Pushes schema changes to database without creating a migration.

```bash
npm run prisma:seed
```

Seeds users, guides, experiences, agency, bookings, wishlist, and multilingual content.

## Recent Database Update Notes

The multilingual work added `translations` JSON columns to:

- `guides`
- `experiences`
- `agencies`

The schema was applied with:

```bash
npx prisma db push --skip-generate
```

Seed was rerun successfully after changing experience seeding from parallel to sequential to avoid Supabase session connection limits.

## Environment Variables

Frontend:

```env
EXPO_PUBLIC_API_URL=<backend-url>
GOOGLE_MAP_API_KEY=<google-map-key>
```

Backend:

```env
DATABASE_URL=<postgres-url>
JWT_ACCESS_SECRET=<secret>
JWT_REFRESH_SECRET=<secret>
ACCESS_TOKEN_TTL_MINUTES=<number>
REFRESH_TOKEN_TTL_DAYS=<number>
PORT=<number>
```

Check `backend/src/config/env.ts` for exact backend env validation.

## Test Accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@explorer.ma` | `Password123!` |
| Client | `rachid@example.com` | `Password123!` |
| Guide | `guide@explorer.ma` | `Password123!` |

## Recommended Verification After Changes

Backend:

```bash
cd backend
npm run build
```

Frontend:

```bash
npm run lint
```

Database/schema:

```bash
cd backend
npm run prisma:generate
npm run prisma:seed
```

Manual test:

- Login as `admin@explorer.ma`.
- Open admin dashboard.
- Switch language to Arabic.
- Confirm static labels change.
- Confirm experiences/guides/agencies display translated backend content.
- Login as `rachid@example.com`.
- Confirm admin dashboard is blocked.
