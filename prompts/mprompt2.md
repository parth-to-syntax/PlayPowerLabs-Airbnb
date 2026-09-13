MASTER PROMPT 02 — LISTING PAGE IMPLEMENTATION

Now implement the desktop Listing Page based on the reverse-engineered reference
and the requirements documented in `docs/reference-spec.md`.

REFERENCE:
https://airbnb-clone-umber-two.vercel.app

IMPORTANT:
Treat the reference as a black-box visual specification. Do not copy its source
code, CSS, generated class names, React components, or JavaScript implementation.
Write our own React/CSS implementation based on observed behavior and measurements.

GOAL:
Recreate the visible Listing Page as accurately as possible at a 1440 × 900
desktop viewport.

REFERENCE MEASUREMENTS ALREADY OBSERVED:
- Main content width: 1120px
- Gallery width: 1120px
- Gallery height: 494px
- Hero image: 560 × 494px
- Secondary gallery images: approximately 273 × 242px
- Gallery gap: 8px
- Gallery border radius: 12px

TYPOGRAPHY:
Use this observed font stack:

"Airbnb Cereal VF", Circular, -apple-system, "system-ui", Roboto,
"Helvetica Neue", sans-serif

Observed sizes:
- Property heading: 26px
- Property subheading: 22px
- Smaller informational/tag text: 16px
- Pricing text: 22px

Do not apply these sizes globally. Use them only where they match the
corresponding reference elements.

PAGE STRUCTURE:
Implement the Listing Page with clearly separated components where appropriate,
including:

- Header / navigation
- Search bar
- Property heading section
- Share button
- Save button
- Hero photo gallery
- Property information/content
- Booking card/sidebar
- Remaining visible property sections required by the reference

Use semantic HTML and accessible interactive elements.

HEADER:
Recreate the observed Airbnb-style header including:
- logo
- search control
- location/search option
- date option
- guest option
- search button
- host/navigation controls

The search control has a subtle shadow/visual change on hover. Keep the effect
close to the reference rather than using exaggerated shadows.

PROPERTY HEADER:
Recreate:
- exact observed property title
- Share control
- Save control
- spacing and alignment

Use real `<button>` elements for interactive controls.

PHOTO GALLERY:
Implement the observed desktop gallery layout.

Requirements:
- 1120px overall width
- 494px overall height
- 560px × 494px hero area
- approximately 273px × 242px secondary images
- 8px gaps
- 12px rounded outer corners
- images should crop/render consistently with the reference
- maintain the correct image ordering

Use the image assets available in `public/images/`.
Do not invent unrelated property images.

Each gallery image should be an accessible interactive element because the
reference allows the hero/gallery images to lead into the Photo Tour.

IMPORTANT:
Do NOT implement the Photo Tour or Lightbox yet.
For now, create the correct clickable hooks/callback structure so these
interactions can be connected in the next phase.

For example, clicking the hero image or "Show all photos" can call a placeholder
handler or state callback, but do not build the overlay yet.

CONTENT:
Recreate the visible property information below the gallery based on the
reference:
- property/location information
- rating/review information
- description
- amenities/details
- host information
- booking card and pricing area
- other sections visible in the reference

Do not invent functionality that is not required.

LAYOUT:
Use a centered 1120px desktop content container.

Preserve the reference's:
- spacing
- alignment
- typography
- borders
- shadows
- rounded corners
- column widths
- vertical rhythm

Avoid generic Airbnb styling based on memory. Use the reference and
`reference-spec.md` as the source of truth.

RESPONSIVENESS:
Desktop is the required target. Do not spend development time implementing a
mobile layout.

ACCESSIBILITY:
Use semantic HTML and ensure:
- buttons are keyboard-focusable
- images have meaningful alt text
- interactive gallery images are accessible
- visible focus states are not removed
- heading hierarchy is sensible

CODE QUALITY:
- Keep components reasonably small and focused.
- Keep property/photo data in `src/data/`.
- Do not duplicate photo metadata across components.
- Avoid unnecessary dependencies.
- Avoid giant App.jsx files.
- Do not modify unrelated configuration.
- Keep CSS readable and maintainable.

VISUAL VALIDATION:
After implementation, run the application and inspect it at 1440 × 900.

Compare our Listing Page against the reference and fix obvious discrepancies
in:
- overall width
- gallery dimensions
- spacing
- typography
- image cropping
- alignment
- buttons
- shadows
- borders
- colors

Do not move on to Photo Tour or Lightbox.

FINAL RESPONSE:
After completing the task, report:
1. Components created/modified
2. Data files created/modified
3. CSS files created/modified
4. Any dependencies added
5. Any assumptions made
6. Any known visual differences that still need refinement

Stop after the Listing Page is implemented and verified.