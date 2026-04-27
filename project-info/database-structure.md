# Database Structure

Database provider: PostgreSQL.

ORM: Prisma.

Schema file: `backend/prisma/schema.prisma`.

## Enums

### `UserRole`

- `CLIENT`: Regular traveler/customer account.
- `ADMIN`: Admin account with permission to manage content and view admin data.
- `GUIDE`: User account connected to a guide profile.

### `BookingType`

- `GUIDE`: Booking for a local guide.
- `EXPERIENCE`: Booking for an experience/stay.

### `BookingStatus`

- `PENDING`: Created but not confirmed yet.
- `CONFIRMED`: Approved/confirmed booking.
- `CANCELLED`: Cancelled booking.

## Tables

### `users`

Purpose: Stores all user accounts.

Important fields:

- `id`: UUID primary key.
- `firstname`: User first name.
- `lastname`: User last name.
- `email`: Unique login email.
- `password_hash`: Hashed password using bcrypt.
- `role`: `CLIENT`, `ADMIN`, or `GUIDE`.
- `phone`: Optional phone number.
- `avatar_url`: Optional avatar image URL.
- `created_at`: Account creation date.
- `updated_at`: Last update date.

Relationships:

- One user can have one `guideProfile`.
- One user can have many `bookings`.
- One user can have many `wishlistItems`.
- One user can have many `refreshTokens`.

### `guides`

Purpose: Stores local guide profiles.

Important fields:

- `id`: UUID primary key.
- `user_id`: Optional unique relation to `users.id`.
- `bio`: English fallback guide bio.
- `translations`: JSON multilingual values.
- `languages`: PostgreSQL string array of spoken languages.
- `specialties`: PostgreSQL string array of guide specialties.
- `city`: English fallback city.
- `rating_avg`: Average rating.
- `reviews_count`: Number of reviews.
- `hourly_rate`: Optional guide price.
- `is_available`: Whether guide can be booked.

Relationships:

- Optional guide owner user.
- One guide can have many guide bookings.

Translation JSON example:

```json
{
  "fr": { "bio": "Guide local...", "city": "Marrakech" },
  "es": { "bio": "Guia local...", "city": "Marrakech" },
  "ar": { "bio": "مرشد محلي...", "city": "مراكش" }
}
```

### `experiences`

Purpose: Stores stays/experiences shown on home, featured, details, bookings, and wishlist.

Important fields:

- `id`: UUID primary key.
- `title`: English fallback title.
- `category`: English fallback category.
- `description`: English fallback description.
- `translations`: JSON multilingual values.
- `price_per_night`: Price per night.
- `location`: English fallback location.
- `image_url`: Image URL.
- `is_featured`: Whether the item is highlighted on home.
- `created_at`: Creation date.
- `updated_at`: Last update date.

Relationships:

- One experience can have many bookings.
- One experience can appear in many wishlist rows.

Translation JSON example:

```json
{
  "fr": {
    "title": "Glamping dans le desert",
    "category": "POPULAIRE",
    "description": "Tentes de luxe...",
    "location": "Desert d Agafay, Maroc"
  },
  "es": {
    "title": "Glamping en el desierto",
    "category": "POPULAR",
    "description": "Tiendas de lujo...",
    "location": "Desierto de Agafay, Marruecos"
  },
  "ar": {
    "title": "تخييم فاخر في الصحراء",
    "category": "شائع",
    "description": "خيام فاخرة...",
    "location": "صحراء أكفاي، المغرب"
  }
}
```

### `bookings`

Purpose: Stores user bookings for guides or experiences.

Important fields:

- `id`: UUID primary key.
- `user_id`: Required relation to `users.id`.
- `type`: `GUIDE` or `EXPERIENCE`.
- `guide_id`: Optional relation to `guides.id` when type is `GUIDE`.
- `experience_id`: Optional relation to `experiences.id` when type is `EXPERIENCE`.
- `start_date`: Booking start date.
- `end_date`: Booking end date.
- `guests`: Guest count.
- `total_price`: Calculated server-side.
- `status`: `PENDING`, `CONFIRMED`, or `CANCELLED`.
- `created_at`: Creation date.
- `updated_at`: Last update date.

Rules:

- Clients can only see their own bookings.
- Admin can see all bookings.
- Booking conflicts are checked for overlapping active bookings.
- Total price is calculated by the backend, not trusted from the frontend.

### `agencies`

Purpose: Stores partner/travel/SIM agencies.

Important fields:

- `id`: UUID primary key.
- `name`: English fallback agency name.
- `logo_url`: Optional logo URL.
- `description`: English fallback description.
- `translations`: JSON multilingual values.
- `website_url`: Optional website.
- `phone`: Optional phone.
- `city`: English fallback city.
- `plans`: JSON agency plans/packages.
- `created_at`: Creation date.
- `updated_at`: Last update date.

Translation JSON example:

```json
{
  "fr": { "name": "Atlas Travel House", "description": "Voyages...", "city": "Casablanca" },
  "es": { "name": "Atlas Travel House", "description": "Viajes...", "city": "Casablanca" },
  "ar": { "name": "بيت سفر الأطلس", "description": "رحلات مختارة...", "city": "الدار البيضاء" }
}
```

### `wishlist`

Purpose: Stores experiences saved by users.

Important fields:

- `id`: UUID primary key.
- `user_id`: Relation to `users.id`.
- `experience_id`: Relation to `experiences.id`.
- `created_at`: Save date.

Constraints:

- Unique pair: `user_id + experience_id`.

### `refresh_tokens`

Purpose: Stores refresh sessions for JWT authentication.

Important fields:

- `id`: UUID primary key.
- `user_id`: Relation to `users.id`.
- `expires_at`: Expiration date.
- `revoked_at`: Set when token is logged out/replaced.
- `created_at`: Creation date.

## Multilingual Content

The backend supports `lang` query param values:

- `en`
- `fr`
- `es`
- `ar`

English fields are stored as normal columns and used as fallback.

Translated fields are stored in `translations` JSON columns for database content.

If a translation is missing, the backend returns the English fallback.
