# Explorer | Web showcase implementation brief

Build a standalone, frontend-only website that introduces **Explorer**, a mobile travel app for discovering experiences, guides, and agencies in Morocco. A visitor should understand the product in 15 seconds and be able to try a complete sample journey in under a minute. Deliver a running website, its source, and Linux setup instructions.

## The concept: A Field Guide to Morocco

Imagine opening a travel journal to a spread about Chefchaouen. The left page holds a large street photograph and a short editorial headline. On the right, a mobile screen shows how someone would actually find a guide for that trip. Scrolling moves from the place to the product. The signature interaction is saving a stay and seeing that same stay appear later in the visitor's sample booking. Make the connection between those screens tangible.

The audience includes prospective travelers and the project owner showing the app to partners. Write in plain English. Visitors should be able to explore without credentials, installation, or any running service. All booking actions in the showcase are simulations. Show this short notice next to the interactive controls: **“Interactive preview. No reservation will be made.”**

## Page composition

Build one scrollable page. Give the three main sections stable anchors (`#tour`, `#preview`, `#screens`). Use ordinary anchor links so navigation also works with the keyboard and browser history.

| Section | What the visitor sees | What they can do |
| --- | --- | --- |
| Header and opening spread | Explorer wordmark, compact section navigation, oversized headline, one location photograph, and a portrait app screen partially overlapping the photo edge. Suggested headline: **“Find your way through Morocco.”** Supporting line: “Discover places to stay, meet local guides, and keep your bookings together in Explorer.” | **Try the app preview** goes to the interactive section. A quieter **See the screens** link goes to the gallery. |
| Product tour | An editorial index with three entries: **Discover a stay**, **Find a local guide**, **Keep track of a trip**. On desktop the index sits beside one large changing screen and caption. On mobile the selected screen follows the controls in normal document flow. | Selecting an entry replaces the image and caption. Start on Discover. Show the active entry by text weight and an underline. Keep keyboard focus on the selected control. |
| Interactive preview | A small, legible browser-based rendition of the mobile journey. Give the controls enough space to use comfortably on a real phone. Keep the simulation notice visible. | Browse two stays, save one, open its details, create a sample booking, and inspect its status. See the behavior contract below. |
| Screen gallery | A contact sheet of the mobile app: Home, Search, Guide Details, Experience Details, Wishlist, and Orders. Use a short caption for each that explains the task pictured. | Open any screen at reading size. Provide Previous, Next, and Close controls and support Escape. Restore focus to the original thumbnail on close. |
| Closing panel | A concise product summary and a link back to the preview. Mention agencies, profile management, and language selection as supporting features. | **Replay the preview** resets the sample state and moves focus to its first heading. Show store or source links only when the owner supplies verified public URLs. |

## Interactive preview contract

Use two fixtures drawn from the app: **Desert Glamping** in Agafay and **Forest Dome** in Chefchaouen. Use the sample content in `app/data/featuredExperiences.ts`. Write a small web fixture file with stable IDs. Keep native components, app networking, and server code out of the web bundle.

1. **Explore.** Show both stays with a location, title, details button, and accessible save toggle. Each save toggle updates the same saved-items state used by the Saved view. Its accessible name should include the stay name; use `aria-pressed` for the current state.
2. **Saved.** Show the saved stays only. Removing the last one reveals “Your saved stays will appear here” and a **Browse stays** button. Visitors can also book from Explore without saving first.
3. **Details.** Preserve the selected stay's identity, title, and image. Show a short description, a fixed example itinerary of one night for two guests, and **Add sample booking**. Use “Sample itinerary” alongside any example dates. If displaying a price, label it as an example and derive the total from the fixture.
4. **Orders.** One activation creates one local order with the selected stay and status **Pending**. Move to Orders and announce the addition. Repeated taps for the same sample itinerary must leave one order. Show a meaningful empty state when Orders is opened first.
5. **Reset.** Keep the state in memory across section navigation. A page reload or explicit replay starts fresh. Use separate state for the tour and gallery so browsing photos cannot silently reset the trip.

Keep these boundaries clear in the interface: real screenshots document the mobile product; clickable controls belong to the preview. The website needs no login, Express server, database, Expo process, API key, analytics service, or environment file.

## Art direction and layout

