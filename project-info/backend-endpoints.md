# Backend Endpoints

API root: `/api/v1`.

Response style: most endpoints return `{ "data": ... }`.

Authenticated endpoints require header:

```http
Authorization: Bearer <accessToken>
```

Language-aware public/read endpoints accept:

```http
?lang=en|fr|es|ar
```

If `lang` is missing or invalid, backend falls back to English.

## Health

### `GET /health`

Purpose: Check if the backend is running.

Auth: Public.

Returns:

```json
{ "data": { "status": "ok" } }
```

## Auth

Base path: `/api/v1/auth`.

### `POST /api/v1/auth/signup`

Purpose: Register a new client account.

Auth: Public.

Rate limit: Yes.

Body:

```json
{
  "firstname": "Rachid",
  "lastname": "Explorer",
  "email": "rachid@example.com",
  "password": "Password123!"
}
```

Returns: user, access token, refresh token.

Notes:

- New users are always created with role `CLIENT`.
- Password is stored as bcrypt hash.

### `POST /api/v1/auth/login`

Purpose: Login with email and password.

Auth: Public.

Rate limit: Yes.

Body:

```json
{
  "email": "admin@explorer.ma",
  "password": "Password123!"
}
```

Returns: user, access token, refresh token.

### `POST /api/v1/auth/logout`

Purpose: Revoke one refresh token/session.

Auth: Public, but requires refresh token in body to revoke a session.

Body:

```json
{ "refreshToken": "..." }
```

Returns: `204 No Content`.

### `POST /api/v1/auth/refresh`

Purpose: Exchange refresh token for a new access token and refresh token.

Auth: Public.

Body:

```json
{ "refreshToken": "..." }
```

Returns: user, new access token, new refresh token.

Notes:

- Old refresh token is revoked during refresh.

### `GET /api/v1/auth/me`

Purpose: Get current logged-in user profile.

Auth: Any logged-in user.

Returns: current user profile.

### `PATCH /api/v1/auth/me`

Purpose: Update current user profile.

Auth: Any logged-in user.

Body:

```json
{
  "firstname": "Rachid",
  "lastname": "Explorer",
  "phone": "+212600000000",
  "avatarUrl": "https://example.com/avatar.png"
}
```

Returns: updated user profile.

### `POST /api/v1/auth/change-password`

Purpose: Change current user's password.

Auth: Any logged-in user.

Body:

```json
{
  "currentPassword": "Password123!",
  "newPassword": "NewPassword123!"
}
```

Returns: `204 No Content`.

### `POST /api/v1/auth/logout-all`

Purpose: Revoke all active sessions for current user.

Auth: Any logged-in user.

Returns: `204 No Content`.

## Admin

Base path: `/api/v1/admin`.

Auth: `ADMIN` only.

### `GET /api/v1/admin/stats`

Purpose: Dashboard overview numbers.

Returns:

```json
{
  "data": {
    "total_users": 10,
    "total_bookings": 4,
    "pending_bookings": 2,
    "confirmed_bookings": 1,
    "total_guides": 2,
    "total_agencies": 1,
    "total_experiences": 8,
    "gross_revenue": 530
  }
}
```

### `GET /api/v1/admin/users?limit=10`

Purpose: List recent users for admin dashboard.

Query params:

- `limit`: Optional max rows, capped at 100.

Returns: users without password hashes.

### `GET /api/v1/admin/bookings?limit=10&lang=ar`

Purpose: List recent bookings across all users for admin dashboard.

Query params:

- `limit`: Optional max rows, capped at 100.
- `lang`: Optional content language.

Returns: booking rows with customer and guide/experience summary.

## Experiences

Base path: `/api/v1/experiences`.

### `GET /api/v1/experiences`

Purpose: List experiences/stays.

Auth: Public.

Query params:

- `category`: Filter by category text.
- `location`: Filter by location text.
- `minPrice`: Minimum price.
- `maxPrice`: Maximum price.
- `search`: Search title, description, location, or category.
- `featured`: `true` or `false`.
- `limit`: Max rows.
- `lang`: `en`, `fr`, `es`, or `ar`.

Example:

```http
GET /api/v1/experiences?featured=true&limit=8&lang=ar
```

Purpose in app:

- Home featured section.
- All Featured page.
- Search/discovery.

### `GET /api/v1/experiences/:id?lang=fr`

Purpose: Get one experience detail.

Auth: Public.

Returns: translated title/category/description/location when available.

### `POST /api/v1/experiences`

Purpose: Create an experience.

Auth: `ADMIN` only.

Body:

```json
{
  "title": "Desert Glamping",
  "category": "POPULAR",
  "description": "Luxury tents and dinner under stars.",
  "translations": {
    "ar": {
      "title": "تخييم فاخر في الصحراء",
      "category": "شائع",
      "description": "خيام فاخرة وعشاء تحت النجوم.",
      "location": "صحراء أكفاي، المغرب"
    }
  },
  "pricePerNight": 120,
  "location": "Agafay Desert, Morocco",
  "imageUrl": "https://example.com/image.jpg",
  "isFeatured": true
}
```

### `PATCH /api/v1/experiences/:id`

