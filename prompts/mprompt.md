MASTER PROMPT 01 — PROJECT SETUP

We are building a desktop-only React frontend for a take-home assessment that
requires an original, high-fidelity recreation of this reference:

https://airbnb-clone-umber-two.vercel.app

The required experiences are:
1. Listing Page
2. Photo Tour
3. Lightbox / Photo Viewer

TECH STACK
- React + Vite
- JavaScript / JSX, NOT TypeScript
- Plain CSS initially
- No backend, database, authentication, Redux, or unnecessary dependencies

The assessment prioritizes visual fidelity, behavioral parity, accessibility,
animations/transitions, and an AI-assisted development workflow.

REFERENCE POLICY
Treat the reference as a black-box visual/behavioral specification.
We may inspect the rendered page with Chrome DevTools to measure dimensions,
styles, assets, accessibility attributes, and interactions.

DO NOT copy or lift:
- source code
- React components
- CSS files
- JavaScript bundles
- generated class names
- internal application logic

Implement the application independently from our observations.

PROJECT STRUCTURE
Create a clean structure along these lines:

src/
  components/
  pages/
  data/
  hooks/
  utils/
  App.jsx
  main.jsx
  index.css

public/
  images/

docs/
  reference-spec.md

prompts/
  development-prompts.md

Keep components focused and reusable. Separate property/photo data from UI
components so the same photo data can be used by the Listing Page, Photo Tour,
and Lightbox.

ARCHITECTURE
The application should conceptually support:

Listing Page
    ↓
Photo Tour
    ↓
Lightbox

The Lightbox should maintain the selected photo/index and later support
previous/next navigation and keyboard controls.

Do not add routing or state-management libraries unless they are genuinely
needed.

DEVELOPMENT APPROACH
We will build incrementally rather than generating the entire application at
once:

1. Project setup
2. Listing Page
3. Photo Tour
4. Lightbox
5. Accessibility and keyboard navigation
6. Hover states and animations
7. Visual QA against the reference
8. Final cleanup/documentation

CURRENT TASK — SCAFFOLD ONLY

For this task:

1. Initialize the React/Vite JavaScript project if necessary.
2. Create the directory structure above.
3. Create `public/images/`.
4. Create an initial `docs/reference-spec.md` for measured reference
   observations.
5. Create `prompts/development-prompts.md`.
6. Make the application run successfully with a minimal App.jsx.
7. Do NOT implement the Airbnb UI yet.
8. Do NOT invent placeholder designs or interactions.
9. Do NOT install unnecessary packages.

After completion, report:
- project structure
- dependencies installed
- commands to run the app
- any assumptions made

Stop after scaffolding and wait for the next task.