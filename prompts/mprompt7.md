Continue from the current implementation and use the latest reference
screenshots as the exact visual/layout target. Do not rewrite working
functionality.

1. DESKTOP LAYOUT / SCALE
The current site looks noticeably smaller and more compressed than the
reference at a 1440×900 desktop viewport.

Fix the actual layout proportions instead of using transform/zoom.

Use a wide centered content container and reproduce the reference's
two-column structure:
- main content around 1100px wide in the relevant section
- booking/right column around 320–370px
- correct gap between main content and booking column
- maintain consistent left/right margins
- do not make the entire page artificially oversized
- use responsive CSS so the proportions remain correct at different desktop
  widths.

2. STICKY NAVBAR + BOOKING CARD
Match the reference behavior:
- normal navbar at the top
- after scrolling, the section navbar becomes sticky
- sticky navbar contains the price, rating/review count and Reserve button
- the full booking card remains visible in the right column while its section
  is relevant
- once the user reaches the Reviews section, the booking card should stop
  being sticky and remain above/finish naturally rather than covering Reviews.

Target visual proportions from the reference:
- sticky navbar height ≈ 143px in the supplied screenshot context
- price/booking column ≈ 322px wide
- right booking area should not overlap content.

3. RATING SECTION
Recreate the reference proportions:
- Guest Favourite / rating banner approximately 1100 × 143
- rating summary/category section approximately 1100 × 130
- overall rating block approximately 163 × 130
- individual category blocks approximately 102 × 130
- category SVG/icons approximately 32 × 32
- rating number bold, approximately 25px
- supporting labels approximately 14px
- preserve the existing data but match the reference spacing and alignment.

4. REVIEW TAGS + REVIEWS
- category/tag pills such as Condition, Hospitality, Cleanliness, Amenities,
  Decor, Indoor spaces and Location should be compact, around 118px wide
  where appropriate.
- Review cards should be approximately 520 × 189 in the desktop reference.
- Use a clean two-column review layout.
- Match the reference typography, spacing and divider behavior.
- Do not unnecessarily stretch reviews vertically.

5. WHERE YOU'LL SLEEP
Match the reference:
- approximately 316 × 210 image/card proportions
- cards should sit naturally in the main content column
- preserve the existing images/data
- no hover zoom; only a subtle darkening overlay on hover.

6. BOOKING CARD DIMENSIONS
Match the reference proportions rather than the current compressed version:
- main booking card approximately 322px wide
- internal booking/date fields, Reserve button, price breakdown and spacing
  should match the reference
- when the expanded price breakdown is shown, maintain the reference's
  compact vertical spacing.
- Do not make the card unnecessarily tall.

7. IMPORTANT RESPONSIVE RULE
These dimensions are reference measurements from a 1440×900 desktop screenshot,
not absolute values that must be hardcoded everywhere.

Prefer:
- max-width containers
- CSS grid/flex
- percentage/fr units
- controlled fixed width for the booking column
- responsive gaps/padding
- appropriate breakpoints.

Do NOT use browser/page scaling, transform: scale(), or arbitrary zoom to make
the site appear larger.

The goal is to make the current implementation visually match the reference
at 1440×900 while remaining responsive and production-ready.

After implementation, check the page at approximately 1440×900 and correct:
container width, column proportions, vertical spacing, sticky behavior,
booking-card position, rating dimensions, review widths and image sizes.