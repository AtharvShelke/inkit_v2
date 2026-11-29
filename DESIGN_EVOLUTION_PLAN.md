# DESIGN EVOLUTION PLAN — INKIT V2

**Director:** Principal Product Designer / Creative Director  
**Benchmark:** Dayos · Apple · Google Cloud · Linear  
**Principle:** Elevate execution, preserve creative direction

---

## IMPLEMENTATION SEQUENCE

### PHASE 1 — DESIGN SYSTEM REFINEMENT

**Files:** `app/globals.css`, `lib/motion.ts`, `components/ui/*`

#### 1.1 Refined CSS Design Tokens
- Add semantic surface variables (`--surface-0`, `--surface-1`, `--surface-2`)
- Establish consistent corner radii tokens
- Refine gradient definitions
- Add custom cursor system styles
- Add marquee-mask edge-fade utility
- Improve hairline border consistency
- Add section-connector visual classes

#### 1.2 Typography System
- Establish responsive type scale via CSS custom properties
- Improve heading letter-spacing progression
- Add `max-w-prose` (65ch) control for body text
- Refine MonoLabel sizing hierarchy (10px section labels vs 9px meta labels)
- Improve section heading size contrast vs body

#### 1.3 Motion Token Expansion
- Add `curtainReveal` variant to animation library
- Add `staggerChildren` timing constants
- Refine easing curves

#### 1.4 Custom Cursor Component
- Create `CustomCursor` component that reads `data-cursor` attributes
- Animated circular cursor with label reveal
- Magnetic snap to interactive elements
- State variants: default, pointer, text, label states

#### 1.5 SpotlightCard Upgrade
- Increase spotlight radius and opacity
- Add subtle border highlight on hover that follows cursor
- Improve inner surface treatment

---

### PHASE 2 — NAVIGATION UPGRADE

**Files:** `components/layout/Navbar.tsx`

#### 2.1 Active Route Indicator
- Add `aria-current="page"` visual treatment
- Animated underline/dot on active route item

#### 2.2 Dropdown Redesign
- Two-column layout for `Our offerings` dropdown (5 primary + 5 secondary)
- Grouped with section headers
- Richer individual item treatment (icon, description, label)
- Smoother AnimatePresence transition (slide-down from underneath nav)
- Add keyboard navigation (Arrow keys through items)

#### 2.3 Nav Scroll State
- Improve scrolled state backdrop blur transition
- Refined border treatment at scrolled state

---

### PHASE 3 — HERO SECTION UPGRADE

**Files:** `components/home/HeroSection.tsx`, `components/home/HeroLinearDemo.tsx`

#### 3.1 Layout Rebalance
- Increase `HeroLinearDemo` container to `max-w-[480px]` at xl+ breakpoints
- Improve hero height so content doesn't clip at 1024px
- Add secondary ambient light beam behind the demo panel
- Improve pillar dock spacing on tablet

#### 3.2 HeroLinearDemo Visual Upgrade
- Add window chrome (title bar with traffic lights)
- Improve step indicator styling
- Add animated log stream output with better typography
- Improve metric badge design
- Add connection indicators between steps (animated line draw)
- Improve background of the demo panel

#### 3.3 Credential Strip Enhancement
- Improve 3-badge layout on mobile (vertical stack with better spacing)
- Add a fourth credential for `SAP Partner-Led Territories Qualified`

#### 3.4 Entrance Animation Refinement
- Stagger entrance timing from eyebrow → h1 → p → CTAs → credentials → demo → dock
- Keep existing GSAP blur-to-crisp pattern

---

### PHASE 4 — CREDIBILITY SECTION UPGRADE

**Files:** `components/home/CredibilitySection.tsx`

#### 4.1 Manifesto Typography
- Increase h2 scale to `clamp(2.4rem, 4.2vw, 3.8rem)` for stronger editorial presence
- Highlight keyword `"precision."` with accent colour

#### 4.2 Client Marquee
- Add visual weight variation (featured clients have slightly larger logos/cards)
- Improve logo plaque treatment (better shadows, more consistent sizing)
- Slow marquee speed slightly (from 38s to 44s)

