# Explorer App - Backend Plan

App: Morocco travel explorer
Frontend: Expo Router + NativeWind + Redux
Backend goal: provide auth, guides, bookings, experiences, agencies, and search/filter APIs with secure auth and analytics.

---

## 1) Architecture

- API style: REST (JSON)
- Auth: JWT access token (short TTL) + optional refresh token (long TTL)
- DB: PostgreSQL
- ORM: Prisma
- Runtime: Node.js (Express)
- Storage: S3-compatible (images, guide avatars)
- Caching: Redis (optional for search and sessions)

---

## 2) Core Domains (Entities)

### Users
- id (uuid)
- firstname, lastname
- email (unique)
- password_hash
- role ("client", "admin", "guide")
- phone (optional)
- avatar_url (optional)
- created_at, updated_at

### Guides
- id (uuid)
- user_id (FK -> users.id) or standalone profile
- bio
- languages (array or join table)
- specialties (array or join table)
- city
- rating_avg
- reviews_count
- hourly_rate (optional)
- is_available
- created_at, updated_at

### Experiences (Featured)
- id (uuid)
- title
- category
- description
- price_per_night
- location
- image_url
- is_featured (bool)
- created_at, updated_at

### Bookings
- id (uuid)
- user_id (FK)
- type ("guide" | "experience")
- guide_id (FK, nullable)
- experience_id (FK, nullable)
- start_date, end_date
- guests
- total_price
- status ("pending" | "confirmed" | "cancelled")
- created_at, updated_at

### Agencies
- id (uuid)
- name
- logo_url
- description
- website_url
- phone
- city
- plans (json or join table)
- created_at, updated_at

### Wishlist
- id (uuid)
- user_id (FK)
- experience_id (FK)
- created_at

### Reviews (optional for later)
- id (uuid)
- user_id
- guide_id or experience_id
- rating (1-5)
- comment
- created_at

---

## 3) API Endpoints (v1)

### Auth
- POST /api/v1/auth/signup
- POST /api/v1/auth/login
- POST /api/v1/auth/logout
- POST /api/v1/auth/refresh
- GET  /api/v1/auth/me

### Guides
- GET  /api/v1/guides
  - query params: city, language, specialty, minRating, search
- GET  /api/v1/guides/:id
- POST /api/v1/guides (admin)
- PATCH /api/v1/guides/:id (admin)

### Experiences
- GET  /api/v1/experiences
  - query params: category, location, minPrice, maxPrice, search, featured
- GET  /api/v1/experiences/:id
- POST /api/v1/experiences (admin)
- PATCH /api/v1/experiences/:id (admin)

### Bookings
- GET  /api/v1/bookings (auth)
- POST /api/v1/bookings (auth)
- PATCH /api/v1/bookings/:id (auth or admin)

### Agencies
- GET  /api/v1/agencies
- GET  /api/v1/agencies/:id
- POST /api/v1/agencies (admin)
- PATCH /api/v1/agencies/:id (admin)

### Wishlist
- GET  /api/v1/wishlist (auth)
- POST /api/v1/wishlist (auth)
- DELETE /api/v1/wishlist/:experienceId (auth)

---

## 4) Search + Filters

- Experiences search: title/description/location/category
- Guides search: name/bio/city/languages/specialties
- Use DB full-text search or a search service later (Meilisearch/Typesense)

---

## 5) Auth & Security

- Password hashing: bcrypt
- JWT access token in Authorization header
- Rate limiting for auth endpoints
- Input validation
- CORS configured for Expo dev and production (local ip: 10.32.77.243)
- Role-based access for admin operations

---

## 6) Data Flow to Frontend

- Experiences feed -> Home + Search
- Guides feed -> Guides + GuideDetails
- Bookings -> Orders
- Wishlist -> Love

---

## 7) MVP Scope

- Auth (signup/login/logout/me)
- Experiences list + detail
- Guides list + detail
- Bookings create + list
- Wishlist add/remove/list

---

## 8) Enhancements

- Reviews + ratings
- Payments integration
- Notifications
- Admin dashboard
- Analytics

---

## 9) Environment Variables

- DATABASE_URL
- JWT_SECRET
- JWT_REFRESH_SECRET
- PORT
- CORS_ORIGIN
- STORAGE_BUCKET (optional)

---

## 10) Database Indexes

- users.email (unique)
- experiences.category
- experiences.location
- guides.city
- guides.languages (if array)
- bookings.user_id
- wishlist.user_id

---

## 11) Example Responses

### GET /api/v1/experiences
{
  "data": [
    {
      "id": "uuid",
      "title": "Desert Glamping",
      "category": "POPULAR",
      "price_per_night": 120,
      "location": "Agafay Desert, Morocco",
      "image_url": "...",
      "is_featured": true
    }
  ]
}

### POST /api/v1/bookings
{
  "data": {
    "id": "uuid",
    "status": "confirmed",
    "total_price": 240
  }
}

---

## 12) Suggested Folder Structure (Node)

backend/
  src/
    controllers/
    routes/
    services/
    middlewares/
    models/
    utils/
    config/
    app.ts
  prisma/
    schema.prisma
  tests/
  .env

---

## 13) Next Actions (when backend starts)

1) Pick stack (Node)
2) Initialize DB + ORM
3) Implement auth endpoints
4) Implement experiences + guides list/detail
5) Implement bookings + wishlist
6) Add search filters
7) Connect frontend to API
