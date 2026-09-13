Proceed with the implementation. Do NOT create another plan or ask for approval. Inspect the existing codebase and use the reference Airbnb URL through your MCP to verify the actual layout/behavior.

I have attached 5 screenshots:
- 21.29.35 = reference for listing title/header
- 21.29.46 = current Photo Tour
- 21.29.58 = target Photo Tour
- 21.31.17 = target section below listing
- 21.32.12 = current section below listing

Fix the following precisely:

PHOTO TOUR
1. Match screenshot 21.29.58.
2. Keep the Photo Tour content in a 2-column layout:
   - left: room title + amenities text
   - right: image gallery
3. Room title: 458x35, font-size 32px.
4. Amenities line: 458x22, font-size 16px.
5. Right gallery:
   - hero image: 458x305
   - remaining images: 2 per row
   - each secondary image: 223x148
   - use object-fit: cover and consistent border radius.
6. Do NOT show captions such as “Ensuite Spa Bathroom” under individual images. The text below/alongside the gallery should only identify the room/section, e.g. Living room, Bedroom, Bathroom, etc., as shown in the reference.
7. Add enough photos to at least several rooms so the gallery actually demonstrates the hero + 2-column secondary-image layout. Use the existing image assets where available and, if necessary, use the reference site's MCP to obtain suitable additional image URLs/assets. Do not invent unrelated photos.
8. Thumbnail navigation at the top:
   - no selected/active darkening state
   - all thumbnails should have the same normal appearance
   - hovering a thumbnail should zoom it only slightly, around 5–7%
   - use this font:
     "Airbnb Cereal VF", Circular, -apple-system, "system-ui", Roboto, "Helvetica Neue", sans-serif
9. Photo Tour header:
   - Share and Save must be SVG icons ONLY, no text
   - each icon area: 40x40px
   - match the reference positioning
10. Remove any unnecessary empty div/space caused by the previously removed caption/line. Sections must align continuously with no unexplained blank column/row.

MAIN LISTING HEADER
1. Match screenshot 21.29.35/reference site.
2. The property title must be on ONE line above the gallery.
3. Remove the old separate line containing:
   “4.98 • 128 reviews • [Superhost SVG] • Malibu, California, United States”
   Do not leave its spacing/container behind.
4. Keep Share and Save on the right.
5. Share SVG = 16x16px.
6. Save SVG = 16x16px.
7. Title/header and gallery must align cleanly with the same content width.

NAVBAR
1. There are two navbar states:
   - top/main navbar when at the top
   - compact listing navbar when scrolling down
2. When scrolling down, the compact listing navbar should appear and the main navbar must NOT remain visible.
3. Main navbar structure:
   - full-width outer navbar
   - inner content width approximately 1310x88
   - Airbnb logo: 103x32
   - center search container: 386x46
   - each search option section approximately 118x48
   - Anywhere image/icon: 48x48
   - Anytime width: ~56px
   - Add guests width: ~73px
   - search button: 32x32
   - right section: approximately 221x44
   - Become a host width: ~125px
   - globe and menu/profile controls: 40x40 each
4. Use the reference website/MCP to verify spacing rather than relying only on these approximate measurements.

REVIEWS / RATINGS
1. The six rating categories must be laid out like the reference.
2. Category name and rating number come first, followed by the SVG icon where applicable, matching the reference order.
3. Rating SVGs must be 24x24px. They are currently too large.
4. Overall rating must use horizontal progress bars, not the current incorrect visual treatment.
5. Preserve the existing rating values/data.
6. Guest Favourite should remain in the same overall section and use:
   dist/assets/Laurel-left.png
   dist/assets/Laurel-right.png
7. Do not distort the laurel assets.

AMENITIES MODAL
1. Preserve the previously requested “Show all amenities” modal.
2. Use the SVG icons supplied in the original prompt.
3. SVG icons in the amenity list must be exactly 24x24px.
4. Keep the categories/items already provided.
5. Match the reference modal layout and scrolling behavior.

SECTION BELOW LISTING
1. Use screenshot 21.31.17 as the target and 21.32.12 as the current implementation.
2. Fix the layout so the left listing-content area and right booking-card area align exactly like the reference.
3. Remove the unexplained empty space created by the removed line/div.
4. The property information, Guest Favourite card, host/features/content and booking card should occupy the same horizontal structure as the reference.
5. Do not simply hide elements with CSS if their parent container is causing the spacing problem; remove/fix the unnecessary wrapper or grid/flex track causing the empty space.
6. Preserve existing functionality.

IMPORTANT
- First inspect the existing component structure and identify which components control each area. Do not duplicate components unnecessarily.
- Reuse existing assets/components where possible.
- Use the supplied Laurel PNGs rather than recreating them.
- Use the supplied SVG paths by placing them in a reusable icons/SVG folder and importing them.
- Do not modify unrelated pages or functionality.
- Do not replace the existing data model just to achieve the visual result.
- After implementation, run the app and compare the result against all 5 screenshots and the reference website through MCP.
- Fix obvious spacing, sizing, alignment and responsive issues before finishing.
- Do not stop after making only superficial CSS changes; fix the actual layout structure where necessary.
