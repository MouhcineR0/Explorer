# Explorer Backend

TypeScript/Express backend for the React Native Morocco travel explorer app. See the [endpoint reference](../project-info/backend-endpoints.md) for routes and the [database guide](../project-info/database-structure.md) for Prisma models and relationships.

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
