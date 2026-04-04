# Explorer Backend

TypeScript/Express backend for the React Native Morocco travel explorer app. It follows the structure and API scope defined in [`BACKEND_PLAN.md`](../BACKEND_PLAN.md), with Prisma models for users, guides, experiences, bookings, agencies, wishlist items, and refresh-token sessions.

## Included

- JWT auth with signup, login, refresh, logout, and `me`
- Admin-protected create/update routes for guides, experiences, and agencies
- Auth-protected bookings and wishlist routes
- Search/filter support for guides and experiences
- Prisma PostgreSQL schema and starter seed data
- Extra `/api/v1/home/slides` and `/api/v1/home/services` endpoints to match the existing frontend service layer

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies with `npm install`
3. Run `npm run prisma:generate`
4. Run `npm run prisma:push`
5. Run `npm run prisma:seed`
6. Start with `npm run dev`

## Demo accounts

- Admin: `admin@explorer.ma` / `Password123!`
- Client: `rachid@example.com` / `Password123!`
- Guide: `guide@explorer.ma` / `Password123!`
