# Mohammed Aimman Portfolio - Implementation Plan

## Goal
Create a professional multi-page portfolio with glassmorphism design and AI background.

---

## Phase 1 - COMPLETED

### 1. Skills Section Update
- [x] Changed title from "Skills" to "TECHSTACK"
- [x] Added subheader "Skills and Technologies"
- [x] Duplicated skill boxes (11 → 22) for seamless marquee loop

### 2. AI Background Image
- [x] Added abstract AI brain image from Unsplash
- [x] Applied 85% dark overlay
- [x] Updated color scheme for dark background

### 3. Split Screen Layout (Removed in Phase 2)
- [x] Visual side (40% left) with floating shapes & particles
- [x] Content side (60% right) with all sections
- [x] Hero section remains full-width

### 4. Dot Navigation (Removed in Phase 2)
- [x] Fixed dots on right side of screen
- [x] Labels appear on hover
- [x] Active state highlights current section

### 5. Floating Shapes & Particles Animation (Removed in Phase 2)
- [x] 6 floating shapes with gradient colors
- [x] 8 pulsing particles

### 6. Responsive Design
- [x] Visual side hidden on mobile
- [x] Dot navigation hidden on mobile

---

## Phase 2 - COMPLETED

### 1. Multi-Page Structure
- [x] Created `index.html` - Home page (hero + quick overview + skills marquee)
- [x] Created `about.html` - About page (bio, education, skills, certifications)
- [x] Created `projects.html` - Projects page (all projects with details)
- [x] Created `experience.html` - Experience page (work history with expanded FDE details)
- [x] Created `contact.html` - Contact page (contact info + CTA)

### 2. Layout Redesign
- [x] Removed split-screen layout
- [x] Centered all content sections
- [x] Removed visual side (floating shapes)
- [x] Removed dot navigation
- [x] Full-width centered layout

### 3. Glassmorphism Cards
- [x] Semi-transparent background (`rgba(255, 255, 255, 0.08)`)
- [x] Backdrop blur effect (`backdrop-filter: blur(15px)`)
- [x] Subtle border with light glow
- [x] White/light text on cards
- [x] Hover: increased opacity, subtle glow

### 4. Navigation Update
- [x] Top navbar with page links
- [x] Active state for current page
- [x] Mobile hamburger menu
- [x] Consistent across all pages

### 5. Experience Section Enhancement
- [x] Expanded FDE role at TinyMagiq with 6 responsibilities
- [x] Added technologies used for each role
- [x] Added icons for each experience

### 6. Card Hover Effects
- [x] Scale up slightly on hover (translateY -5px)
- [x] Glow effect matching accent colors
- [x] Smooth shadow transition
- [x] Border color change to accent

---

## Phase 3 - FUTURE

### Performance
- [ ] Lazy load background image
- [ ] Optimize animations for reduced motion preferences

### Features
- [ ] Add scroll progress indicator
- [ ] Add back-to-top button
- [ ] Add project modal/lightbox for details

### Content
- [ ] Add more project details
- [ ] Add blog section
- [ ] Add testimonials section

---

## File Structure (Current)

```
portfolio/
├── index.html          - Home page (hero + overview + skills marquee)
├── about.html          - About page (bio, education, skills, certs)
├── projects.html       - Projects page (3 projects)
├── experience.html     - Experience page (FDE + Internship)
├── contact.html        - Contact page (info + CTA)
├── css/
│   └── style.css       - Glassmorphism styles, responsive design
├── js/
│   └── main.js         - Mobile menu, scroll effects
├── assets/
│   └── (empty)
├── todo.md             - This file
└── plans/
    └── REQUIREMENTS.md - Project documentation
```

---

## Key Design Decisions

| Decision | Phase 1 | Phase 2 |
|----------|---------|---------|
| Layout | Split screen (40/60) | Full-width centered |
| Navigation | Dot nav (right side) | Top navbar |
| Cards | Light background | Glassmorphism |
| Structure | Single page | Multi-page |
| Animations | Floating shapes | Card hover effects |

---

## Color Palette

| Variable | Value | Usage |
|----------|-------|-------|
| --accent-primary | #e07a5f | Coral - highlights, buttons |
| --accent-secondary | #81b29a | Sage - secondary elements |
| --accent-tertiary | #f2cc8f | Gold - accents |
| --text-primary | #ffffff | Main text (on dark) |
| --glass-bg | rgba(255, 255, 255, 0.08) | Glassmorphism cards |
| --glass-border | rgba(255, 255, 255, 0.15) | Glass borders |
| --glass-hover | rgba(255, 255, 255, 0.15) | Card hover state |

---

## Notes

- Phase 2 successfully converted single-page to multi-page portfolio
- Glassmorphism cards blend seamlessly with AI background
- Navigation is consistent top navbar across all pages
- Each page has its own HTML file for better SEO and organization
- FDE role expanded with 6 key responsibilities and technologies used
- Card hover effects include glow, scale, and border color change
