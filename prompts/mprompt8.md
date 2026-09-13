Update the current Airbnb-clone implementation to match the attached reference
screenshots. Do NOT rewrite the existing application or change unrelated
functionality. This is a UI/layout correction.

REFERENCE:
- Attachment 1 = expected Photo Tour layout.
- Attachment 2 = current Photo Tour implementation.
- Attachment 3 = expected page layout after scrolling.
- Attachment 4 = expected sticky navbar after scrolling.

==================================================
1. PHOTO TOUR — FIX LAYOUT
==================================================

The current Photo Tour is too narrow and vertically centered.

Expected behavior/layout:
- Photo Tour header should span the page width.
- Back button stays toward the left edge.
- "Photo tour" title is centered horizontally.
- Share and Save remain on the right.
- Thumbnail gallery should be arranged as a horizontal row near the top.
- Thumbnails should remain compact and evenly spaced.
- The main photo-tour content should be centered in the page but should NOT
  be excessively narrow.
- The current implementation has huge empty whitespace on both sides and
  makes the main image/content look too small.
- Increase the effective content width to visually match Attachment 1.

Do not use transform: scale() or browser/page zoom to achieve this.

Use responsive max-widths, width percentages, grid/flex and proper margins.

==================================================
2. PHOTO TOUR THUMBNAILS
==================================================

Expected:
- Back button on left.
- Thumbnail strip centered horizontally.
- Share / Save on right.
- Thumbnail images should have consistent dimensions and aspect ratios.
- Active thumbnail should have the stronger/darker label/text treatment.
- Inactive thumbnails should appear slightly muted.
- Keep labels directly below thumbnails.
- "Additional photos" should appear as the final item when applicable.

Current implementation:
- thumbnails/content are too compressed toward the center
- excessive whitespace surrounds the actual content
- spacing does not match the reference

Fix those proportions.

==================================================
3. PHOTO TOUR MAIN CONTENT
==================================================

In the expected design:
- Section title such as "Living Room" is aligned with the main content.
- Main image is substantially wider than the current implementation.
- Image should preserve its aspect ratio.
- Description remains directly below the image.
- Next category such as Bedroom follows with consistent vertical spacing.
- Content should use a sensible desktop max-width rather than a tiny fixed
  column.

Use:
width: 100%;
object-fit: cover;
and responsive aspect ratios where appropriate.

==================================================
4. SCROLLING PAGE — STICKY NAVBAR
==================================================

When the user scrolls down the listing page:

The secondary navbar should become sticky at the top.

Match Attachment 4.

The sticky navbar should:
- stretch across the FULL browser viewport width
- NOT be restricted to the listing's inner max-width
- have the same white background as the reference
- have a bottom border/divider
- remain above page content with an appropriate z-index
- contain:

LEFT / CENTER:
Photos
Amenities
Reviews
Location

RIGHT:
$450 night
★ 4.98 (128)
Reserve

The navbar in the current implementation is too narrow.
It must stretch from the extreme left edge to the extreme right edge of
the viewport.

IMPORTANT:
The navbar background/border should be full-width, while its contents can
still use a centered max-width container.

Structure conceptually:

.full-width-sticky-navbar
    .navbar-inner
        .tabs
        .booking-summary

The full-width wrapper should be:
width: 100%;
left: 0;
right: 0;

The inner content should be centered with a responsive max-width.

==================================================
5. STICKY NAVBAR HEIGHT / PROPORTIONS
==================================================

Use the screenshot as the visual reference rather than blindly hardcoding
pixel values.

The reference sticky navbar is approximately 110–115px tall in the supplied
browser screenshot.

Match:
- vertical alignment
- tab spacing
- font sizes
- Reserve button size
- price/rating spacing

Do not make it unnecessarily tall.

==================================================
6. PRICE / BOOKING CARD
==================================================

The booking card should remain in the right column while scrolling through
the relevant listing content.

However:

When the user reaches the Reviews section, the booking card should stop
being sticky and should naturally move above/out of the Reviews section.

It must NOT overlap or remain floating beside the Reviews section.

Use a proper sticky container boundary rather than a permanent
position: fixed implementation.

The card itself should remain approximately 320–370px wide on desktop,
depending on available viewport width.

==================================================
7. RATING / REVIEWS SECTION
==================================================

Match the reference proportions.

Expected desktop structure:

Guest Favourite banner
-----------------------------------------------
overall rating | cleanliness | accuracy | check-in |
               | communication | location | value
-----------------------------------------------

