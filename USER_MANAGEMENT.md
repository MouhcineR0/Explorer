# User Management

This document explains how user authentication currently works in the Explorer project across the mobile app and backend.

## Overview

The project uses a custom authentication flow built on top of:

- React Native + Redux Toolkit on the frontend
- Express + Prisma on the backend
- PostgreSQL on Supabase
- JWT access tokens and refresh tokens

Supabase is currently used as the database host. The app is not using Supabase Auth at the moment.

## Main Auth Endpoints

The backend exposes these routes under `/api/v1/auth`:

- `POST /api/v1/auth/signup`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/refresh`
- `GET /api/v1/auth/me`

These routes are registered in `backend/src/routes/auth.routes.ts`.

## Signup Process

When a user signs up in the app:

1. The user opens the login modal from `app/modals/Login.tsx`.
2. The user switches to the signup form and enters:
   `firstname`, `lastname`, `email`, `password`, `confirmPassword`
3. The app dispatches the Redux thunk `signup(...)` from `app/store/slices/authSlice.tsx`.
4. That thunk calls:
   `POST /api/v1/auth/signup`
5. The request is sent from `app/services/api.ts` with this body:

```json
{
  "firstname": "Rachid",
  "lastname": "Example",
  "email": "rachid@example.com",
  "password": "Password123!"
}
```

On the backend:

1. The request is validated in `backend/src/validators/auth.validator.ts`.
2. The backend checks whether a user with the same email already exists.
3. The password is hashed with `bcryptjs`.
4. A new row is inserted into the `users` table.
5. A new row is inserted into the `refresh_tokens` table to represent the session.
6. The backend returns:
   - the user profile
   - an access token
   - a refresh token

The signup logic lives in `backend/src/controllers/auth.controller.ts`.

## Login Process

When a user logs in:

1. The user enters `email` and `password` in `app/modals/Login.tsx`.
2. The app dispatches the Redux thunk `login(...)`.
3. That thunk calls:
   `POST /api/v1/auth/login`
4. The request is sent from `app/services/api.ts` with this body:

```json
{
  "email": "rachid@example.com",
  "password": "Password123!"
}
```

On the backend:

1. The request is validated.
2. The backend loads the user by email from `users`.
3. The backend compares the password with the stored `password_hash`.
4. If the credentials are correct, it creates a new session row in `refresh_tokens`.
5. The backend returns:
   - the user profile
   - an access token
   - a refresh token

## Response Returned By Login And Signup

Both `signup` and `login` return the same shape:

```json
{
  "data": {
    "user": {
      "id": "uuid",
      "firstname": "Rachid",
      "lastname": "Example",
      "email": "rachid@example.com",
      "role": "CLIENT",
      "phone": null,
      "avatarUrl": null,
      "createdAt": "2026-04-16T10:00:00.000Z"
    },
    "accessToken": "jwt-access-token",
    "refreshToken": "jwt-refresh-token"
  }
}
```

## Where Tokens Are Stored

After login or signup succeeds:

1. The frontend stores `user`, `token`, and `refreshToken` in the Redux `auth` slice.
2. The Redux store is persisted with `redux-persist`.
3. Persistence uses `AsyncStorage`.

So in practice:

- `accessToken` is stored in Redux state
- `refreshToken` is also stored in Redux state
- both are persisted to device storage through `AsyncStorage`

This setup is defined in `app/store/index.tsx`.

## How The Access Token Is Used

For protected API calls, the frontend sends:

```http
Authorization: Bearer <accessToken>
```

This happens in `app/services/api.ts`.

Examples of protected calls:

- `GET /api/v1/auth/me`
- `GET /api/v1/bookings`
- `POST /api/v1/bookings`
- `GET /api/v1/wishlist`
- `POST /api/v1/wishlist`
- `DELETE /api/v1/wishlist/:experienceId`

On the backend, `backend/src/middlewares/auth.ts`:

1. reads the `Authorization` header
2. verifies the JWT access token
3. extracts `userId` and `role`
4. attaches them to `req.auth`

If the token is missing or invalid, the backend returns `401`.

## What Happens On App Start

When the app starts:

1. Redux Persist rehydrates the stored auth state from `AsyncStorage`.
2. If `state.auth.token` exists, the user is treated as logged in.
3. The app automatically fetches the wishlist for that user.

This behavior is implemented in `app/_layout.tsx`.

## Refresh Token Flow

The backend supports refresh tokens through:

- `POST /api/v1/auth/refresh`

How it works on the backend:

1. The frontend sends `refreshToken`.
2. The backend verifies the refresh JWT.
3. It checks the related row in `refresh_tokens`.
4. If the session is still valid, the old session is revoked.
5. A new session is created.
6. A new access token and refresh token are returned.

Important current note:

The backend refresh flow exists, but the frontend does not currently call `/api/v1/auth/refresh`.

That means:

- tokens are issued correctly
- refresh tokens are stored correctly
- automatic token refresh is not implemented in the app yet

## Logout Flow

The backend supports:

- `POST /api/v1/auth/logout`

This route can revoke the stored refresh-token session.

Important current note:

The frontend currently logs out locally by dispatching `logout()` from the Redux auth slice in `app/(tabs)/User.tsx`.

So today, logout does this on the app side:

1. clears the auth state in Redux
2. clears the persisted auth state from storage through Redux Persist
3. removes the local `token`
4. removes the local `refreshToken`

But today it does not:

- call `POST /api/v1/auth/logout`
- revoke the refresh-token row on the backend

## Current Auth-Related Tables

The backend expects these auth-related tables:

- `users`
- `refresh_tokens`

Relevant fields:

- `users.email` is unique
- `users.password_hash` stores the hashed password
- `refresh_tokens.user_id` links a session to a user
- `refresh_tokens.revoked_at` marks a session as revoked
- `refresh_tokens.expires_at` marks session expiry

These are defined in `backend/prisma/schema.prisma`.

## Current Limitations

The current implementation works, but there are a few important limitations:

- The frontend does not yet call the refresh endpoint automatically.
- The frontend does not yet call the backend logout endpoint.
- Tokens are persisted in `AsyncStorage`, not in a more secure native credential store.
- The app trusts persisted auth state and does not validate the token on every cold start by calling `/api/v1/auth/me`.

## Recommended Next Improvements

The next improvements I would recommend are:

1. Add automatic refresh-token handling when access tokens expire.
2. Call `POST /api/v1/auth/logout` before clearing local state.
3. Consider moving token storage from plain persisted Redux state to a more secure storage approach.
4. Optionally add an app-start auth bootstrap that calls `GET /api/v1/auth/me`.

## File References

Frontend:

- `app/modals/Login.tsx`
- `app/store/slices/authSlice.tsx`
- `app/store/index.tsx`
- `app/services/api.ts`
- `app/_layout.tsx`
- `app/(tabs)/User.tsx`

Backend:

- `backend/src/routes/index.ts`
- `backend/src/routes/auth.routes.ts`
- `backend/src/controllers/auth.controller.ts`
- `backend/src/services/token.service.ts`
- `backend/src/middlewares/auth.ts`
- `backend/src/validators/auth.validator.ts`
- `backend/prisma/schema.prisma`
