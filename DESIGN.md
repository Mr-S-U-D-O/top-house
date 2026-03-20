# Design System Document: The Welcoming Caregiver

## 1. Overview & Creative North Star
**Creative North Star: "The Heritage Garden Pavilion"**

This design system moves away from the sterile, rigid grids of modern travel booking engines to embrace a "Digital Editorial" experience. We are not just building a website; we are recreating the tactile, sensory experience of walking into a sun-drenched Matatiele manor.

The visual direction breaks the "template" look through **Intentional Asymmetry**—where images bleed off-canvas and typography scales are pushed to the extremes of elegance. We favor breathing room over density, and tonal depth over structural lines. By layering soft, earthy surfaces, we create a UI that feels "collected" rather than "constructed," mimicking the layered history of a family home established in 1998.

---

## 2. Colors & Surface Philosophy
The palette is a sophisticated interplay of deep sage greens (`primary`), warm terracotta/sunset tones (`tertiary`), and high-end neutrals.

### The "No-Line" Rule
To maintain the "Welcoming Caregiver" warmth, **1px solid borders are strictly prohibited for sectioning.** 
*   **The Technique:** Define boundaries solely through background color shifts. A `surface-container-low` section should sit directly against a `surface` background.
*   **The Goal:** This creates a seamless, "soft-focus" transition between content blocks, much like the fading light of a golden hour.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like heavy cotton paper or frosted glass.
*   **The Stacking Principle:** Place a `surface-container-lowest` card on top of a `surface-container-low` section. This provides a soft, natural lift that feels organic to the touch.
*   **Glass & Gradient Rule:** For floating navigation or modal overlays, use **Glassmorphism**. Apply `surface` colors at 80% opacity with a `20px` backdrop-blur. 
*   **Signature Textures:** Use subtle linear gradients for primary CTAs, transitioning from `primary` (#00301a) to `primary_container` (#04492a) at a 135-degree angle. This adds "soul" and depth that flat hex codes cannot achieve.

---

## 3. Typography: The Editorial Voice
Our typography pairing balances heritage with modern hospitality.

*   **The Serif (Noto Serif / Display & Headline):** Used for all high-level storytelling. It conveys the authority of a brand established in 1998. Use `display-lg` for hero statements with tight letter-spacing (-0.02em) to create an expensive, editorial feel.
*   **The Sans (Work Sans / Body & Label):** A clean, compassionate typeface that ensures legibility for travelers of all ages. 

**Typography Scale Highlights:**
- **Display LG (3.5rem):** Reserved for hero titles that evoke emotion (e.g., "Your Sanctuary in the Mountains").
- **Headline MD (1.75rem):** Used for section headers, always in `on_surface_variant` to soften the contrast.
- **Body LG (1rem):** The workhorse for storytelling. Use a generous line-height (1.6) to ensure the "breathable" garden feel remains consistent.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are too "tech-heavy" for a family-run B&B. We utilize **Ambient Light** principles.

*   **The Layering Principle:** Depth is achieved by stacking `surface-container` tiers (Lowest to Highest). The darker the container, the "deeper\" it sits in the page.
*   **Ambient Shadows:** If a card must float (e.g., a booking widget), use a shadow with a `40px` blur and `4%` opacity, tinted with the `on_surface` color. It should look like a soft glow, not a dark smudge.
*   **The Ghost Border Fallback:** If a border is required for accessibility (e.g., input fields), use `outline-variant` at **15% opacity**. Never use 100% opaque borders.

---

## 5. Components

### Buttons: The \"Soft Touch\"
*   **Primary:** `primary` background, `on_primary` text. Use `rounded-md` (0.75rem). No shadows; use a slight `primary_container` glow on hover.
*   **Tertiary (The \"Sunset\" Action):** Use `tertiary_container` for secondary calls to action. This introduces the warm orange/terracotta tones to guide the user's eye without the aggression of a standard \"warning\" color.

### Input Fields & Selectors
*   **Styling:** Use `surface_container_highest` for the background.
*   **Focus State:** Instead of a heavy border, use a 2px \"Ghost Border\" of `primary` at 40% opacity.
*   **Radii:** All inputs must follow the `md` (0.75rem) roundedness to maintain the \"soft\" brand archetype.

### Cards & Lists: The No-Divider Rule
*   **Rule:** Forbid the use of horizontal divider lines. 
*   **Implementation:** Separate list items or card content using **Vertical White Space** (using the `8` or `10` spacing scale) or a subtle background shift to `surface_container_low`. 
*   **Contextual Component (The \"Room Feature\" Chip):** Use `secondary_container` with `on_secondary_container` text. These should be `rounded-full` to mimic smooth river stones.

### Signature Component: The \"Golden Hour\" Hero
A full-bleed container using `surface_dim` background, featuring an asymmetrical layout where text is left-aligned and a high-quality \"golden hour\" image overlaps the container boundary onto the next section.

---

## 6. Do’s and Don'ts

### Do:
*   **DO** use imagery that feels warm and personal (e.g., steam rising from coffee).
*   **DO** use `surface-container` tiers to create hierarchy rather than lines.
*   **DO** allow for \"uncomfortable\" amounts of white space—it signals luxury and peace.
*   **DO** use the `tertiary` (Sunset Orange) sparingly for \"Loyalty\" or \"Special Offer\" moments.

### Don't:
*   **DON'T** use pure black (#000000) for text. Use `on_surface` (#1b1c1c) to keep the \"Caregiver\" tone soft.
*   **DON'T** use sharp corners (`none` or `sm`). Everything should feel rounded and safe to the touch.
*   **DON'T** use \"Standard\" Material Design shadows. They are too clinical for this brand.
*   **DON'T** use fast, \"snappy\" animations. Use ease-in-out transitions (300ms-500ms) to mimic a slow afternoon in the garden.
