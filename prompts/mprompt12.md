Make these precise corrections to the EXISTING property details page. Use the attached screenshot as the visual reference and preserve all existing functionality.

### MAIN NAVBAR

The main navbar must have:
- Full-width outer navbar.
- One centered inner container approximately 1310px × 88px.

LEFT SECTION:
- Airbnb logo: approximately 103 × 32px.

CENTER SEARCH:
- Search container: approximately 386 × 46px.
- It contains exactly 3 sections:
  1. Anywhere
  2. Anytime
  3. Add guests
- Each section should have the same Airbnb-style dividers/alignment.
- Anywhere image/icon: approximately 48 × 48px.
- Anytime text width approximately 56px.
- Add guests text width approximately 73px.
- Search button/icon container: 32 × 32px.

RIGHT SECTION:
- Approximately 221 × 44px total.
- Become a host: approximately 125px wide.
- Globe button: 40 × 40px.
- Menu/profile/settings control: 40 × 40px.

Do not use transform/scale/browser zoom to achieve these dimensions. Use actual CSS sizing and spacing.

### PROPERTY HEADER

The property title must appear ABOVE the gallery and remain on ONE LINE.

Current demo contains this metadata line:
"4.98 • 128 reviews • Superhost • Malibu, California, United States"

REMOVE THAT ENTIRE METADATA DIV.

Do not replace it with another metadata row.

The structure should be:

Property title
Share / Save
Gallery

Match the screenshot's spacing and alignment.

### SHARE / SAVE

- Share SVG: 16 × 16px.
- Save SVG: 16 × 16px.
- Share text approximately 37 × 16px.
- Save text approximately 30 × 16px.
- Keep the icons and text horizontally aligned.

### SCROLLING SECONDARY NAVBAR

Keep the separate sticky section navbar discussed previously:

Photos | Amenities | Reviews | Location     price + rating + Reserve

Behavior:
- At the top of the page: show ONLY the main Airbnb navbar.
- After scrolling: hide the main Airbnb navbar completely.
- Show ONLY the secondary sticky navbar.
- The two navbars must never be visible together.
- Secondary navbar must stretch across the full viewport width.

### IMPORTANT

Use the attached screenshot as the visual source of truth for the main navbar and title/gallery header.

Do not redesign unrelated components.
Do not remove existing functionality.
Do not change the gallery behavior.
Do not introduce a second metadata line.
Verify the result at approximately 1440 × 900.