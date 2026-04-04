# 🗺️ Explorer App — Frontend Planning

> **App**: Morocco travel explorer built with Expo Router + NativeWind + Redux  
> **Date**: 2026-03-26  
> **Goal**: Identify every missing page and feature, then build them step by step.

---

## ✅ What Already Exists

| Page / Component | File | Status | Notes |
|---|---|---|---|
| Home | `(tabs)/index.tsx` | ✅ Done | Slider, Services, GuidCard, Featured sections |
| Guides | `(tabs)/Guides.tsx` | ✅ Done | Filter by interest, language, city, gender. Static data |
| Agencies | `(tabs)/Agencies.tsx` | ✅ Done | SIM card agencies list. Static data |
| All Featured | `(tabs)/AllFeatured.tsx` | ✅ Done | 2-col grid. Static data. Links to FeaturedDetails |
| Featured Details | `(tabs)/FeaturedDetails.tsx` | ✅ Done | Detail view + Book Now button (no logic yet) |
| Login / Signup Modal | `modals/Login.tsx` | ✅ Done | Slides up from bottom. Redux auth. Signup calls API |
| Navbar | `(tabs)/Navbar.tsx` | ✅ Done | 5-tab floating bar |
| Header | `components/Header.tsx` | ✅ Done | Top header |
| Loading Screen | `components/LoadingScreen.tsx` | ✅ Done | Shown while fonts load |
| Redux Store | `store/slices/authSlice.tsx` | ✅ Done | login, logout, clearError |

---

## ❌ Missing Pages (Navbar links to them — they crash the app)

### 1. 👤 User / Profile Page
**Route**: `/User`  
**Priority**: 🔴 High — Navbar already links to it

#### Features to build:
- [x] Show user info (name, email) from Redux state
- [x] Avatar with initials derived from user name
- [x] "Edit Profile" button (placeholder alert)
- [x] Logout button → dispatches `logout` action with confirmation alert
- [x] If not logged in → show "Log in / Sign up" CTA that opens the Login modal
- [x] My Bookings shortcut link
- [x] Saved Experiences shortcut link
- [x] Stats row (Bookings / Saved / Reviews counts)
- [x] Support section (Help Center, About)

---

### 2. ✈️ Orders / My Bookings Page
**Route**: `/Orders`  
**Priority**: 🔴 High — Navbar already links to it

#### Features to build:
- [x] List of bookings made by the user
- [x] Each booking card shows: destination, date, status (Confirmed / Pending / Cancelled)
- [x] Empty state: illustration + "No bookings yet" message + CTA to browse
- [x] Booking status badge with color coding
- [x] Pull-to-refresh

---

### 3. ❤️ Love / Wishlist Page
**Route**: `/Love`  
**File**: `(tabs)/Love.tsx` exists but is **empty** (only `export default`)  
**Priority**: 🔴 High — Navbar already links to it

#### Features to build:
- [x] List of saved/liked featured experiences
- [x] Redux slice: `wishlistSlice` with `add`, `remove`, `toggle` actions
- [x] Heart icon on Featured cards toggles save state
- [x] Empty state with message and CTA
- [x] Swipe to remove or trash icon

---

## ⚠️ Incomplete / Broken Features

### 4. 🔍 Search & Filter on Home
**File**: `(tabs)/index.tsx` (search bar UI only)  
**Priority**: 🟡 Medium

- [x] The search bar ("Where to next?") is currently decorative — make it open a search/filter screen or modal
- [x] Filter icon next to search should open filter panel
- [x] Connect filters to actual data

---

### 5. 📖 Guide Detail Page
**Priority**: 🟡 Medium  
The `Guides.tsx` page lists guide cards but pressing them does nothing.

- [x] Create `GuideDetails.tsx` page
- [x] Show: avatar, bio, languages, specialties, rating, reviews
- [x] "Book This Guide" CTA button
- [x] Contact / message button

---

### 6. 📅 Booking Flow
**Priority**: 🟡 Medium  
`FeaturedDetails.tsx` has a "Book Now" button that only logs to console.

- [x] Create booking modal or screen
- [x] Date picker (check-in / check-out)
- [x] Guest count selector
- [x] Price summary
- [x] Confirm booking → hits API → saves to Orders page

---

### 7. 🏢 Agency Detail Page
**Priority**: 🟡 Medium  
`Agencies.tsx` has "View Agencies" buttons that do nothing.

- [x] Create `AgencyDetail.tsx` page
- [x] Show: logo, plans, store locations (map or list)
- [x] Link to website or phone number

---

## 🔧 Missing Infrastructure / Features

### 8. 🗃️ Redux — Missing Slices
**Priority**: 🟡 Medium

- [x] `wishlistSlice` — manage saved/liked items
- [x] `bookingsSlice` — manage user bookings (local or from API)
- [x] Persist Redux state with `redux-persist` so sessions survive app restarts

---

### 9. 🔐 Auth Guard / Protected Routes
**Priority**: 🟡 Medium

- [x] If user visits `/Orders` or `/User` without being logged in → auto-open login modal
- [x] Redirect logic based on `token` in Redux state

---

### 10. 🏠 Home — Connect to Real Data
**Priority**: 🟢 Low (nice to have)

- [x] Slider: fetch from API instead of hardcoded images
- [x] Services section: dynamic from backend
- [x] GuidCard section: fetch top-rated guides from API
- [x] Featured section: fetch featured experiences from API

---

### 11. 🌐 Onboarding / Splash Flow
**Priority**: 🟢 Low

- [x] First-time user onboarding screens (3 slides about the app)
- [x] AsyncStorage flag to skip onboarding on subsequent opens

---

### 12. 🔔 Notifications Page
**Priority**: 🟢 Low

- [x] Notification bell in Header → opens `/Notifications`
- [x] List of booking confirmations, guide replies, deals

---

## 📋 Step-by-Step Build Order

```
Step 1 ✅ → Love / Wishlist page + wishlistSlice       (DONE)
Step 2 ✅ → User / Profile page                        (DONE)
Step 3 ✅ → Orders / Bookings page                     (DONE)
Step 4 ✅ → Auth Guard (protect Orders + User)         (DONE)
Step 5 ✅ → Guide Detail Page
Step 6 ✅ → Booking Flow modal/screen
Step 7 ✅ → Agency Detail Page
Step 8 ✅ → Home Search & Filter functionality
Step 9 ✅ → Persist Redux (redux-persist)
Step 10 ✅ → Connect Home to real API data
Step 11 ✅ → Onboarding screens
Step 12 ✅ → Notifications
```

---

> 💡 **Rule**: Each step should be a single PR / single session. Mark steps as done in this file as you go.
