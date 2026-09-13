Proceed with these final UI corrections. Do not create another plan. Make the changes directly.

I am attaching the reference/current screenshots mentioned below. Use them strictly for visual comparison.

IMPORTANT:
- Do not rebuild unrelated components.
- Do not change existing functionality unless required for these UI fixes.
- Keep the existing data and interactions.
- Prioritize matching the reference screenshots in spacing, sizing, alignment and hierarchy.

==================================================
1. MORE STAYS NEARBY — INR ONLY
==================================================

In the "More stays nearby" section:

- Every listing price must use Indian Rupees.
- NEVER show $ or USD anywhere.
- Example:
  ₹850 night
  ₹1,200 night
  ₹950 night
  ₹1,500 night
  ₹725 night

Keep the existing listing cards/layout.

Also fix any broken/missing image in the nearby listings. Every card should have a valid image.

==================================================
2. PRICE CONSISTENCY — TOP VS BOOKING CARD
==================================================

The price/rating information shown in the compact scroll navbar and the booking/reservation card must be consistent.

For example, if the listing uses:

₹450 night
★ 4.98 (128)

then the corresponding booking information should not use a conflicting/different price or rating.

Likewise, if the booking card shows the total:
₹28,499 for 5 nights

that should remain the calculated total for the same ₹450/night listing.

Do not randomly change values. Use one source of truth for listing price/rating/review count wherever possible.

==================================================
3. FEATURE SVG SIZE
==================================================

The "Dedicated workspace" feature and the other feature items must use the same SVG sizing.

SVG:
24px × 24px

Do NOT allow Dedicated workspace to appear larger than:
- Self check-in
- Free cancellation
- other feature icons

Every feature icon should align consistently with its heading.

==================================================
4. AMENITY / REVIEW TAG HEIGHT
==================================================

Increase the category/tag pills to:

height: 48px

Keep their content vertically centered.

The tags should look like the Airbnb reference:
- rounded pill
- border
- emoji/icon
- category text
- small frequency/count

Do not make them 20px high anymore.

==================================================
5. MEET YOUR HOST — IMPORTANT
==================================================

Use the attached Meet Your Host reference screenshot as the target.

The current implementation is structurally different from the reference and needs to be corrected.

REFERENCE STRUCTURE:

"Meet your host"

Below it, create ONE large horizontal host card.

The host card should contain:

LEFT SIDE:
- large circular host image
- verification badge if available
- host name
- "Superhost"

RIGHT SIDE:
- Reviews count
- Rating
- Years hosting

These three statistics should be horizontally arranged with vertical separators between them.

Example:

128              ★ 4.98              7
Reviews           Rating          Years hosting

The host card should be wide and horizontal, NOT a small vertical card.

After the host card:

Co-hosts

Display the co-host information underneath.

Then:

Response rate: 100%
Response time: within an hour

Then:

Message Host

Then the safety/payment protection message with an SVG shield icon.

Match the spacing and proportions from the attached reference screenshot.

Do NOT keep the current small left-side host card + large empty right-side layout.

==================================================
6. HOST SVG ICONS
==================================================

Use proper SVG icons for the following:

- Free cancellation
- House rules
- Safety / payment protection

Do not use plain text, emoji or arbitrary Unicode symbols.

Use the existing SVG icon library where appropriate.

Icons should generally be 24px × 24px and aligned consistently with the text.

==================================================
7. SCROLL NAVBAR
==================================================

Use the attached scroll-navbar reference screenshot as the exact visual target.

When scrolling down:

- Main/top navbar disappears.
- Compact listing navbar appears.
- Compact navbar height = 66px.
- It should remain fixed/sticky at the top.

LEFT SIDE:
Photos
Amenities
Reviews
Location

Each navigation item should have approximately 65px width.

RIGHT SIDE should match the reference:

₹450 night
★ 4.98 (128)
[ Reserve ]

The Reserve button should be positioned/aligned like the reference screenshot.

Do NOT allow:
- excessive spacing between price/rating/button
- button to become oversized
- price/rating to wrap unexpectedly
- extra vertical height
- main navbar to remain visible underneath it

The compact navbar should be a single clean 66px horizontal row.

