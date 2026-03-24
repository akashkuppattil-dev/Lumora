# Design System Strategy: The Digital Curator

## 1. Overview & Creative North Star

The Creative North Star for this design system is **"The Digital Curator."** 

Unlike standard studio websites that feel like a "shop," this system treats the interface as a high-end editorial gallery. It is engineered for a digital studio that values precision, intelligence, and a design-first philosophy. We move beyond the "grid-of-boxes" by employing intentional white space, large-scale cinematic typography, and a "Tonal Layering" approach to depth. 

The experience must feel like a physical publication—heavy, high-quality, and premium. We break the template look through **Asymmetric Tension**: placing elements in a way that feels balanced but not perfectly centered, encouraging the eye to move through the content like an editorial spread.

---

## 2. Colors

Our palette is restrained, leaning on the interplay of light and shadow rather than pigment.

### The Palette
- **Backgrounds:** `surface` (#f9f9fb) and `surface_container_lowest` (#ffffff).
- **Primary Text:** `primary` (#030304) for maximum legibility and weight.
- **Accents:** `secondary` (#0058bc) for functional cues and `secondary_container` (#0070eb) for interactive moments.
- **Tonal Neutrals:** A range of grays from `surface_container` (#eeeef0) to `surface_dim` (#d9dadc) to define layout hierarchy.

### The "No-Line" Rule
**Borders are prohibited for sectioning.** To create visual boundaries, use background color shifts. A `surface_container_low` section sitting against a `surface` background creates a clear, sophisticated transition without the "cheap" feel of a 1px line.

### Surface Hierarchy & Nesting
Think of the UI as stacked sheets of fine paper. 
- Use `surface` for the global base.
- Use `surface_container_high` for nested content cards.
- Use `surface_container_highest` for interactive elements that need to feel "closer" to the user.

### Glass & Gradient Rule
For the sticky navbar and overlays, use **Glassmorphism**. Implement a background blur (15px–25px) combined with a semi-transparent `surface` color (80% opacity). Main CTAs should use a subtle vertical gradient from `primary` to `primary_container` to give buttons a "milled" metallic feel.

---

## 3. Typography

The typography scale is built on **Inter**, optimized for high-impact display.

- **Display (LG/MD):** These are your cinematic moments. Tighten the letter-spacing (tracking: -2% to -4%). These should be used for hero statements with minimal surrounding text to maximize impact.
- **Headlines:** Used for section entry points. They convey authority and an engineering-led mindset.
- **Body (MD):** The "Workhorse." We keep paragraph density low. If a paragraph exceeds 4 lines, it should be broken up or moved into a secondary column to maintain the editorial "breathing room."
- **Labels:** Small, all-caps, or high-contrast labels (using `label-md`) are used for metadata or category tagging, acting as the "fine print" of a luxury brand.

---

## 4. Elevation & Depth

We reject the "drop shadow" of the 2010s. Depth is achieved through light and layering.

### The Layering Principle
Stack tiers to create natural lift. Place a `surface_container_lowest` (#ffffff) card on a `surface_container_low` (#f3f3f5) background. This creates a "soft lift" that is felt rather than seen.

### Ambient Shadows
When an element must float (e.g., a modal or a floating menu), use **Ambient Shadows**:
- **Color:** A 4% opacity tint of `on_surface` (#1a1c1d).
- **Blur:** Extremely large (40px–60px).
- **Offset:** No Y-offset; the shadow should glow uniformly to mimic a light source directly in front of the screen.

### The "Ghost Border" Fallback
If contrast is required for accessibility, use a **Ghost Border**: `outline_variant` at 15% opacity. It should be nearly invisible, only appearing as a slight sharpening of the edge.

---

## 5. Components

### Buttons
- **Primary:** Solid `primary` (#030304) with `on_primary` (#ffffff) text. Roundedness: `full`. Padding: `1rem 2rem`.
- **Secondary:** `surface_container_lowest` (#ffffff) with a `px` Ghost Border and `primary` text.
- **Tertiary:** No background. `secondary` (#0058bc) text with a "chevron-right" icon.

### Input Fields
Inputs should be "Minimalist Underlines" or "Soft Troughs." Use `surface_container_high` as the background with a `none` border, and a bottom-only border of `primary` when focused.

### Cards & Lists
**Strictly forbid divider lines.** 
- Separate list items using the `spacing scale` (level `4` or `5`).
- Use `surface_container_low` for the "hover" state of a list item rather than a border.
- Cards should use `xl` (1.5rem) roundedness to feel modern and friendly yet architectural.

### Sticky Navbar
The navbar must be transparent with a `backdrop-filter: blur(20px)`. It should feel like a pane of glass sliding over the content. Use `surface_container_lowest` at 70% opacity.

---

## 6. Do's and Don'ts

### Do:
- **Use "White Space" as a Component:** Treat empty space as an intentional design element to frame content.
- **Embrace Asymmetry:** Align a headline to the left and the body text to a secondary grid column on the right.
- **Micro-interactions:** Use slow, ease-in-out transitions (300ms+) for a "cinematic" feel.

### Don't:
- **Don't use 100% Black for shadows:** It looks "dirty." Always use a tinted gray or a very low-opacity `on_surface`.
- **Don't use "loud" animations:** Avoid bouncy or "pop-in" effects. Stick to fades and subtle vertical slides.
- **Don't crowd the grid:** If you have four items, consider a 2x2 grid with large gutters rather than a cramped 4-column row.
- **No 1px Dividers:** Never use a line to separate content sections; use a background color step (e.g., `#FFFFFF` to `#F5F5F7`).