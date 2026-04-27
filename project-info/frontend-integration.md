# Frontend Integration

Frontend framework: Expo Router with React Native.

State management: Redux Toolkit with `redux-persist`.

Main frontend API file: `app/services/api.ts`.

Home API file: `app/services/homeApi.ts`.

Language helper: `app/i18n.ts`.

## Environment

The frontend reads backend URL from:

```env
EXPO_PUBLIC_API_URL=<backend-url>
```

Example local usage:

```env
EXPO_PUBLIC_API_URL=http://localhost:4000
```

## Auth Session Handling

Redux auth slice: `app/store/slices/authSlice.tsx`.

Store setup: `app/store/index.tsx`.

The frontend configures auth refresh handling through `configureAuthSessionHandlers` from `app/services/api.ts`.

Behavior:

- Requests include `Authorization: Bearer <token>` when token is provided.
- If a request gets `401`, the frontend tries refresh once.
- On refresh success, Redux auth session is updated.
- On refresh failure, Redux auth state is cleared.

## Language Toggle

Language state is stored in:

```ts
state.preferences.language
```

Defined languages:

- `English`
- `Français`
- `Español`
- `العربية`

`app/i18n.ts` maps those labels to backend language codes:

- `English` -> `en`
- `Français` -> `fr`
- `Español` -> `es`
- `العربية` -> `ar`

Static frontend text is translated locally through:

```ts
const { t, code, isRtl } = useTranslation(language);
```

Backend content is translated by sending `lang` query param:

```http
GET /api/v1/experiences?featured=true&limit=8&lang=ar
```

Arabic also sets RTL direction in the screens/components where it has been wired.

## Current Language-Covered Areas

Static frontend labels currently covered:

- Header language sheet.
- Home search labels.
- Featured Experiences section.
- All Featured page title and price label.
- Admin dashboard labels.
- Bookings title.

Backend translated content currently covered:

- Home slides.
- Home services.
- Experiences.
- Guides.
- Agencies.
- Booking experience title/location.
- Admin booking experience title/location.

## Frontend Screens And Their API Usage

### Home

File: `app/(tabs)/index.tsx`.

Uses:

- `fetchHomePayload(code)` from `app/services/homeApi.ts`.
- `/api/v1/home/slides?lang=<code>`.
- `/api/v1/home/services?lang=<code>`.
- `/api/v1/guides?limit=1&sort=rating_desc&lang=<code>`.
- `/api/v1/experiences?featured=true&limit=8&lang=<code>`.

Purpose:

- Hero slides.
- Service shortcuts.
- Top guide highlight.
- Featured experiences carousel.

### All Featured

File: `app/(tabs)/AllFeatured.tsx`.

Uses:

- `experiencesApi.list({ limit: 20, lang: code })`.
- `/api/v1/experiences?limit=20&lang=<code>`.

Purpose:

- Shows all experiences.

### Featured Details

File: `app/(tabs)/FeaturedDetails.tsx`.

Uses:

- Existing screen receives params from list cards.
- `experienceDetailsApi.getById(id, lang)` exists and can be used for direct refresh/detail loading.

Purpose:

- Shows one experience.
- Allows booking experience flow.

### Guides

File: `app/(tabs)/Guides.tsx`.

Uses:

- `guidesApi.list({ ..., lang: code })`.
- `/api/v1/guides?lang=<code>`.

Purpose:

- Browse and filter guide profiles.

### Guide Details

File: `app/(tabs)/GuideDetails.tsx`.

Uses:

- `guidesApi.getById(id, lang)` exists and should be preferred for direct translated detail loading.

Purpose:

- Shows guide profile.
- Allows guide booking flow.

### Agencies

File: `app/(tabs)/Agencies.tsx`.

Uses:

- `agenciesApi.list(code)`.
- `/api/v1/agencies?lang=<code>`.

Purpose:

- Shows agency list.

### Agency Detail

File: `app/(tabs)/AgencyDetail.tsx`.

Uses:

- `agenciesApi.getById(id, lang)` exists and should be preferred for direct translated detail loading.

Purpose:

- Shows one agency details and plans.

### Orders

File: `app/(tabs)/Orders.tsx`.

Uses:

- Redux thunk `fetchBookings()`.
- `bookingsApi.list(token, code)`.
- `/api/v1/bookings?lang=<code>`.

Purpose:

- Shows current user's bookings.

### Wishlist

Files:

- `app/(tabs)/Love.tsx`.
- `app/store/slices/wishlistSlice.ts`.

Uses:

- `wishlistApi.list(token)`.
- `wishlistApi.add(token, experienceId)`.
- `wishlistApi.remove(token, experienceId)`.

Purpose:

- Save/unsave experiences.

### User/Profile

File: `app/(tabs)/User.tsx`.

Uses:

- `authApi.updateProfile`.
- `authApi.changePassword`.
- `authSessionApi.logout`.
- `authSessionApi.logoutAll`.

Purpose:

- User profile and account settings.

### Admin Dashboard

File: `app/(tabs)/AdminDashboard.tsx`.

Uses:

- `adminApi.stats(token)`.
- `adminApi.bookings(token, 5, code)`.
- `adminApi.users(token, 5)`.

Purpose:

- Shows admin overview stats.
- Shows recent bookings.
- Shows recent users.
- Links to experiences/guides/agencies.

Guarding:

- Requires logged-in user.
- Requires `user.role === 'ADMIN'`.

## Next Frontend Improvements

- Complete static translations across every screen, including Search, Login modal, User profile, Guide filters, Agency detail, and booking forms.
- Use direct detail API calls in detail screens instead of relying only on route params.
- Add admin CRUD screens for experiences, guides, and agencies.
- Add RTL layout polish across all screens for Arabic.
