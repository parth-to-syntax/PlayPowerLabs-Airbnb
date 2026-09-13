Proceed directly with these final corrections. Do not create another implementation plan.

Use the newly attached screenshots as visual references:
1. Screenshot 21.53.34 = scroll navbar + review/category reference
2. Screenshot 22.00.45 = reviews page reference
3. Screenshot 22.01.39 = listing title/share/save alignment reference

Also continue using the Airbnb reference URL through MCP where useful to verify spacing/behavior.

IMPORTANT: Do not change unrelated functionality or rebuild the application from scratch.

### 1. SCROLL NAVBAR
- When the user scrolls down, show ONLY the compact listing navbar.
- The main/top navbar must disappear completely.
- Compact navbar height: exactly 66px.
- Match the reference screenshot.
- Each navigation text item should have approximately 65px width:
  Photos / Amenities / Reviews / Location.
- Preserve the active underline behavior only for the currently visible listing section.
- Keep price/rating/reserve on the right.
- Do not allow the navbar to overlap or create extra vertical spacing.

### 2. CURRENCY — INR ONLY
Use Indian Rupees everywhere in the listing UI:
- ₹28,499
- ₹450/night
etc.

Remove all dollar/USD formatting from the entire application.
Do not display "$", "USD", or "$ USD" anywhere.

### 3. REMOVE FOOTER
Remove the entire footer section, including:
Support
Hosting
Airbnb
Privacy
Terms
Sitemap
Company details
English (US)
$ USD
and all related footer spacing.

Do not leave an empty footer container behind.

### 4. REVIEW CATEGORY TAGS
Match the review-category pills from the reference.

Use these categories:
- Condition
- Hospitality
- Cleanliness
- Amenities
- Decor
- Indoor spaces
- Location

Each tag:
- approximately 101px × 20px
- text: 16px
- emoji/icon inside the tag: approximately 20×20px
- add a small dummy frequency/count after the category, e.g. 4, 8, 6, etc.
- keep consistent spacing and alignment
- rounded bordered pill appearance like the reference.

Do not add unrelated categories.

### 5. REVIEWS PAGE
Use Screenshot 22.00.45 as the visual reference.

The Reviews section should contain:
- category filter/tag row at the top
- two-column review layout
- reviewer avatar
- reviewer name
- Airbnb membership duration
- rating stars + date
- review text
- "Show more" only where required
- "Show all 19 reviews" button at the bottom

Match the spacing/alignment of the reference rather than simply making everything full width.

### 6. LISTING TITLE + SHARE/SAVE
Use Screenshot 22.01.39 as the reference.

The property title and Share/Save controls must be on the SAME horizontal row.

Example:
[Property title]                                      [Share] [Save]

- title aligned to the left edge of the main listing content
- Share/Save aligned to the right edge
- no unnecessary second row
- no empty wrapper/div creating vertical space
- Share and Save SVGs should be 16×16px in the normal listing header
- preserve their click functionality.

Remove the old separate rating/location/superhost line if it still exists.

### 7. LISTING FEATURES
For the feature/description section, use SVG icons for each item.

Structure each item like:

[SVG] Dedicated workspace
      A room with wifi that's well-suited for working.

[SVG] Self check-in
      Check yourself in with the keypad.

[SVG] Free cancellation for 48 hours
      Get a full refund if you change your mind.

Use the SVG icon library already created from the supplied SVG paths.

Do not replace these with emoji or text characters.

Keep:
- SVG around 24×24px
- heading clearly separated from description
- description below the heading
- consistent vertical spacing
- layout matching the Airbnb reference.

### 8. PHOTO TOUR — MORE PHOTOS
The Photo Tour must continue using:
- left column = room name + amenities
- right column = image gallery
- hero image first
- remaining images in 2-column rows.

For at least TWO rooms, provide enough images to visibly demonstrate:
1 hero image
+
multiple secondary images arranged 2 per row.

Do not show captions such as:
"Ensuite Spa Bathroom"
under individual photos.

Only show the room/section name and its amenities text.

Use the existing image assets first. If additional suitable photos are needed, inspect the reference through MCP and use appropriate assets/URLs rather than inventing random images.

### 9. PHOTO TOUR THUMBNAILS
- All thumbnails have the same normal appearance.
- No thumbnail should remain permanently darkened/selected.
- Hover effect should zoom the image only around 5–7%.
- Use:
  "Airbnb Cereal VF", Circular, -apple-system, "system-ui", Roboto, "Helvetica Neue", sans-serif
- Photo Tour Share and Save should be SVG icons ONLY, without text.
- Each icon area: 40×40px.

### 10. SVG SIZING
For amenity lists and feature lists:
- SVG = 24×24px.
- Do not allow the SVG's intrinsic dimensions to make it larger.
- Use consistent alignment for every icon.

### 11. LAURELS / GUEST FAVOURITE
Continue using:
dist/assets/Laurel-left.png
dist/assets/Laurel-right.png

Do not recreate the laurels.
Do not distort their aspect ratio.

### 12. FINAL CHECK
After making the changes:
- run the application
- check the page at the top and while scrolling
- verify the main navbar disappears when the scroll navbar appears
- verify no blank space remains where removed elements used to be
- verify all currency is ₹
- verify footer is completely gone
- verify title + Share/Save are one row
- verify reviews match the reference structure
- verify Photo Tour has multiple images for at least 2 rooms
- verify all amenity/feature SVGs are 24×24
- compare visually against all attached screenshots.

Fix any obvious alignment/spacing issues before finishing.