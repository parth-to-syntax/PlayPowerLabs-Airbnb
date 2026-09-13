Make the following corrections to the existing implementation. Use the reference screenshots I provided in this conversation as the visual source of truth. Do not redesign unrelated parts.

### 1. GUEST FAVOURITE / RATING SECTION

The entire Guest Favourite + Overall Rating + category ratings must belong to ONE common section/container. Do not position the laurels/rating outside the section.

Match the second attached reference image.

Guest Favourite top section:
- Center the laurels + 4.95 rating horizontally.
- Use the supplied:
  dist/assets/Laurel-left.png
  dist/assets/Laurel-right.png
- Laurel display size approximately 72x110px.
- Overall 4.95 rating should be approximately 186x143px.
- "Guest favourite" font-size: 21px.
- Supporting text font-size: 15px.
- "How reviews work" should be centered below it.
- Do not put this content inside a separate card while the laurels are outside. Everything belongs to the same section.

IMPORTANT: If the Laurel PNGs have a baked-in gray/colored background, do not show that rectangular background. The visible result must look like the reference with only the laurels visible. CSS background-color cannot remove a baked-in PNG background; use a transparent version or otherwise remove the baked-in background without changing the laurel artwork.

### 2. CATEGORY RATINGS

The category rating section must be BELOW Guest Favourite and match the second reference.

Order:
Overall rating | Cleanliness | Accuracy | Check-in | Communication | Location | Value

Overall rating:
- It must use horizontal progress bars exactly like the reference.
- Do NOT use the current vertical bars.
- Show labels 5, 4, 3, 2, 1 with horizontal rating bars.

Each category:
- Category block approximately 102x130px.
- SVG/icon display approximately 32x32px.
- Rating number ABOVE the SVG.
- Rating number bold.
- Category name BELOW the SVG.
- Category name font-size approximately 14px.
- Keep vertical dividers between categories.
- Match spacing/alignment from the reference screenshot.

The important order inside each category is:

Category name
Rating number
SVG

Do not use the current order if it differs from this.

Use the exact SVG paths supplied earlier in my prompt.

### 3. PHOTO TOUR — THUMBNAIL NAVIGATION

When opening Photo Tour, the category thumbnails at the top are navigation only.

There must be NO selected/active category styling.

Do NOT:
- make the clicked thumbnail bright while darkening all others
- add an active opacity state
- add a selected border
- visually mark one thumbnail as selected

All thumbnails should have the same normal appearance.

Clicking a thumbnail can scroll/jump to its corresponding section, but it must NOT remain visually selected.

### 4. PHOTO TOUR MAIN LAYOUT

Match the fourth attached reference screenshot.

Each room section must be one common row/divided layout:

LEFT:
- Room title
- Room amenities/description text

RIGHT:
- Hero image
- Remaining images underneath

Approximate dimensions at the 1440px reference viewport:

LEFT content:
- width: approximately 458px
- room title area: 458x35px
- title font-size: 32px
- subtitle/amenities row: approximately 458x22px
- subtitle font-size: 16px
- Example:
  "Sofa · Air conditioning · Ceiling fan · TV"

RIGHT gallery:
- width: approximately 458px
- hero image: approximately 458x305px
- hero image is the primary/largest image
- remaining images are arranged in 2 columns
- each smaller image approximately 223x148px
- maintain consistent gap and border-radius
- use object-fit: cover

The left and right portions must belong to the SAME room section/container. Do not create a layout where the left text is separated from the corresponding gallery.

The overall room row should therefore conceptually be:

| LEFT TEXT ~458px | RIGHT GALLERY ~458px |
|                  | Hero ~458x305       |
|                  | 223x148 | 223x148   |

Then continue with the next room section below.

### 5. PHOTO TOUR HERO IMAGE

The hero image is intentional and must be larger than the images below it.

Do NOT make every image the same size.

Use:
- Hero: ~458x305
- Secondary images: ~223x148
- 2 secondary images per row

Use object-fit: cover so images fill their boxes without distortion.

### 6. RESPONSIVE / 1440x900 REFERENCE

The screenshots are measured against approximately 1440x900.

Do not solve sizing differences using browser zoom, transform: scale(), or arbitrary global scaling.

Use:
- max-width
- width
- grid/flex
- gap
- padding/margin
- responsive breakpoints

The desktop layout should closely match the 1440px reference while remaining responsive on smaller screens.

### 7. AMENITY LIST ICONS

The SVG icons used in the amenities/list sections are currently too large.

Set the displayed amenity/list SVG size to:

24x24px

Do not change the SVG artwork itself. Only control its rendered size.

Keep proper alignment between:
24x24 SVG + amenity text.

### 8. IMPORTANT

Use the supplied screenshots as pixel/layout references rather than approximating the design.

Do not modify existing functionality unnecessarily.

Do not replace the supplied SVGs with another icon library.

Do not create a visual "selected" state for Photo Tour thumbnails.

Do not put the Guest Favourite laurels outside the main Guest Favourite section.

Do not use vertical progress bars for Overall rating.

After implementation, verify the page at approximately 1440x900 and make the spacing, widths, typography and alignment visually match the references.