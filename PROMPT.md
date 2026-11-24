# INK IT SOLUTIONS — Immersive Continuity, Hero Objects and Scroll Choreography

## CONTEXT

The site (Next.js App Router, TypeScript, Tailwind, GSAP + ScrollTrigger, React Three Fiber, Lenis, Framer Motion) already has its structure and real content from inkitsolutions.com.au. Do NOT rewrite content, routes, CMS or the enquiry form. This pass changes only the visual environment, the hero, scroll behaviour and motion.

Inspect the repo first, then fix what is below. Reuse existing components where possible.

### Problems visible in the current build
1. The hero 3D canvas is a visible rectangle with a different black from the page; there is a hard seam around it.
2. The hero objects (plain grey-white boxes with tiny dark pegs) look flat, generic and unlit. There is no depth, atmosphere or story.
3. Every section sits on the same flat dark fill. Nothing connects the hero to the stats, ecosystem, services, accelerators, case studies, testimonials, process, insights, final CTA and footer.
4. Sections simply stack. Scrolling does not reveal or transition anything.
5. Typography appears statically; there is no kinetic type or load-in choreography.

---

## 1. ONE CONTINUOUS ENVIRONMENT (replaces per-section backgrounds)

Build a **single fixed, full-viewport environment layer** (one R3F canvas or a canvas plus CSS layers) that sits behind the entire site and **never unmounts between sections**. Sections have transparent backgrounds. No section may paint its own solid background.

- The environment is driven by a **global scroll progress value (0 to 1)** from Lenis. It transitions continuously: camera position, fog colour, light colour, and background gradient all interpolate along the scroll. No hard cuts.
- Colour journey (midnight black, deep navy, electric cyan, controlled teal, faint atmospheric green), keyed to scroll:
  - Hero: black-navy with a cyan rim light and a faint green horizon glow.
  - Stats and ecosystem: deeper navy, cooler cyan.
  - Services and accelerators: teal-leaning.
  - Case studies and testimonials: darker, warmer-neutral for readability.
  - Process and insights: navy returning toward black.
  - Final CTA and footer: a curved glowing horizon arc rising from the bottom, resolving into the footer.
- Every transition between two colour states must interpolate over at least 600px of scroll, so no visible band or seam exists between sections.
- Remove every hard-edged canvas boundary. The hero canvas must be the same environment layer, not a separate box.

## 2. VOLUMETRIC DEPTH

Make the background feel like real space with air in it, not a flat veil:

- Layered volumetric fog or light shafts (raymarched or stacked soft sprites with depth fade), subtly lit by the cyan and teal key lights.
- Three to four **depth layers** of particles and dust at different distances, with different parallax speeds (far: slow and tiny, near: fast, blurred, larger).
- **Depth of field:** near and far elements are softly blurred (bokeh post-processing in R3F, or blur-by-depth in CSS for non-3D layers). The focal plane shifts with scroll to whatever the current section is about.
- Soft bloom on emissive edges, subtle film grain, a gentle vignette, and light chromatic aberration at the edges only.
- A few distant celestial elements (a curved planet horizon, faint constellations) that drift on the slowest layer, echoing the AXYOM reference's glowing arcs.
- Keep contrast high enough that all text remains readable at all times (WCAG AA). Add soft local darkening behind dense text if needed.

## 3. NEW HERO: DIFFERENT IMMERSIVE OBJECTS

Replace the white boxes. Design the hero as a **lit architectural scene with scale and story**, in the AXYOM spirit (physical, premium, dramatic lighting) but representing Ink IT's world:

- A central **monolithic architecture of enterprise platforms**: tall, finely detailed forms with stepped terraces, bridges and thin glowing conduits connecting them. Use realistic materials (brushed dark metal, frosted glass, matte ceramic) with real PBR lighting, not flat grey.
- Five visible **platform masses** that represent Customer Experience, Enterprise Management, People and Workforce, Procurement and Supply Chain, and Data/AI/Integration. Each has its own edge-light colour (cyan, teal, soft green) and a faint label that appears on hover.
- **Data flow:** animated light pulses travelling along the conduits between platforms.
- Floating secondary elements around the structure: thin orbital rings, small satellite modules, drifting fragments that catch the light, with a dusty light shaft cutting through the scene.
- A reflective dark floor or an atmospheric horizon below, so the object sits in a space, not in a void.
- No mascot, no character figures, no cartoon elements, no plain primitive cubes.
- Interactions: cursor-responsive camera (small, eased parallax), hover glow on platforms, scroll-driven camera dolly: as the user scrolls out of the hero, the camera pulls through or around the structure and the environment shifts to the next colour state.
- Provide a lightweight fallback (pre-rendered layered image or CSS/SVG parallax with the same composition) for no-WebGL and low-power devices.

Keep the existing headline and CTAs. Reposition them so the headline overlaps the scene's depth layers (some letters pass in front of or behind particles) rather than sitting on a flat black field.

## 4. SCROLL-CHOREOGRAPHED REVEAL (each scroll reveals the next section)

Use Lenis for smooth scroll and GSAP ScrollTrigger for choreography.

