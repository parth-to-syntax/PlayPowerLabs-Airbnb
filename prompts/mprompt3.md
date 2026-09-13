MASTER PROMPT 03 — PHOTO TOUR, LIGHTBOX & INTERACTION POLISH

Continue from the existing Listing Page implementation. Now implement the remaining
required experiences from the reference:

1. Photo Tour
2. Lightbox / Photo Viewer
3. Keyboard navigation and accessibility
4. Hover states, transitions and interaction polish

IMPORTANT:
Continue using our own React/CSS implementation. Do not copy source code, CSS,
components, generated class names, or JavaScript from the reference.

--------------------------------------------------
PHOTO TOUR
--------------------------------------------------

Clicking either:
- the hero image
- "Show all photos"

must open the Photo Tour.

Recreate the observed Photo Tour layout, spacing, typography, thumbnails and
navigation from the reference.

The observed thumbnail size is approximately:
111.5 × 105px

The Photo Tour should:
- display the complete photo collection
- preserve the correct photo ordering
- show photo titles/categories where present
- allow every gallery photo to be selected
- provide the appropriate back/close behavior
- preserve accessibility and keyboard navigation

--------------------------------------------------
LIGHTBOX
--------------------------------------------------

Clicking a photo inside the Photo Tour should open the Lightbox.

The Lightbox must:
- display the selected image prominently
- provide previous and next controls
- preserve the current photo index
- allow navigation through all photos
- provide the correct close behavior
- visually match the reference overlay, positioning and spacing

Keyboard behavior:
- Left Arrow → previous photo
- Right Arrow → next photo
- Escape → close Lightbox

When closing the Lightbox, return to the Photo Tour with the correct state.

--------------------------------------------------
ACCESSIBILITY
--------------------------------------------------

Use semantic HTML and accessible controls.

Ensure:
- buttons are keyboard-focusable
- images have meaningful alt text
- Photo Tour and Lightbox behave as dialogs
- focus is intentionally managed when opening/closing overlays
- keyboard navigation works without requiring a mouse
- focus is not lost or moved unexpectedly

Test the main interactive elements using Tab, Shift+Tab, Enter, Space,
Arrow keys and Escape.

--------------------------------------------------
INTERACTIONS & ANIMATIONS
--------------------------------------------------

Reproduce the reference's observed interaction behavior rather than inventing
generic animations.

Implement subtle:
- hover states
- button states
- image interaction states
- overlay transitions
- Photo Tour/Lightbox opening and closing transitions
- previous/next image transitions where appropriate

The reference search control has a very subtle shadow on hover. Avoid excessive
shadows, scaling or dramatic animations.

--------------------------------------------------
VISUAL QA
--------------------------------------------------

Test the application at 1440 × 900.

Compare:
REFERENCE → OUR IMPLEMENTATION

Check:
- dimensions
- spacing
- typography
- image cropping
- alignment
- borders/radius
- shadows
- overlay positioning
- navigation controls
- animations

Fix obvious discrepancies before finishing.

Do not redesign the reference or add functionality that is not required.

--------------------------------------------------
CODE QUALITY
--------------------------------------------------

Keep PhotoTour and Lightbox reasonably isolated as reusable components.

Keep photo data centralized in `src/data/`.

Avoid unnecessary dependencies and do not introduce a backend.

Update `docs/reference-spec.md` with any newly verified behavior or measurements.

Update `prompts/development-prompts.md` with this prompt.

At the end, report:
1. Components created/modified
2. Interaction behavior implemented
3. Accessibility behavior implemented
4. Any dependencies added
5. Remaining visual differences, if any

Do not add unrelated features.