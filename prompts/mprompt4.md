Continue from the existing implementation. Do not rebuild or redesign working
features. Use the provided reference screenshots as the visual source of truth.

1. HERO GALLERY + HOVER BEHAVIOR
Match the reference hero/gallery layout precisely.

- Keep the existing hero image proportions and gallery structure.
- Clicking the large hero image must open the Photo Tour/Lightbox flow already
  implemented.
- On hover over any gallery image, slightly darken the image using a subtle
  overlay.
- Do NOT zoom, scale, or enlarge the image on hover.
- The image must remain exactly the same size and position.
- Apply the same subtle darkening behavior to images inside Photo Tour where
  appropriate.
- Keep the existing Lightbox behavior unchanged except for the visual polish.
- Do not introduce image zoom animations anywhere.

2. HERO SECTION SCALE
The current page looks significantly smaller and more compressed than the
reference.

Adjust the main listing page to match the reference at approximately 1440×900:
- increase the main content width
- match the reference left/right page gutters
- match heading, metadata and body typography scale
- match vertical spacing between sections
- match gallery dimensions and gaps
- match the width and position of the booking card
- do NOT simply apply a global CSS scale

Use the reference screenshot as the source of truth for proportions.

3. STICKY NAVIGATION
Implement the listing navigation shown in the reference.

When the user scrolls down:
- the Photos / Amenities / Reviews / Location navigation remains fixed near
  the top
- the price + rating + Reserve area appears on the right as in the reference
- maintain the same height, spacing, border and shadow behavior
- the navigation should not cover page content
- clicking a navigation item should scroll to the corresponding section
- the active section should be visually indicated

4. BOOKING CARD
Make the right-side booking/price card sticky while scrolling through the
main listing content, matching the reference.

- Keep the card within its column.
- It must not overlap the footer.
- It should stop naturally before the bottom of the page.
- Preserve the existing booking UI and styling.
- Match the reference card width, spacing, border-radius, shadow and typography.

5. "WHERE YOU'LL SLEEP" + AMENITIES
Below the listing description/host information, implement the next sections
to match the reference:

- "Where you'll sleep"
- bedroom/living-room image cards
- image dimensions and spacing
- titles and small descriptions
- divider
- "What this place offers"
- two-column amenities layout
- appropriate icons
- "Show all amenities" button

Use the reference screenshots for spacing and proportions.

Do not add unnecessary functionality. Existing working Photo Tour,
Lightbox and gallery interactions must remain intact.

After implementation, check the page at 1440×900 and correct obvious visual
differences before finishing.