# Design System Document: Lumora Triad

## 1. Overview & Creative North Star

### Creative North Star: "The Human Laboratory"
This design system is built on the philosophy of **Human-Centric Engineering**. It is an editorial-first framework that treats digital interfaces like high-end physical galleries. We move beyond the "template" look by prioritizing vast whitespace, intentional asymmetry, and a surgical approach to typography. 

Unlike standard "flat" designs, this system utilizes tonal depth and layered surfaces to guide the user’s eye. It is designed to feel "built, not rendered"—evoking the same precision one feels when holding a piece of masterfully milled aluminum. We achieve this through the "breathing" layout: large, full-width sections where content is allowed to occupy only the space it needs, surrounded by a vacuum of intentional white space.

---

## 2. Colors

The palette is rooted in an ultra-refined grayscale, punctuated by a singular, high-energy "Precision Blue."

### The Tonal Palette
- **Background (`#fcf8fb`):** Our primary canvas. It is a "warm" white that feels more organic and premium than pure hex `#FFFFFF`.
- **Surface-Container-Low (`#f6f3f5`):** Used for large, secondary sections to create a soft distinction from the main background.
- **On-Surface (`#1b1b1d`):** A near-black for primary text, providing maximum legibility without the harshness of pure black.
- **Primary (`#0058bc`):** Our "Precision Blue," reserved for high-intent actions and critical brand moments.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. Boundaries must be defined solely through background color shifts. For example, a card using `surface-container-lowest` (#ffffff) should sit on a `surface-container-low` (#f6f3f5) background. The transition of tone *is* the border.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
- **Base Layer:** `surface`
- **Secondary Section:** `surface-container-low`
- **Component Layer (Cards/Modals):** `surface-container-lowest` (Pure White)

### Glass & Gradient Rule
To achieve a "Human-centric" feel, use **Glassmorphism** for navigation bars and floating elements. Use the `surface` color at 80% opacity with a `backdrop-filter: blur(20px)`. Main CTAs should utilize a subtle vertical gradient from `primary` to `primary_container` to provide a tactile, "clickable" soul.

---

## 3. Typography

The system uses **Inter** (as a high-performance alternative to San Francisco) to convey technical precision.

- **Display Scale (`display-lg` to `display-sm`):** Set with **tight tracking (-2% to -4%)** and heavy weights (Bold/Semi-Bold). These are for "hero" statements that command attention.
- **Headline & Title:** Used to anchor sections. These should feel authoritative but approachable.
- **Body (`body-lg` to `body-md`):** Set with generous line-height (1.5x) to ensure the "Human-centric" engineering theme translates to effortless reading.
- **Labels:** Smallest in scale, often capitalized with slightly increased tracking (+5%) to act as navigational "signposts."

**Hierarchy Note:** Brand identity is conveyed through the contrast between massive, tight headlines and airy, light-weight body copy.

---

## 4. Elevation & Depth

We reject traditional drop-shadows in favor of **Tonal Layering** and **Ambient Light**.

- **The Layering Principle:** Depth is achieved by stacking. A `surface-container-highest` element should only ever appear on a `surface-container-low` or `medium` base.
- **Ambient Shadows:** When a "floating" effect is required (e.g., a product card), shadows must be extra-diffused. 
  - *Spec:* `box-shadow: 0 20px 40px rgba(27, 27, 29, 0.04);`
  - The shadow color is a 4% opacity tint of the `on-surface` token, mimicking natural light.
- **The "Ghost Border" Fallback:** If a container requires a border for accessibility, use the `outline-variant` token at **15% opacity**. Never use 100% opaque borders.
- **Frosted Integration:** Use `backdrop-blur` on overlapping elements to allow the background imagery or colors to bleed through, making the layout feel integrated rather than "pasted on."

---

## 5. Components

### Buttons
- **Primary:** Pill-shaped (`full` roundedness), `primary` background, `on-primary` text. No border.
- **Secondary:** Pill-shaped, `outline-variant` (ghost border at 20%), `on-surface` text.
- **States:** On hover, the primary button should transition to `primary_container` with a subtle scale-up (1.02x).

### High-End Product Cards
- **Construction:** Use `surface-container-lowest` (#ffffff). 
- **Styling:** No borders. Large `xl` (3rem) or `lg` (2rem) corner radius. 
- **Layout:** Imagery should be the hero. Text is placed in the lower third with significant `8` (2.75rem) padding.

### Input Fields
- **Styling:** Minimalist. A simple `surface-container-high` background with `md` (1.5rem) roundedness. 
- **Focus State:** The background shifts to `surface` and a 1px "Ghost Border" of `primary` appears at 40% opacity.

### Navigation Bar
- **Construction:** Thin profile, `surface` background at 85% opacity with high blur. 
- **Structure:** Centered links with wide `10` (3.5rem) spacing between items.

---

## 6. Do’s and Don’ts

### Do
- **Do** use intentional asymmetry. Place a product mockup off-center to create visual tension and interest.
- **Do** use high-end photography with a focus on "Precision." Images should have a consistent color temperature (cool/neutral).
- **Do** maximize whitespace. If a section feels "done," add `20` (7rem) more spacing.

### Don’t
- **Don’t** use divider lines. Separate content using the `Spacing Scale` (12 or 16 units) or a subtle shift from `surface` to `surface-container-low`.
- **Don’t** use high-contrast shadows. If the shadow is clearly visible, it’s too dark. It should be felt, not seen.
- **Don’t** use standard 4px or 8px border-radii. Use the `lg` (2rem) and `xl` (3rem) scales to maintain the premium, Apple-inspired "squircle" feel.
- **Don’t** crowd the "Precision Blue." It is a surgical tool; using it too often diminishes its authority.