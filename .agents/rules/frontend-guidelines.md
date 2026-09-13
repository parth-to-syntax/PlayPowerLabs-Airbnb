# Frontend Development & Visual QA Guidelines

## Code Quality Standards
- Component isolation: Keep components small, focused, and single-purpose.
- Decoupled Data: Separate presentation components from static or dynamic data models.
- CSS Styling: Use vanilla CSS variables and modular component stylesheets. Avoid ad-hoc utility clutter.

## Visual & Behavioral Parity
- Precision layout: Match main container widths (`1120px`), gallery dimensions (`560x494` hero, `272x243` secondary grid), and gap spacing (`8px`).
- Micro-interactions: Implement subtle focus states, hover scales (`1.015-1.03`), and transition curves.

## Accessibility Requirements
- Semantic HTML: Use `<header>`, `<main>`, `<section>`, `<aside>`, `<figure>`, `<footer>`, and `<button>`.
- Accessible Overlays: Dialogs (`PhotoTour`, `Lightbox`) must use `role="dialog"`, `aria-modal="true"`, and focus management.
- Keyboard Support: Ensure full keyboard navigation (`Tab`, `Shift+Tab`, `ArrowLeft`, `ArrowRight`, `Escape`).