Target proportions from the reference:
- Guest Favourite/banner: approximately 1100 × 143
- Rating summary section: approximately 1100 × 130
- Overall rating block: approximately 163 × 130
- Individual category blocks: approximately 102 × 130
- SVG icons: approximately 32 × 32
- Rating number: approximately 25px and bold
- Supporting text: approximately 14px

Do not distort the SVGs.

==================================================
8. USE THESE EXACT SVG PATHS FOR THE RATING CATEGORIES
==================================================

Use the supplied SVG paths for the corresponding icons.

Do not replace them with generic icons.

DESIGNED FOR STAYING COOL:
Use the first supplied path:

<path d="M20.33 3.08c1.5 2.24.96 5.55-1.38 9.9l-.12.2.18.18c.1.13.21.26.3.4l.23.38.14.02c.7.06 1.78-.11 2.87-.48.89-.3 1.78-.78 2.68-1.45l.66-.52a3 3 0 0 1 4.77 1.33l.12.44c.59 3.35.02 5.73-1.86 6.98-2.24 1.5-5.54.96-9.9-1.39a3 3 0 0 1-.27-.16l-.07.07-.39.3-.28.19V20c-.03.7.15 1.68.48 2.68.3.88.78 1.78 1.45 2.68l.26.33.26.33a3 3 0 0 1-.36 4.22C19 31 17.95 31 17 31h-.54l-1.39-.1c-1.24-.19-2.56-.65-3.36-1.84-1.5-2.25-.96-5.55 1.39-9.91.04-.09.1-.17.15-.25a4.12 4.12 0 0 1-.37-.4.82.82 0 0 0-.18-.23.5.5 0 0 0-.21-.11c-.7-.1-1.85.06-3.04.46-.88.3-1.78.78-2.68 1.45l-.66.52a3 3 0 0 1-4.77-1.33l-.12-.44c-.59-3.35-.02-5.73 1.86-6.98 2.24-1.5 5.55-.96 9.9 1.38l.1.05c.3-.3.55-.5.72-.61l.2-.13.03-.2c.06-.7-.11-1.78-.48-2.88a9.6 9.6 0 0 0-1.45-2.68l-.52-.66a3 3 0 0 1 1.33-4.77l.44-.12c3.35-.59 5.73-.02 6.98 1.86zm-5.31 16.8-.16.22c-2.04 3.77-2.5 6.45-1.49 7.85 1.13 1.55 4.63 1.55 5.44.77.38-.36.47-.89.2-1.31l-.37-.45a11.94 11.94 0 0 1-2.05-3.64 10.93 10.93 0 0 1-.59-3.03V20h-.14a4.01 4.01 0 0 1-.63-.07l-.21-.05zM4.09 13.52c-1.56 1.13-1.56 4.63-.78 5.44.36.38.9.46 1.32.19l.44-.36c1.2-.96 2.42-1.64 3.65-2.05 1.16-.4 2.33-.6 3.28-.6V16c0-.14 0-.28.02-.42l.08-.46-.16-.12c-3.78-2.03-6.46-2.5-7.85-1.48zm23.24-.36-.45.36c-1.2.96-2.41 1.64-3.64 2.05-1.15.38-2.3.6-3.24.6-.01.25-.05.5-.1.74l-.07.26.19.14c3.77 2.03 6.45 2.5 7.85 1.48 1.55-1.13 1.55-4.63.78-5.44-.36-.38-.9-.47-1.32-.19zM16 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13.2 3.39c-.37.36-.46.89-.18 1.31l.36.45c.95 1.2 1.64 2.42 2.05 3.64.37 1.14.59 2.27.59 3.2l.54.05.3.05.2.05.1-.13c2.04-3.77 2.5-6.45 1.49-7.84-1.13-1.56-4.63-1.56-5.44-.78z"></path>

OUTDOOR ENTERTAINMENT:
Use:

<path d="m15.59 1.91 1.02.8C22.17 7.04 25 11.46 25 15.98a8.99 8.99 0 0 1-.5 3.02H31v2h-2v9a1 1 0 0 1-.88 1H4a1 1 0 0 1-1-.88V21H1v-2h6.42c-.28-.9-.42-1.91-.42-3.01 0-2.25 1.1-4.82 3.27-7.75l.27-.35.55-.73 1.78 1.12L15.6 1.9zM27 21H5v8h22v-8zM16.4 5.1l-2.6 6.1-2.21-1.37-.17.24C9.87 12.3 9.07 14.2 9 15.77l-.01.21c0 1.1.17 2.04.48 2.85l.07.17h3a6.1 6.1 0 0 1-.05-.83c0-1.52.86-3.19 2.52-5.07l.24-.27.74-.81.74.8c1.82 2 2.76 3.76 2.76 5.35 0 .3-.02.57-.05.83h3.06l-.14-.07a6.7 6.7 0 0 0 .63-2.95c0-3.42-2.03-6.93-6.17-10.51l-.43-.36zm-.4 9.94-.08.1c-.9 1.14-1.36 2.11-1.41 2.88l-.01.15c0 .35.03.63.09.83h2.82c.06-.2.09-.48.09-.83 0-.79-.46-1.8-1.42-3.04l-.08-.1z"></path>

