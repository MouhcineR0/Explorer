# Explorer App - Frontend Features (Client Version)

Date: March 30, 2026  
Platform: Mobile app (Expo / React Native)

## Product Summary
Explorer is a travel discovery app focused on Morocco. The frontend now includes a complete user experience across discovery, search, booking, profile, wishlist, onboarding, and notifications.

## Delivered Features

### 1. Home Experience
- Dynamic hero slider for top destinations.
- "Essentials" service shortcuts (SIM, cash, stays, ride).
- Guide highlight section.
- Featured experiences section with quick access to details.
- Search entry point and filter access from home.

### 2. Search and Filters
- Dedicated search screen for experiences.
- Filter modal with category, location, and price range.
- Real-time filtered listing results.
- Smooth animated filter panel UX.

### 3. Featured Experiences
- Featured experiences grid/list views.
- Experience detail page with:
  - Full description
  - Inclusions
  - Pricing overview
  - Booking call-to-action
- Booking modal with:
  - Check-in/check-out fields
  - Guest counter
  - Price summary
  - Validation (required dates, valid format, valid date range)

### 4. Booking Management (Orders)
- My Bookings page with status badges:
  - Confirmed
  - Pending
  - Cancelled
- Support for both guide and experience bookings.
- Pull-to-refresh behavior.
- Empty states and guided CTA for first-time users.
- User-created bookings are preserved in app state.

### 5. Guides Module
- Guides listing screen.
- Filters by interests, language, city, and gender.
- Guide cards with ratings and availability status.
- Guide detail screen with profile information and CTA actions.

### 6. Agencies Module
- Agencies listing for SIM/network providers.
- Agency detail screen with:
  - Plans
  - Store locations
  - Website action
  - Direct call action

### 7. Wishlist (Love)
- Save/unsave experiences using heart actions.
- Dedicated wishlist screen.
- Empty-state UX and browse-back CTA.

### 8. User Profile
- Profile dashboard with user info and quick links.
- Bookings/saved shortcuts.
- Logout flow.
- Logged-out UX with login/signup prompt.

### 9. Authentication UX
- Login/Signup modal flow integrated in frontend.
- Validation and feedback alerts.
- Auth guard behavior for protected screens (Orders, User).

### 10. Notifications
- Notifications bell in header.
- Notifications screen with categorized items:
  - Booking updates
  - Guide replies
  - Deals
- Styled list with status indicators.

### 11. Onboarding
- First-launch onboarding (3 slides).
- Skip/get-started actions.
- Persistent flag so onboarding is shown once.

### 12. Navigation and Layout
- Tab-based navigation structure.
- Global header and floating navbar.
- Route wiring for all major screens and detail pages.

### 13. UI/Animation Quality
- Animated splash/loading screen.
- Entrance animations across major sections.
- Press and transition animations for a polished experience.

### 14. State Management and Persistence
- Redux state architecture for auth, bookings, and wishlist.
- Persistent state across app restarts via redux-persist.

### 15. API-Ready Frontend Integration
- Home sections wired to API-compatible data layer.
- Fallback demo data is available when API is not configured.
- Environment-based endpoint support via `EXPO_PUBLIC_API_URL`.

## Business Outcome
The frontend is now feature-complete for a production-style MVP demo and client presentation, with all core travel user journeys implemented end-to-end:
- Discover -> Search -> View Details -> Book -> Track in Orders
- Save favorites -> Manage wishlist
- Browse guides/agencies -> View details -> take actions
- Onboard new users -> retain returning users

## Notes
- The current app is ready for backend integration and QA/UAT rounds.
- Notification and some listing data are currently frontend-driven demo content until backend endpoints are connected.
