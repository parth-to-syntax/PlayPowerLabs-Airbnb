# Airbnb Reference Take-Home Frontend

An original, high-fidelity React frontend recreation of the reference desktop listing experience ([airbnb-clone-umber-two.vercel.app](https://airbnb-clone-umber-two.vercel.app)).

Built as a desktop-only assessment focusing on visual parity, behavioral accuracy, accessibility standards (`WCAG 2.1 AA`), smooth transitions, and a structured AI-assisted pair programming workflow.

---

## Tech Stack

- **Framework**: React 19 + Vite 8
- **Language**: JavaScript (JSX)
- **Styling**: Vanilla CSS with custom properties & resets
- **State Management**: React Hooks (`useState`, `useEffect`, `useRef`)
- **Linting & Build**: Oxlint & Vite Build Tooling

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm (v9+ recommended)

### Installation
```bash
# Clone the repository and install dependencies
npm install
```

### Running Locally
```bash
# Start the Vite local development server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser (target desktop viewport: 1440 × 900).

### Production Build & Preview
```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

---

## Application Structure

```text
PowerPlay/
├── architecture/
│   ├── production-architecture.png       # High-level system architecture diagram
│   └── architecture-explanation.md      # Scalability strategy document
├── docs/
│   └── reference-spec.md                # Measured reference specifications
├── prompts/
│   └── development-prompts.md           # Sequential AI prompt execution log
├── public/
│   └── images/                          # Property architectural photos & host avatar
├── src/
│   ├── components/
│   │   ├── Header.jsx & Header.css
│   │   ├── PropertyHeader.jsx & PropertyHeader.css
│   │   ├── PhotoGallery.jsx & PhotoGallery.css
│   │   ├── PropertyDetails.jsx & PropertyDetails.css
│   │   ├── BookingCard.jsx & BookingCard.css
│   │   ├── PhotoTour.jsx & PhotoTour.css
│   │   ├── Lightbox.jsx & Lightbox.css
│   │   └── Footer.jsx & Footer.css
│   ├── data/
│   │   └── listingData.js               # Centralized listing & media schema
│   ├── pages/
│   │   ├── ListingPage.jsx & ListingPage.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── README.md
├── package.json
└── vite.config.js
```

---

## Main Interactions & Features

1. **Listing Page**:
   - **Header**: Airbnb logo, search bar pill with subtle hover shadow, host navigation, and menu button.
   - **Property Title**: 26px heading, rating badge (`★ 4.98`), review link (`128 reviews`), Superhost badge, location tag, and interactive **Share** & **Save** controls.
   - **Hero Photo Gallery**: 1120px × 494px grid layout (560x494px main hero image, 4x 272x243px secondary photos, 8px gaps, 12px outer rounded radii, and floating *"Show all photos"* trigger).
   - **Property Details**: Host bio summary, key highlights, expandable property description, 2-column amenities list, rating category progress bars, and guest reviews.
   - **Sticky Booking Card**: 370px wide sticky widget (`position: sticky; top: 104px;`) with per-night pricing, date pickers, guest selector, reserve CTA, and price calculation breakdown.

2. **Photo Tour Experience**:
   - Full-page dialog overlay (`role="dialog"`, `aria-modal="true"`) displaying the complete photo collection organized by room categories (*All*, *Living Room*, *Bedroom*, *Kitchen*, *Bathroom*, *Exterior*).

3. **Lightbox / Photo Viewer**:
   - Dark modal overlay (`rgba(0,0,0,0.95)`) featuring header index counter (`X / Y`), close button (`✕`), previous (`<`) and next (`>`) navigation arrows, and a bottom thumbnail strip (**111.5px × 105px**).
   - **Keyboard Navigation**: `Left Arrow` (previous photo), `Right Arrow` (next photo), `Escape` (close modal and restore previous state).

---

## Production Architecture

The following diagram illustrates how the application could scale
from the current frontend implementation to a production-grade
property marketplace.

![Production Architecture](docs/architecture/production-architecture.png)

---

## AI-Assisted Development Workflow

This application was developed iteratively using an AI-assisted pair programming workflow across four structured master prompts:
1. **Scaffolding & Architecture**: Scaffolded clean React/Vite structure without bloated dependencies.
2. **Listing Page Recreation**: Reverse-engineered reference visual measurements (1120px main width, 560x494 hero image, font sizing) into modular React components and vanilla CSS.
3. **Photo Tour & Lightbox**: Connected modal overlays, keyboard event listeners (`ArrowLeft`, `ArrowRight`, `Escape`), focus traps, and thumbnail strips.
4. **Final QA, Documentation & Architecture**: Performed visual and interaction validation, updated technical documentation, generated system architecture diagrams, and prepared submission artifacts.

All prompt sequences are recorded in [`prompts/development-prompts.md`](prompts/development-prompts.md).