SELF CHECK-IN:
Use:

<path d="M24.33 1.67a2 2 0 0 1 2 1.85v24.81h3v2H2.67v-2h3V3.67a2 2 0 0 1 1.85-2h.15zm-4 2H7.67v24.66h12.66zm4 0h-2v24.66h2zm-7 11a1.33 1.33 0 1 1 0 2.66 1.33 1.33 0 0 1 0-2.66z"></path>

CLEANLINESS:
Use:

<path d="M24 0v6h-4.3c.13 1.4.67 2.72 1.52 3.78l.2.22-1.5 1.33a9.05 9.05 0 0 1-2.2-5.08c-.83.38-1.32 1.14-1.38 2.2v4.46l4.14 4.02a5 5 0 0 1 1.5 3.09l.01.25.01.25v8.63a3 3 0 0 1-2.64 2.98l-.18.01-.21.01-12-.13A3 3 0 0 1 4 29.2L4 29.02v-8.3a5 5 0 0 1 1.38-3.45l.19-.18L10 12.9V8.85l-4.01-3.4.02-.7A5 5 0 0 1 10.78 0H11zm-5.03 25.69a8.98 8.98 0 0 1-6.13-2.41l-.23-.23A6.97 6.97 0 0 0 6 21.2v7.82c0 .51.38.93.87 1H7l11.96.13h.13a1 1 0 0 0 .91-.88l.01-.12v-3.52c-.34.04-.69.06-1.03.06zM17.67 2H11a3 3 0 0 0-2.92 2.3l-.04.18-.01.08 3.67 3.1h2.72l.02-.1a4.29 4.29 0 0 1 3.23-3.4zM30 4a1 1 0 1 1 0 2 1 1 0 0 1-2 0zm-3-2a1 1 0 1 1 0 2 1 1 0 0 1-2 0zm-5 0h-2.33v2H22zm8-2a1 1 0 1 1 0 2 1 1 0 0 1-2 0zM20 20.52a3 3 0 0 0-.77-2l-.14-.15-4.76-4.61v-4.1H12v4.1l-5.06 4.78a3 3 0 0 0-.45.53 9.03 9.03 0 0 1 7.3 2.34l.23.23A6.98 6.98 0 0 0 20 23.6z"></path>

ACCURACY:
Use:

<path d="M16 1a15 15 0 1 1 0 30 15 15 0 0 1 0-30zm0 2a13 13 0 1 0 0 26 13 13 0 0 0 0-26zm7 7.59L24.41 12 13.5 22.91 7.59 17 9 15.59l4.5 4.5z"></path>

CHECK-IN:
Use:

<path d="M16.84 27.16v-3.4l-.26.09c-.98.32-2.03.51-3.11.55h-.7A11.34 11.34 0 0 1 1.72 13.36v-.59A11.34 11.34 0 0 1 12.77 1.72h.59c6.03.16 10.89 5.02 11.04 11.05V13.45a11.3 11.3 0 0 1-.9 4.04l-.13.3 7.91 7.9v5.6H25.7l-4.13-4.13zM10.31 7.22a3.1 3.1 0 1 1 0 6.19 3.1 3.1 0 0 1 0-6.2zm0 2.06a1.03 1.03 0 1 0 0 2.06 1.03 1.03 0 0 0 0-2.06zM22.43 25.1l4.12 4.13h2.67v-2.67l-8.37-8.37.37-.68.16-.3c.56-1.15.9-2.42.96-3.77v-.64a9.28 9.28 0 0 0-9-9h-.55a9.28 9.28 0 0 0-9 9v.54a9.28 9.28 0 0 0 13.3 8.1l.3-.16 1.52-.8v4.62z"></path>

COMMUNICATION:
Use:

<path d="m25.5 3.5c2.2091 0 4 1.79086 4 4v13.8333c0 2.2092-1.7909 4-4 4h-5.8192l-3.6808 4.5-3.6832-4.5h-5.8168c-2.20914 0-4-1.7908-4-4v-13.8333c0-2.20914 1.79086-4 4-4z" fill="none"></path>

LOCATION:
Use:

