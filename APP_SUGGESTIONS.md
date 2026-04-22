# App Suggestions

1. Add real automated tests
   - Start with backend auth, booking pricing, refresh/logout, and wishlist flows.
   - Add a few frontend integration tests for login, booking, and logout persistence.
   - This gives you regression protection for the bugs we just fixed.

2. Add token refresh on the frontend
   - The app stores `refreshToken` but still doesn’t automatically renew expired access tokens.
   - Add a centralized fetch wrapper/interceptor that retries once after `/auth/refresh`.
   - This will reduce forced logins and broken authenticated flows.

3. Implement guide booking properly
   - `GuideDetails` still exposes a booking CTA without a real flow.
   - Add date selection, price preview, create-booking request, and success/error states.
   - This closes a visible product gap.

4. Use backend-driven details everywhere
   - Some list-to-detail navigation still passes a lot of display data through params.
   - Standardize on passing only `id` where possible.
   - This reduces stale UI and deep-link inconsistencies.

5. Improve loading, error, and empty states
   - Several screens fall back silently or show generic messaging.
   - Add clear retry buttons, offline-friendly messages, and skeleton/loading placeholders.
   - This will improve perceived quality.

6. Harden backend business rules
   - Add availability and conflict checks for bookings.
   - Prevent overlapping guide reservations or impossible experience bookings.
   - This is important before real users and bookings.

7. Clean up route typing and navigation
   - The app currently needs a few `as any` route casts.
   - Tightening Expo Router route usage will reduce navigation bugs and improve maintainability.

8. Polish account and profile features
   - The profile page still has "Coming soon" actions.
   - Good next step: editable profile, password change, and session/device logout.
   - That makes auth feel complete.

9. Add observability
   - Introduce basic backend request/error logging and frontend error reporting.
   - This makes production debugging much easier.

10. Security follow-up
   - Add stricter rate limiting by endpoint.
   - Consider refresh token rotation tests, input normalization, and audit logging for auth events.
   - This is a good next step before public deployment.

## Top 3 Recommendations

1. Automated tests
2. Frontend token refresh
3. Real guide-booking flow