==================================================
8. SCROLL NAVBAR ACTIVE STATE
==================================================

The active section underline should work correctly based on the current section.

However, this must NOT create the dark/selected-thumbnail behavior from Photo Tour.

Photo Tour thumbnails are independent and should not be treated as navigation tabs.

==================================================
9. PHOTO TOUR — MORE PHOTOS
==================================================

Keep the Photo Tour structure already implemented:

LEFT:
Room name
Amenities

RIGHT:
Hero image
Then remaining images in a 2-column grid.

For at least TWO rooms, add enough images so the result visibly contains:

Hero image
+
Image 2 | Image 3
Image 4 | Image 5
etc.

Do not use only one image for most rooms.

Use suitable existing property images/assets where available. If the current dataset does not contain enough images, add appropriate property images to the data structure rather than duplicating the same image unnecessarily.

IMPORTANT:
The gallery must be DATA-DRIVEN.

For each room, structure the data approximately as:

{
  name: "...",
  amenities: [...],
  images: [
    hero,
    image2,
    image3,
    image4,
    image5
  ]
}

Then the component automatically renders:
- first image as hero
- remaining images as 2-column grid.

==================================================
10. PHOTO TOUR CAPTIONS
==================================================

Remove captions such as:

"Ensuite Spa Bathroom"
"Main Living Area with ocean panoramic views"

Do NOT display individual image captions.

Instead, the text under/around the gallery should identify the ROOM/SECTION.

Example:

Living Room
Sofa · Air conditioning · Ceiling fan · TV

Bedroom
1 king bed

etc.

The room name belongs to the left-side room information, not underneath each individual image.

==================================================
11. PHOTO TOUR THUMBNAILS
==================================================

Thumbnail font:

"Airbnb Cereal VF",
Circular,
-apple-system,
"system-ui",
Roboto,
"Helvetica Neue",
sans-serif

Thumbnail labels should use this font stack.

All thumbnails should have the same normal appearance.

No thumbnail should remain permanently darkened or selected.

Hover:
- image should zoom approximately 5–7%
- subtle only
- do not change layout dimensions
- use overflow hidden on the thumbnail container

==================================================
12. PHOTO TOUR SHARE / SAVE
==================================================

In Photo Tour:

Share and Save must be SVG icons ONLY.

NO text.

Each icon/button area:
40px × 40px

Keep them aligned in the top-right of the Photo Tour header.

==================================================
13. LISTING TITLE + SHARE/SAVE
==================================================

The listing title and Share/Save must be on ONE horizontal row.

Example:

Minimalist Coastal Villa with Panoramic Ocean Views          Share   Save

Title on the left.
Share/Save on the right.

Do not create an unnecessary second row.

Remove any old standalone line containing:

4.98 • 128 reviews • Superhost • Malibu, California, United States

That entire old metadata row should remain removed.

Do not leave empty vertical space after removing it.

==================================================
14. ALL CURRENCY
==================================================

Perform a GLOBAL search through the project.

There must be no:
$
USD
$ USD

in the listing UI.

Everything related to this property must use ₹.

This includes:
- main price
- booking card
- scroll navbar
- nearby listings
- any reservation-related display
- any price summaries

==================================================
15. FINAL QA
==================================================

After implementation, run the application and manually verify:

1. Top navbar works.
2. On scroll, top navbar disappears.
3. Scroll navbar is exactly 66px high.
4. Scroll navbar right side matches reference.
5. Price/rating values are consistent.
6. All prices use ₹.
7. More stays nearby uses ₹.
8. Footer remains removed.
9. Review tags are 48px high.
10. Feature SVGs are consistently 24×24.
11. Cancellation/house-rules/safety items have SVG icons.
12. Meet Your Host matches the attached horizontal-card reference.
13. Photo Tour has multiple images for at least 2 rooms.
14. Photo Tour hero + 2-column secondary image layout works.
15. No individual photo captions are shown.
16. Photo Tour thumbnails use the specified font.
17. Thumbnail hover zoom is subtle 5–7%.
18. Photo Tour Share/Save are SVG-only 40×40.
19. Listing title + Share/Save are on one row.
20. No unnecessary blank div/spacing remains.

Compare the final result against the attached screenshots before finishing.