#### 4.3 Stats Bento
- Rename badge from `"VERIFIED LIVE SITE TELEMETRY"` to `"COMPANY DATA"`
- Add micro-sparkline/icon to each stat card
- Improve progress bar glow effect
- Add subtle section transition connector above stats

---

### PHASE 5 — ECOSYSTEM EXPLORER UPGRADE

**Files:** `components/home/EcosystemExplorer.tsx`

#### 5.1 Category Tab Rail
- Replace static background with animated colour transition between active categories
- Animate accent dot position with `layoutId`
- Improve active tab visual: add left-edge accent bar

#### 5.2 Node Grid
- Increase node card height for better visual weight
- Add animated entry with staggered `y+opacity` per node (not just the grid container)
- Improve selected node state: larger glow, animated border highlight
- Add node count badge to each node card

#### 5.3 Detail Inspector Panel
- Increase ambient glow opacity to `0.22`
- Add a second ambient light source from the bottom-left
- Improve capability list with animated check-entry
- Add related service count or sub-capability badges

#### 5.4 Section Header
- Improve section heading to `clamp(2rem, 3.5vw, 3rem)`

---

### PHASE 6 — SERVICES PREVIEW UPGRADE

**Files:** `components/home/ServicesPreviewSection.tsx`

#### 6.1 Pillar List (Desktop Left)
- Increase min height per pillar button for better breathing room
- Add subtle left-edge separator line between pillar items
- Improve hover state to show a glimpse of the description text

#### 6.2 Detail Panel (Desktop Right)
- Improve the ambient radial gradient to be more directional (top-right to center)
- Add a background grid/dot texture in the detail panel at very low opacity
- Improve platform pill hover to show a brief description tooltip
- Add animated entry for benefits list items (staggered from left)

#### 6.3 Mobile Accordion
- Improve expanded panel with a visual accent line on the left
- Add smooth height animation (already using Framer Motion)

---

### PHASE 7 — PACKAGED SOLUTIONS UPGRADE

**Files:** `components/home/PackagedSolutionsSection.tsx`

#### 7.1 Package Selector
- Improve 6-selector layout: left column list with index numbers and animated active beam
- Add package badge (timeline indicator) prominently
- Improve selector active state clarity

#### 7.2 Detail Panel
- Reorganise layout: tagline prominent, then problem/solution narrative
- Improve metrics grid: larger numerals, cleaner labels
- Add workflow stage visualisation as a connected progress track (not just list)
- Add source URL as `"View Product →"` link

#### 7.3 Mobile Carousel
- Improve mobile package cards with a horizontal swipe carousel
- Add pagination dots with active state

---

### PHASE 8 — CASE STUDIES UPGRADE

**Files:** `components/home/CaseStudiesSection.tsx`

#### 8.1 Category Filter
- Add Framer Motion `layoutId` animated underline on selected category
- Improve filter tab typography

#### 8.2 Case Study Cards (Desktop Horizontal)
- Increase card width to `420px` minimum
- Add image treatment: overlay gradient, industry badge, region badge
- Improve card hover state: expand, reveal more content
- Add animated scroll progress bar at card bottom

#### 8.3 Card Content
- Show client name, industry, region, and category prominently
- Add first outcome as a highlighted metric

---

### PHASE 9 — CLIENT VOICES UPGRADE

**Files:** `components/home/ClientVoicesSection.tsx`

#### 9.1 Testimonial Typography
- Increase quote text to `clamp(1.1rem, 1.8vw, 1.35rem)`
- Constrain line-length to `max-w-[65ch]`
- Replace generic large quotation mark with a refined SVG quote mark

#### 9.2 Navigation
- Improve prev/next buttons to match MagneticButton styling
- Improve pagination indicator to animated progress bar

#### 9.3 Client Identity
- Add client role and company in a more prominent arrangement
- Improve logo display treatment

---

### PHASE 10 — METHODOLOGY UPGRADE

**Files:** `components/home/MethodologySection.tsx`

#### 10.1 Timeline Track
- Improve visual connection between stages (animated SVG connector line)
- Add animated particle travel between stages on selection
- Improve active stage indicator: larger dot, radial glow

