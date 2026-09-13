# AI Development Prompts Log

This document tracks all AI prompts, strategies, and workflows used during the incremental development of the Airbnb frontend clone.

---

## Master Prompt 01 — Project Scaffolding

```text
CURRENT TASK — SCAFFOLD ONLY

For this task:
1. Initialize the React/Vite JavaScript project if necessary.
2. Create the directory structure:
   src/
     components/
     pages/
     data/
     hooks/
     utils/
     App.jsx
     main.jsx
     index.css
   public/
     images/
   docs/
     reference-spec.md
   prompts/
     development-prompts.md
3. Create public/images/.
4. Create an initial docs/reference-spec.md for measured reference observations.
5. Create prompts/development-prompts.md.
6. Make the application run successfully with a minimal App.jsx.
7. Do NOT implement the Airbnb UI yet.
8. Do NOT invent placeholder designs or interactions.
9. Do NOT install unnecessary packages.
```

---

## Master Prompt 02 — Listing Page Implementation

```text
Now implement the desktop Listing Page based on the reverse-engineered reference
and the requirements documented in docs/reference-spec.md.

REFERENCE:
https://airbnb-clone-umber-two.vercel.app

GOAL:
Recreate the visible Listing Page as accurately as possible at a 1440 × 900
desktop viewport.

REFERENCE MEASUREMENTS ALREADY OBSERVED:
- Main content width: 1120px
- Gallery width: 1120px
- Gallery height: 494px
- Hero image: 560 × 494px
- Secondary gallery images: approximately 273 × 242px
- Gallery gap: 8px
- Gallery border radius: 12px

TYPOGRAPHY:
"Airbnb Cereal VF", Circular, -apple-system, "system-ui", Roboto, "Helvetica Neue", sans-serif

PAGE STRUCTURE:
Header, Property Header, Share/Save buttons, Hero Photo Gallery, Property Info, Booking Card/sidebar, Footer.
```

---

## Master Prompt 03 — Photo Tour, Lightbox & Interaction Polish

```text
MASTER PROMPT 03 — PHOTO TOUR, LIGHTBOX & INTERACTION POLISH

Continue from the existing Listing Page implementation. Now implement the remaining
required experiences from the reference:

1. Photo Tour layout, category tabs, and thumbnails (111.5 × 105px).
2. Lightbox / Photo Viewer overlay with dark background.
3. Keyboard navigation: Left Arrow (prev), Right Arrow (next), Escape (close).
4. Focus management and dialog accessibility (role="dialog", aria-modal="true").
5. Hover states, transitions, and interaction polish.
```

---

## Master Prompt 04 — Final QA, Production Polish & Submission

```text
MASTER PROMPT 04 — FINAL QA, PRODUCTION POLISH & SUBMISSION

The core application is now implemented. Perform the final engineering and
submission pass without changing the intended design or adding unnecessary
features.

1. Visual QA (1440 × 900 viewport validation)
2. Interaction QA (Listing → Photo Tour → Lightbox flow, Escape, state preservation)
3. Accessibility QA (Tab, Enter, Space, Arrow keys, focus management)
4. Code Quality & Cleanup (remove console.log, unused code)
5. Performance Verification (Smooth rendering, Vite production build)
6. Documentation (README.md, docs/reference-spec.md, prompts/development-prompts.md)
7. AI Agent / Skill Configuration review
8. Production Architecture Diagram (vacation rental platform architecture in architecture/)
9. Final Verification (npm run build verification)
10. Final Submission Report
```

---

## Master Prompt 05 — Extended Visual Refinements & Sticky Navigation

```text
1. HERO GALLERY + HOVER BEHAVIOR: Removed scale/zoom animations on hover; implemented pure subtle darkening overlay (`filter: brightness(0.85)`).
2. HERO SECTION SCALE: Precision 1120px max-width content container and desktop 1440×900 proportions.
3. STICKY NAVIGATION: Implemented fixed sub-navigation bar (`StickySubNav.jsx`) on scroll with active tab indicators (Photos, Amenities, Reviews, Location) and right CTA ($450/night + Reserve button).
4. BOOKING CARD: Sticky right sidebar position (`top: 104px`) staying in column.
5. "WHERE YOU'L SLEEP" + AMENITIES: Added 3-card bedroom/living room section and Location map section.
```

---

## Master Prompt 06 — Calendar, Reviews, Location Map & Meet Your Host

```text
1. CALENDAR / AVAILABILITY: Implemented 2-month side-by-side calendar (`CalendarSection.jsx`), check-in/checkout date range highlight, disabled dates, month navigation, and "Clear dates" button.
2. RATING / REVIEWS SUMMARY: Implemented Guest Favourite trophy banner card, 6-category ratings breakdown bars, multi-column review cards, and "Show all reviews" button.
3. LOCATION / MAP: Implemented "Where you'll be" section with map container, property pin badge, zoom controls (+ / -), exact location disclaimer, and neighbourhood highlights.
4. MEET YOUR HOST: Implemented "Meet your host" profile card, years hosting (7), review count (128), rating (4.98), co-host avatar (David), response rate/time, "Message Host" button, and payment safety box.
5. FOOTER + FINAL POLISH: Complete page flow (Hero → Amenities → Calendar → Rating & Reviews → Location → Meet Your Host → Footer), keyboard accessibility, zero console errors, clean Vite build.
```

---

## Master Prompt 07 — Final Visual Fidelity & Interactive Polish Pass

```text
1. BOOKING CARD POLISH: Maintained full price card in right column with Free cancellation badge ("Free cancellation for 48 hours"), check-in/checkout inputs, guests selector, Reserve CTA, and itemized price calculation breakdown ($450 x 5 nights = $2,250, cleaning fee $150, service fee $85, total before taxes $2,485).
2. PHOTO TOUR ROOM CATEGORY HEADINGS: Added category heading titles and descriptions for room sections (Living Room, Bedroom, Kitchen, Bathroom, Exterior). Guaranteed dark image hover overlay ONLY (`filter: brightness(0.85)`), strictly omitting any zoom/scale animations.
3. EXPANDABLE DESCRIPTION: Implemented interactive "Show more" / "Show less" toggle for listing description without breaking layout or sticky booking card.
4. PROPORTIONS & ACCESSIBILITY: Centered 1120px content layout, scrollspy sticky navigation, keyboard navigation, dialog accessibility, and 100% clean production build.
```

---

## Master Prompt 08 — Reference Measurement Alignment & Proportions Pass

```text
1. BOOKING CARD DIMENSIONS: Standardized booking card width to 322px (`width: 322px`). Integrated Free cancellation badge and compact itemized price breakdown. Sticky positioning (`top: 104px`) finishes naturally before Reviews.
2. PHOTO TOUR & ROOM DESCRIPTIONS: Configured room category titles and descriptions across photo tour filters. Strict dark overlay on image hover (`filter: brightness(0.85)`), zero zoom scaling.
3. EXPANDABLE LISTING DESCRIPTION: Seamless "Show more" / "Show less" toggle on listing description.
4. RATING & REVIEWS SUMMARY: Guest Favourite banner (~1100 × 143px), 6 category rating blocks (~102 × 130px each: Cleanliness 4.9, Accuracy 5.0, Check-in 5.0, Communication 4.9, Location 5.0, Value 4.8), review tag chips (~118px wide), and 2-column review cards (~520 × 189px each).
5. "WHERE YOU'LL SLEEP": Bedroom cards with ~316 × 210px image proportions.
6. RESPONSIVE COMPILATION & BUILD: Pure CSS Grid/Flex layout, 1120px max-width container, zero page scaling hack, zero console errors, clean 118ms Vite build.
```