- Use warm paper (`#F7F2E8`), deep ink (`#162F36`), cobalt (`#174D87`), and a terracotta accent (`#A6432C`). Reserve cobalt for primary actions and active controls. Use ink for body copy. Check actual text/background pairs for contrast.
- Give display headings a strong editorial serif, such as Georgia, with tight line spacing. Use a neutral sans for interface labels and body copy. Keep body text around 16-18 px and paragraphs under roughly 65 characters per line.
- On wide screens use an asymmetric spread, roughly seven columns of photography and five of product imagery. Limit content width to about 1280 px. Use fine rules, factual photo captions, and generous margins. Let one cropped zellij pattern mark a section transition. Avoid repeating the motif behind text.
- Below approximately 760 px, stack headline, primary action, and imagery in that order. At 360 px the visitor must see the primary action without scrolling through a full-height photograph. Let the demo fill the available width; reserve decorative phone frames for larger screens.
- Allow a short fade when changing the tour screen. Preserve scroll position and image aspect ratios. Respect reduced motion. Do not auto-advance the tour or use scroll snapping that traps the reader.

## Media and screenshot handoff

The repository contains `assets/images/chefchaoun.png`, `marrakech.png`, `sahara.jpg`, `zelij.png`, and the app icon. Inspect them before use, choose crops intentionally, and confirm permissions before public release. Preserve the source spelling of filenames when copying them on Linux. Caption each image according to its actual subject; a Sahara image should not be labeled as Agafay.

No dedicated screenshot set was found during preparation. Support owner-supplied captures at the paths below, relative to the new website's `public/` folder:

| Expected file under `screens/` | Capture from Explorer | Suggested caption |
| --- | --- | --- |
| `home.webp` | Home with featured content loaded | “Start with a place that catches your eye.” |
| `search.webp` | Search with a query and results | “Narrow the list before opening a stay.” |
| `guide-details.webp` | Guide profile showing city and languages | “Choose a guide who speaks your language.” |
| `experience-details.webp` | A stay with its description visible | “See the details before you book.” |
| `wishlist.webp` | Wishlist containing a saved experience | “Return to the stays you saved.” |
| `orders.webp` | Orders with a fictional pending booking | “Check the status of your booking.” |

Capture at one portrait aspect ratio using fictional account data. Keep the full screen visible in the gallery lightbox. Use a manifest with a nullable asset path, alt text, caption, and source type. Before captures arrive, render an intentional HTML screen illustration using the fixtures, label it **Illustrated preview**, and let the gallery enlarge it. A missing image must never produce a broken image icon or an empty lightbox. The owner should be able to replace illustrations by adding images and updating only the manifest.

## Implementation and delivery

Create an independent `showcase/` folder in the repository (or use the root of a new repository if delivered separately). Use React, TypeScript, Vite, and plain CSS. Preserve the mobile app's package manifest, lockfile, routes, and backend. Copy only the assets the showcase uses into its own directory. Self-host imagery so a demo works with external image services unavailable.

Suggested structure:

```text
showcase/
  public/images/             optimized destination photos and artwork
  public/screens/            owner-supplied mobile captures
  src/data/                  fixture stays and screen manifest
  src/components/            Hero, ProductTour, TripPreview, ScreenGallery
  src/styles/                tokens, layout, responsive and motion rules
  src/App.tsx
  README.md
  package.json
  package-lock.json
```

Start with semantic HTML and local fixtures. Implement the complete preview journey before adding animation. Use native buttons for actions, links for navigation, and a native modal dialog or equivalent accessible implementation for the gallery. Provide visible focus rings, meaningful alt text, and a named main landmark. Keep purely decorative artwork hidden from assistive technology. Load the hero eagerly and below-the-fold photos lazily; generate smaller image variants rather than serving multi-megabyte originals on mobile.

Deliver an independently installable site with a lockfile, static build output, and a short README covering screenshot replacement, example data, and static hosting. These commands must work in Linux from the showcase folder:

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Acceptance checklist

- A fresh clone can run the showcase with the mobile app and backend stopped. Production preview has no missing assets, runtime console errors, or requests to the Explorer API.
- At 360, 768, and 1440 px, the headline, navigation, demo actions, and gallery controls remain readable and reachable. No horizontal page overflow, clipped captions, or controls hidden behind sticky elements.
- Using only the keyboard, complete Explore > Save > Saved > Details > Add sample booking > Orders. Verify that the same stay appears throughout, the order is pending, a repeat tap creates no duplicate, and replay clears the saved stay and order.
- Switch each tour entry, open and close each gallery item, and confirm focus returns correctly. Check the reduced-motion experience and one missing-screenshot case.
- Product copy agrees with Explorer's actual features. Keep sample bookings clearly labeled. Omit fabricated reviews, user counts, partner endorsements, prices presented as live, and unverified download links.
- In the final handoff, report the build result, tested viewport sizes, the path to the screenshot manifest, and which panels still use illustrations. Include one desktop and one mobile capture of the finished website for the owner to review.