#### 10.2 Stage Detail Panel
- Add animated entry from right for new stage
- Show activities as a progressive list (staggered reveal)
- Add enabling technology as chip/badge row
- Improve deliverable highlight

#### 10.3 Sticky Runway
- Align methodology sticky pattern with other sections

---

### PHASE 11 — INSIGHTS SECTION UPGRADE

**Files:** `components/home/InsightsSection.tsx`

#### 11.1 Tab Visual Differentiation
- Blogs, Press, Events tabs each get a subtle icon
- Active tab has animated background reveal (not just colour change)

#### 11.2 Content Cards
- Featured first article gets a larger composition (image on top, full-width)
- Secondary articles in a 2- or 3-column grid
- Add reading time / event date prominently
- Improve image treatment (aspect-ratio, overlay gradient)

---

### PHASE 12 — FINAL CTA UPGRADE

**Files:** `components/home/FinalCtaSection.tsx`

#### 12.1 Visual Centrepiece
- Add a dramatic ambient radial glow behind the CTA heading
- Add subtle geometric pattern in the background at very low opacity

#### 12.2 Delivery Pillars
- Increase pillar icon size and spacing
- Improve pillar card surface treatment

#### 12.3 Regional Hubs
- Replace plain text list with pill-style location badges

#### 12.4 CTA Buttons
- Increase primary CTA visual weight

---

### PHASE 13 — FOOTER UPGRADE

**Files:** `components/layout/Footer.tsx`

#### 13.1 Structure
- Add a substantial manifesto/tagline at the top of footer
- Organise into 4-column desktop layout: Company info + links + services + offices
- Add credential badge strip at the bottom

#### 13.2 Visual Treatment
- Use `--bg-midnight` as footer background, not pure obsidian
- Add a subtle top gradient separator

---

### PHASE 14 — CUSTOM CURSOR SYSTEM

**Files:** New `components/ui/CustomCursor.tsx`

- Render a circular cursor that replaces the default on desktop
- Reads `data-cursor` attributes on hovered elements
- Smooth magnetic following with spring physics
- Label variants: `GO`, `OPEN`, `VIEW`, `EXPLORE`, `VERIFY`, `TALK`, `INSPECT`, `DOWN`
- Scale up on interactive elements, scale down on text
- Hidden on touch devices

---

### PHASE 15 — INTERNAL PAGE IMPROVEMENTS

Preserving existing route structure, improve:

- **Services pages** (`/services`, `/services/[slug]`): Better hero, structured FAQs, related case study
- **Case study pages** (`/case-study`, `/case-study/[slug]`): Editorial layout, outcome highlights
- **About us** (`/about-us`): Timeline improvement, team section
- **Solutions** (`/solutions`, `/solutions/[slug]`): Product hero, feature detail
- **Contact** (`/contact-us`): Form visual improvement
- **Enquiry** (`/enquiry`): Multi-step wizard improvement
- **Insights/Blogs** (`/insights`, `/blogs`): Editorial catalog improvement

---

## IMPLEMENTATION ORDER

```
Phase 1  → Design system (globals.css, motion.ts) [Foundation]
Phase 14 → Custom cursor component [Quick win, high impact]
Phase 2  → Navigation [High visibility]
Phase 3  → Hero section [First impression]
Phase 4  → Credibility section
Phase 5  → Ecosystem Explorer
Phase 6  → Services Preview
Phase 7  → Packaged Solutions
Phase 8  → Case Studies
Phase 9  → Client Voices
Phase 10 → Methodology
Phase 11 → Insights
Phase 12 → Final CTA
Phase 13 → Footer
Phase 15 → Internal pages (parallel with above)
```

---

## SUCCESS CRITERIA

| Criterion | Target |
|-----------|--------|
| Zero layout regressions | All sections render at 390px, 768px, 1024px, 1440px |
| Zero TypeScript errors | `tsc --noEmit` passes |
| Zero lint errors | `eslint` passes |
| Production build succeeds | `next build` completes |
| Existing animations preserved | All ScrollTrigger runways functional |
| All links functional | No dead hrefs |
| Reduced-motion respected | All `useReducedMotionPref` guards intact |
| Existing CMS data intact | No data fabrication |
| Performance maintained | No unnecessary bundle additions |
