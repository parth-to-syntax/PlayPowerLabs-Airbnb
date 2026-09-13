# Airbnb Reference Specification & Observations

Reference Target: https://airbnb-clone-umber-two.vercel.app

## Overview & Scope
This document records measured reference observations, design specifications, component breakdowns, accessibility standards, and behavioral observations captured for the Airbnb Listing Page frontend implementation.

---

## Measured Layout & Design Specifications

### Layout & Containers
- **Target Desktop Viewport**: 1440px × 900px
- **Main Content Max-Width**: `1120px` (centered via `margin: 0 auto`)
- **Container Side Padding**: `24px`

### Photo Gallery Specs
- **Overall Width**: `1120px`
- **Overall Height**: `494px`
- **Hero Image (Left)**: `560px × 494px`
- **Secondary Images (Right Grid)**: 2 columns × 2 rows, `272px × 243px` each (approx 273 × 242px)
- **Grid Gap**: `8px`
- **Outer Border Radius**: `12px`
- **Floating Button**: "Show all photos", bottom `24px`, right `24px`

### Photo Tour Specs
- **Full Viewport Overlay**: `position: fixed; inset: 0; background: #ffffff; z-index: 1000;`
- **Category Filter Tabs**: All, Living Room, Bedroom, Kitchen, Bathroom, Exterior
- **Photo Card Thumbnails**: Grid of photo cards with hover scale (`1.03`), caption text, and category badges
- **Header Navigation**: Back button (`←`), Share, and Save actions

### Lightbox Specs
- **Dark Overlay**: `position: fixed; inset: 0; background: #000000; z-index: 1100;`
- **Thumbnail Strip Size**: `111.5px × 105px` thumbnails with active border outline
- **Navigation Controls**: Left Arrow (`<`), Right Arrow (`>`), Close button (`✕`)
- **Keyboard Shortcuts**:
  - `Left Arrow` → Previous photo
  - `Right Arrow` → Next photo
  - `Escape` → Close Lightbox (restores previous state: Photo Tour or Listing Page)

### Typography & Fonts
- **Font Stack**: `"Airbnb Cereal VF", Circular, -apple-system, "system-ui", Roboto, "Helvetica Neue", sans-serif`
- **Property Heading**: `26px`, font-weight `600`, line-height `1.23`
- **Section Headings**: `22px`, font-weight `600`
- **Pricing Text**: `22px`, font-weight `600`
- **Body & Informational Text**: `16px`, `14px`

### Color Palette & Tokens
- **Primary Accent**: `#FF385C` (Airbnb Pink/Red)
- **Primary Hover**: `#E00B41`
- **Text Primary**: `#222222`
- **Text Secondary / Muted**: `#717171`
- **Border Light**: `#DDDDDD`
- **Border Subtle**: `#EBEBEB`
- **Background Gray**: `#F7F7F7`

---

## Component Architecture

```
ListingPage
├── Header (Logo, Search control with hover shadow, Host & User menu)
├── PropertyHeader (Title, Share button, Save button, Rating, Review count, Superhost, Location)
├── PhotoGallery (Hero 560x494 + 4 secondary 272x243 images + "Show all photos" trigger)
├── listing-content-grid (2-column layout, gap 80px)
│   ├── PropertyDetails (Host summary, Highlights, Description, Amenities, Ratings breakdown, Reviews, Host details)
│   └── BookingCard (Sticky sidebar 370px, $450/night, Date/Guest pickers, Reserve button, Price breakdown)
├── Footer (Support, Hosting, Airbnb links, Legal & Preferences bar)
├── PhotoTour (Full-screen overlay, category tabs, categorized photo grid)
└── Lightbox (Full dark viewer overlay, prev/next arrows, keyboard shortcuts, 111.5x105px thumbnail bar)
```
