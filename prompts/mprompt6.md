Continue from the current implementation. Use the newly provided screenshots
as the visual source of truth. Do not rebuild working functionality.

1. BOOKING / PRICE CARD
Fix the booking card to match the reference screenshot.

- Keep the price card visible in its normal position on the listing page.
- When scrolling, the compact price/rating/Reserve version should appear in
  the sticky navigation, while the full booking card remains in its original
  column when appropriate.
- Do NOT replace the original card with the navbar version.
- Match the reference card's width, padding, typography, borders, radius,
  shadow and spacing.
- Include the check-in/check-out fields, guests, cancellation message,
  Reserve button and "You won't be charged yet".
- When the booking details are expanded/appropriate, show the price breakdown:
  nightly price × nights, cleaning fee, service fee and total before taxes.
- Keep the card aligned with the main content and prevent it from overlapping
  the footer.

2. PHOTO TOUR / LIGHTBOX
When the user clicks "Show all photos" OR any image in the main gallery:

- Open the full Photo Tour view shown in the reference.
- Display the horizontal photo/category strip at the top.
- Display the selected room/category heading and description.
- Show the large image gallery with supporting images below.
- Allow selecting different photos/categories.
- Preserve the existing images and data.
- Add a subtle dark overlay on image hover only.
- NEVER zoom, scale, enlarge or move images on hover.
- Keep transitions subtle and production-quality.

3. LISTING DESCRIPTION / SHOW MORE
Improve the listing description section.

- Use fixed, intentional listing text rather than randomly changing/generated
  text.
- Initially show the same truncated amount of text as the reference.
- Make "Show more" clickable.
- Clicking it should expand the complete fixed description.
- Provide "Show less" or equivalent to collapse it again.
- The expansion should not break the page layout or sticky booking card.

4. LISTING / HOME PAGE PROPORTIONS
The current listing page is still visually smaller and more compressed than
the reference.

Adjust the actual layout rather than using transform/scale:
- wider main content container
- correct left/right gutters
- larger heading and metadata where required
- correct gallery width and height
- correct spacing between sections
- booking column positioned like the reference
- match the overall density and proportions of the Airbnb-style reference

Do not make the entire UI artificially huge; match the reference proportions.

5. RATING / GUEST FAVOURITE SECTION
Rework the rating section to match the reference.

- Large centered overall rating presentation where shown.
- Guest favourite heading and supporting text.
- Rating/review count.
- Category ratings such as Cleanliness, Accuracy, Check-in,
  Communication, Location and Value.
- Use horizontal rating bars where shown in the reference.
- Match the two-column category arrangement and spacing.
- Match the review preview cards below it.
- Keep the section width consistent with the main listing content.
- Do not invent additional rating categories or unnecessary UI.

6. VISUAL CONSISTENCY
Across all these sections:
- Match the screenshots for spacing, proportions, typography and alignment.
- Keep the existing Airbnb-style visual language.
- Do not introduce hover zoom effects.
- Images should only darken slightly on hover.
- Preserve existing functionality and routing.
- Avoid unnecessary dependencies or rewrites.
- Check at desktop resolution around 1440px wide and fix obvious alignment or
  overflow issues before finishing.