<path d="M16.17 2a3 3 0 0 1 1.98.74l.14.14 11 11a3 3 0 0 1 .14 4.1l-.14.14L18.12 29.3a3 3 0 0 1-4.1.14l-.14-.14-11-11A3 3 0 0 1 2 16.37l-.01-.2V5a3 3 0 0 1 2.82-3h11.35zm0 2H5a1 1 0 0 0-1 .88v11.29a1 1 0 0 0 .2.61l.1.1 11 11a1 1 0 0 0 1.31.08l.1-.08L27.88 16.7a1 1 0 0 0 .08-1.32l-.08-.1-11-11a1 1 0 0 0-.58-.28L16.17 4zM9 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 2a1 1 0 1 0 0 2 1 1 0 0 0-1-2z"></path>

VALUE:
Use the supplied value SVG path from the previous specification:

<path d="M16.17 2a3 3 0 0 1 1.98.74l.14.14 11 11a3 3 0 0 1 .14 4.1l-.14.14L18.12 29.3a3 3 0 0 1-4.1.14l-.14-.14-11-11A3 3 0 0 1 2 16.37l-.01-.2V5a3 3 0 0 1 2.82-3h11.35zm0 2H5a1 1 0 0 0-1 .88v11.29a1 1 0 0 0 .2.61l.1.1 11 11a1 1 0 0 0 1.31.08l.1-.08L27.88 16.7a1 1 0 0 0 .08-1.32l-.08-.1-11-11a1 1 0 0 0-.58-.28L16.17 4zM9 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 2a1 1 0 1 0 0-2z"></path>

If the current project already has the correct Value SVG, retain it rather
than duplicating it.

==================================================
9. REVIEW TAGS
==================================================

Above the reviews, add/match the compact category selection pills:

Condition
Hospitality
Cleanliness
Amenities
Decor
Indoor spaces
Location

Expected approximate size:
~118px × 20–30px depending on text.

They should:
- be rounded pills
- have thin light borders
- have compact horizontal padding
- remain on one line where space permits
- wrap naturally on smaller screens.

==================================================
10. REVIEW CARDS
==================================================

Expected desktop:
approximately 520 × 189 for each review card.

Use a two-column grid where the viewport allows it.

Each review:
- reviewer/avatar
- reviewer name
- date
- star rating
- review text
- proper spacing

Do not make the cards excessively narrow or vertically stretched.

==================================================
11. "SHOW MORE"
==================================================

Make "Show more" actually clickable.

Requirements:
- initial description should show the fixed/collapsed text from the reference
- button text must initially be exactly:
  "Show more"
- clicking it expands the description
- clicking again changes it to:
  "Show less"
- clicking "Show less" collapses it again
- include the small downward/upward chevron
- do not dynamically invent or randomize the text
- preserve the provided listing description/content.

The visible collapsed text should remain fixed rather than changing based
on viewport width.

==================================================
12. GENERAL RESPONSIVE BEHAVIOR
==================================================

Desktop at approximately 1440×900 is the primary reference.

Do NOT hardcode every screenshot dimension.

Instead:
- full-width navbar wrappers
- centered inner max-width containers
- CSS grid/flex
- responsive gaps
- responsive image sizing
- fixed width only where it makes sense, such as the desktop booking card
- sensible breakpoints.

At smaller desktop widths, gracefully reduce gaps/columns.

At mobile widths:
- remove the desktop two-column booking layout
- stack content naturally
- do not allow horizontal overflow.

==================================================
13. IMPORTANT — DO NOT BREAK EXISTING FUNCTIONALITY
==================================================

Do not change:
- routing
- existing image data
- existing gallery functionality
- photo modal behavior
- reservation functionality
- existing interactions unless specifically mentioned above.

Only modify the layout/styling/interaction required by this request.

After implementation, verify all of these manually:

1. Open Photo Tour → compare against Attachment 1.
2. Compare current Photo Tour against Attachment 2 and eliminate the excessive
   whitespace/narrow content.
3. Scroll listing → compare sticky navbar against Attachment 4.
4. Confirm sticky navbar stretches FULL viewport width.
5. Confirm navbar contents remain properly centered.
6. Confirm price/rating/Reserve appear on the right.
7. Continue scrolling → booking card stops before Reviews.
8. Check Reviews → rating layout matches the reference.
9. Check review tags.
10. Click Show more / Show less.
11. Check review cards.
12. Check "Where you'll sleep" image proportions.
13. Test at 1440×900 and at a narrower desktop width.

Do not just make the page "look bigger". Fix the underlying container,
grid, width, spacing and sticky-position architecture so it matches the
reference structurally.