- Treat the homepage as a **sequence of chapters**. The scroll feels guided: each section is revealed by a transition tied to scroll, never just appearing in the document flow.
- Use **pinning** for key chapters (hero, stats, ecosystem explorer, process). While pinned, scroll progress drives the animation inside the chapter, then releases into the next.
- Between chapters, use **transition moments**: the environment camera moves, colours interpolate, outgoing content parallaxes away and fades while incoming content masks in. Chapters overlap slightly, so there is no empty gap.
- Optional on desktop: soft scroll snapping to chapter starts, disabled while a user is actively scrolling fast and always disabled on touch and reduced-motion.
- Show a minimal **scroll progress indicator** (thin line plus mono chapter label like `(02 / 10)`) at the side.

### Per-chapter reveal behaviour
- **Hero:** loader fades into the scene; scene is built in with a camera push-in; headline reveals (below); stats of credibility appear as the user scrolls.
- **Stats (300, 30+, 45, 50+):** numerals count up as they enter focus; thin cyan lines draw beneath them; the environment shifts cooler.
- **SAP ecosystem explorer:** pinned; nodes materialise one category at a time on scroll; selecting a node animates the detail panel in.
- **Services:** pinned or horizontally scrubbed; each service expands in full-width as it takes focus, with the previous one receding in depth.
- **Packaged accelerators (HR Imprint, etc.):** workflow diagrams draw themselves on scroll.
- **Case studies:** cards or images unmask and parallax at different speeds; hover pushes depth.
- **Testimonials:** horizontal scrub with depth separation between active and inactive quotes.
- **Process:** pinned, connected geometric structure lights up step by step with scroll.
- **Insights, final CTA, footer:** staggered reveals ending in the curved horizon.

## 5. KINETIC TYPOGRAPHY

Build a reusable `<KineticText>` system (SplitText-style: split by line, word, character):

- **Headlines:** lines masked and rising in (overflow hidden, translateY with a stagger), with a subtle letter-spacing or blur settle. The gradient on the final words of the headline (white to muted blue-grey) animates across on load.
- **Scroll-linked type:** large section titles scrub with scroll (words brighten from dim to full as they pass the focal line; selected words get a cyan accent).
- **Parallax type:** oversized outlined or faint background words move at different speeds from the foreground copy.
- **Numerals:** count-up with tabular figures, no layout jitter.
- **Mono labels** `(LIKE THIS)`: type-on or fade-and-slide with a small stagger.
- Hover: link and CTA text swaps with a rolling-text effect; magnetic CTAs.
- All text is rendered as real DOM text (SEO and accessibility). Split text must keep an `aria-label` on the parent and hide the split spans from screen readers. Prevent layout shift.

## 6. PARALLAX AND PREMIUM EFFECTS

- Multi-speed parallax on images, particles and type (3 to 5 speed tiers).
- Image reveals: clip-path or mask wipes with a slight scale-down settle, and subtle image parallax inside frames.
- Section-exit effects: outgoing content gently scales down, fades and blurs as the next one takes over.
- Custom cursor on desktop: small ring that grows and shows a label on interactive elements; hidden on touch.
- Magnetic buttons, soft glow-follow on hover, thin animated border draws on CTAs.
- Light sweeps across headings and thin separators, drawn on scroll.
- Smooth page transitions between routes (shared environment layer persists, content crossfades and masks).
- Inner pages (services, case studies, about, CoE, media) must share the **same persistent environment** with their own colour state, not a flat background.

## 7. PERFORMANCE, ACCESSIBILITY, RESPONSIVENESS

- One WebGL canvas for the whole site. Lazy-load via dynamic import after first paint. Cap DPR (about 1.5 on desktop, 1 on mobile), pause rendering when the tab is hidden or the scene is off-screen, and use instancing, compressed textures (KTX2/Draco) and baked lighting where possible.
- Detect GPU tier; on low-power devices reduce particle count, disable volumetrics and DOF, and use the CSS/SVG fallback.
- `prefers-reduced-motion`: disable pinning, scroll-snap, kinetic type, parallax and camera movement. Keep static, readable content and simple fades.
- Keyboard accessible. Focus states visible. No content hidden behind animation. Content must be readable with JS animations failing.
- No layout shift, no blocking intro (loader at most 2.5s), no scroll-jacking that traps users. Always allow free scrolling.
- Mobile: simplified choreography (no pinning-heavy chapters), the same continuous colour journey, touch-friendly ecosystem explorer.
- Target: smooth 60fps on mid-range laptops, good Core Web Vitals.

## 8. DELIVERY ORDER

1. Audit the current environment, hero canvas and section backgrounds; list every place a solid or section-specific background exists.
2. Build the persistent environment layer with scroll-driven colour and camera state; remove all section backgrounds and the hero canvas seam.
3. Add volumetric fog, depth layers, DOF, bloom and grain.
4. Build the new hero scene and its fallback.
5. Wire the chapter choreography (pinning, transitions, reveals) section by section.
6. Add `<KineticText>` and apply it across the site.
7. Add parallax, masks, cursor, magnetic and page transitions.
8. Extend the persistent environment to inner pages.
9. QA: scroll through the whole homepage at desktop, tablet and mobile; check for seams, colour jumps, dead zones, jank, text legibility, reduced-motion mode, no-WebGL mode, console errors, and production build.

## DEFINITION OF DONE
- Scrolling from the first pixel to the footer feels like one continuous journey through one connected space, with no visible section boundaries or colour jumps.
- The hero shows a lit, detailed, dimensional architecture with atmosphere, not floating boxes in a void.
- Every section is revealed by scroll with animated element load-in and kinetic typography.
- Depth is visible everywhere: fog, particle layers, parallax and depth of field.
- Text stays readable, the site stays fast, and it degrades gracefully on weak devices and with reduced motion.