Purpose: Update an experience.

Auth: `ADMIN` only.

Body: Partial version of create body.

## Guides

Base path: `/api/v1/guides`.

### `GET /api/v1/guides`

Purpose: List guides.

Auth: Public.

Query params:

- `city`: Filter by city.
- `language`: Filter by spoken language.
- `specialty`: Filter by specialty.
- `minRating`: Minimum rating.
- `search`: Search city, bio, specialties, languages, first name, or last name.
- `limit`: Max rows.
- `sort`: `rating_desc`, `reviews_desc`, or default newest first.
- `lang`: `en`, `fr`, `es`, or `ar`.

Purpose in app:

- Guides listing.
- Home guide highlight.

### `GET /api/v1/guides/:id?lang=ar`

Purpose: Get guide details.

Auth: Public.

Returns: translated `bio` and `city` when available.

### `POST /api/v1/guides`

Purpose: Create a guide profile.

Auth: `ADMIN` only.

Body:

```json
{
  "userId": "optional-user-uuid",
  "bio": "Licensed local guide...",
  "translations": {
    "ar": { "bio": "مرشد محلي...", "city": "مراكش" }
  },
  "languages": ["English", "French", "Arabic"],
  "specialties": ["History", "Food Tours"],
  "city": "Marrakech",
  "ratingAvg": 4.9,
  "reviewsCount": 132,
  "hourlyRate": 25,
  "isAvailable": true
}
```

### `PATCH /api/v1/guides/:id`

Purpose: Update a guide profile.

Auth: `ADMIN` only.

Body: Partial version of create body.

## Agencies

Base path: `/api/v1/agencies`.

### `GET /api/v1/agencies?lang=es`

Purpose: List travel/SIM/partner agencies.

Auth: Public.

Query params:

- `lang`: `en`, `fr`, `es`, or `ar`.

Purpose in app:

- Agencies page.

### `GET /api/v1/agencies/:id?lang=ar`

Purpose: Get one agency detail.

Auth: Public.

Returns: translated `name`, `description`, and `city` when available.

### `POST /api/v1/agencies`

Purpose: Create agency.

Auth: `ADMIN` only.

Body:

```json
{
  "name": "Atlas Travel House",
  "logoUrl": "https://example.com/logo.png",
  "description": "Curated Morocco trips.",
  "translations": {
    "ar": {
      "name": "بيت سفر الأطلس",
      "description": "رحلات مختارة في المغرب.",
      "city": "الدار البيضاء"
    }
  },
  "websiteUrl": "https://example.com",
  "phone": "+212600000001",
  "city": "Casablanca",
  "plans": {
    "starter": { "title": "Weekend Escape", "price": 199 }
  }
}
```

### `PATCH /api/v1/agencies/:id`

Purpose: Update agency.

Auth: `ADMIN` only.

Body: Partial version of create body.

## Bookings

Base path: `/api/v1/bookings`.

Auth: logged-in users only.

### `GET /api/v1/bookings?lang=fr`

Purpose: List bookings.

Auth: Any logged-in user.

Behavior:

- `CLIENT` and `GUIDE`: returns only the current user's bookings.
- `ADMIN`: returns all bookings.

Query params:

- `lang`: Optional language for experience title/location inside bookings.

### `POST /api/v1/bookings`

Purpose: Create a guide or experience booking.

Auth: Any logged-in user.

Experience booking body:

```json
{
  "type": "EXPERIENCE",
  "experienceId": "experience-uuid",
  "startDate": "2026-04-20",
  "endDate": "2026-04-22",
  "guests": 2
}
```

Guide booking body:

```json
{
  "type": "GUIDE",
  "guideId": "guide-uuid",
  "startDate": "2026-04-20",
  "endDate": "2026-04-20",
  "guests": 2
}
```

Notes:

- Backend calculates `totalPrice`.
- Backend rejects overlapping active bookings.

### `PATCH /api/v1/bookings/:id`

Purpose: Update booking dates, guests, or status.

Auth: Any logged-in user, with restrictions.

Rules:

- Users can update their own bookings.
- Admin can update any booking.

Body:

```json
{
  "status": "CONFIRMED",
  "startDate": "2026-04-21",
  "endDate": "2026-04-22",
  "guests": 3
}
```

## Wishlist

Base path: `/api/v1/wishlist`.

Auth: logged-in users only.

### `GET /api/v1/wishlist`

Purpose: List current user's saved experiences.

Auth: Any logged-in user.

### `POST /api/v1/wishlist`

Purpose: Save an experience to wishlist.

Auth: Any logged-in user.

Body:

```json
{ "experienceId": "experience-uuid" }
```

### `DELETE /api/v1/wishlist/:experienceId`

Purpose: Remove an experience from wishlist.

Auth: Any logged-in user.

## Home

Base path: `/api/v1/home`.

### `GET /api/v1/home/slides?lang=ar`

Purpose: Return homepage hero slides.

Auth: Public.

Returns: translated slide title/subtitle/badge when available.

### `GET /api/v1/home/services?lang=fr`

Purpose: Return homepage service shortcuts.

Auth: Public.

Returns: translated service labels when available.
