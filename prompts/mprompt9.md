Update the existing Airbnb-clone UI to match the attached reference screenshots and the reference Airbnb website. Use your own MCP/browser inspection of the provided website to reproduce the layout, spacing, sizing, and interactions as closely as possible. Do not change existing functionality/data unnecessarily.

### 1. PHOTO TOUR

Match the first reference image.

- Photo Tour content must use a 2-column layout:
  - LEFT ~50%: room title + description/features.
  - RIGHT ~50%: image gallery/lightbox.
- Do NOT keep the current large empty left area with all images pushed to the right.
- Main image and secondary images should form the same gallery composition as the reference.
- Keep the top Photo Tour navbar full width with:
  - back button left
  - "Photo tour" centered
  - Share + Save right
- Match the reference spacing and proportions.
- Photo Tour must remain responsive.

### 2. LIGHTBOX / PHOTO TOUR VIEW

When a photo/room is opened, match the reference lightbox:
- Full viewport overlay.
- Top bar with back/close, centered "Photo tour", Share and Save.
- Thumbnail strip positioned like the reference.
- Main room content centered with the correct image proportions.
- Preserve existing gallery/lightbox functionality.

### 3. REVIEWS / RATING

Match the supplied rating reference.

For each category:
- category text container: approximately `101px × 20px`
- category font: `14px`
- SVG/icon area: approximately `101px × 25px`
- SVG itself: approximately `32 × 32px`
- rating number: bold, approximately `25px`

Categories:
Cleanliness, Accuracy, Check-in, Communication, Location, Value.

Overall rating block remains larger than the individual category blocks.

Use the exact SVG paths supplied below this prompt. Do not replace them with icon libraries.

### 4. GUEST FAVOURITE

Use the provided:
- `dist/assets/Laurel-left.png`
- `dist/assets/Laurel-right.png`

Create/use the laurel images around the rating.

Target:
- Guest Favourite text container/div: approximately `1120 × 31px`
- text centered
- font size: `21px`
- supporting text: approximately `420 × 31px`, font `15px`
- "How reviews work": approximately `131 × 20px`
- each laurel image approximately `72 × 110px`
- overall rating `4.95`: approximately `186 × 143px`, with the number around `100px`

Keep the laurels visually balanced around the rating exactly like the reference.

### 5. SHOW ALL AMENITIES MODAL

Clicking "Show all amenities" must open a modal matching the 5th reference image.

- centered large white modal
- rounded corners
- darkened page backdrop
- close X at top-left
- scrollable modal content
- correct internal spacing/dividers
- heading: "What this place offers"
- amenities grouped under their exact category headings
- icon on left + amenity text on right
- modal dimensions/proportions should closely match the reference
- page behind the modal must remain fixed while the modal scrolls

Use these exact categories/items:

Bathroom:
Hairdryer, Cleaning products, Shampoo, Hot water, Shower gel

Bedroom and laundry:
Washing machine, Hangers, Bed linen, Room-darkening blinds, Iron, Clothes storage, Cot

Entertainment:
TV

Family:
Cot

Heating and cooling:
Air conditioning, Ceiling fan

Home safety:
Exterior security cameras on property, Carbon monoxide alarm, Smoke alarm

Internet and office:
Wifi, Dedicated workspace

Kitchen and dining:
Kitchen, Fridge, Freezer, Microwave, Cooking basics, Crockery and cutlery, Kettle, Coffee, Wine glasses, Toaster, Blender, Cooker

Location features:
Private entrance

Outdoor:
Patio or balcony, Outdoor dining area

Parking and facilities:
Free parking on premises, Pool, Hot tub, Gym

Services:
Pets allowed, Cleaning available during stay, Long-term stays allowed, Self check-in

### 6. SVG ORGANIZATION

I will paste all supplied SVG path code immediately after this prompt.

Create a dedicated SVG/icon folder in the project and store each supplied SVG as a reusable asset/component with clear names, instead of keeping all paths inline throughout the UI.

Use those exact paths. Do not alter their geometry.

Example structure:

`src/assets/svgs/`
or the project's existing appropriate assets directory.

Create reusable components/imports so the same icons can be used consistently in:
- amenities
- rating categories
- listing sections

### 7. IMPORTANT

Do not solve sizing by using `transform: scale()` or browser zoom.

Fix the actual:
- max-width
- width
- grid/flex layout
- margins
- padding
- image dimensions
- sticky positioning
- modal dimensions

Use the screenshots as the visual source of truth.

After changes, verify:
1. Photo Tour matches the 1st reference.
2. Lightbox matches the reference.
3. Rating category dimensions/typography match the supplied reference.
4. Guest Favourite laurels/rating match the reference.
5. Show All Amenities opens the modal shown in the 5th reference.
6. Modal scrolls internally and page behind it does not.
7. Desktop layout matches approximately at 1440×900.
8. Responsive behavior does not introduce horizontal overflow.

Do not rewrite unrelated components or break existing routes, booking, gallery, or reservation functionality.