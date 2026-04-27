# Auth And Roles

## Authentication Flow

The backend uses JWT access tokens and database-backed refresh tokens.

Login/signup returns:

- `user`
- `accessToken`
- `refreshToken`

Frontend stores the session in Redux persisted storage.

API requests that require login send:

```http
Authorization: Bearer <accessToken>
```

When the access token expires, the frontend calls:

```http
POST /api/v1/auth/refresh
```

The old refresh token is revoked and a new refresh token is stored.

## Roles

### `CLIENT`

Regular user/traveler.

Can:

- View public experiences, guides, agencies, and home content.
- Manage their own profile.
- Create bookings.
- View/update their own bookings.
- Add/remove wishlist items.

Cannot:

- Access admin dashboard endpoints.
- Create or update experiences, guides, or agencies.

### `ADMIN`

Admin user.

Can:

- Everything a regular logged-in user can do.
- Access `/api/v1/admin/*` endpoints.
- Create/update experiences.
- Create/update guides.
- Create/update agencies.
- View all bookings.
- Update any booking.

Frontend:

- Header shows the admin dashboard button only when `user.role === 'ADMIN'`.
- `AdminDashboard` screen blocks non-admin users.

Backend:

- Uses `requireAuth` to require login.
- Uses `requireRole(UserRole.ADMIN)` for admin-only endpoints.

### `GUIDE`

Guide user account.

Can:

- Login like a normal user.
- Be linked to a guide profile through `guides.user_id`.

Current behavior:

- No guide-specific dashboard exists yet.
- Guide profile content is still managed by admin.

## Seeded Test Accounts

These accounts are created by `backend/prisma/seed.ts`.

| Role | Email | Password |
|---|---|---|
| Admin | `admin@explorer.ma` | `Password123!` |
| Client | `rachid@example.com` | `Password123!` |
| Guide | `guide@explorer.ma` | `Password123!` |

## Important Security Notes

- Passwords are not stored in plaintext in the database.
- Passwords are hashed with bcrypt.
- Refresh tokens are stored as sessions in `refresh_tokens`.
- Logout revokes refresh tokens.
- `logout-all` revokes every active session for the current user.
- Admin routes are protected both by authentication and role check.
