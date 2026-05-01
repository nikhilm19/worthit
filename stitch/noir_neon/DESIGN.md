```markdown
# Design System Specification: Cinematic Minimalist Noir

## 1. Overview & Creative North Star
**Creative North Star: "The Popcorn Prophet"**

This design system is engineered to disappear, leaving only the content and the intent of the user. It rejects the "app-like" clutter of traditional streaming platforms in favor of a high-end editorial experience. Inspired by the stark contrasts of film noir and the functional precision of Swiss modernism, "The Popcorn Prophet" utilizes deep blacks and high-contrast typography to create a sense of infinite depth.

To break the "template" look, designers must embrace **Intentional Asymmetry**. Hero elements should not always be centered; use the `24` (8.5rem) spacing token to create vast voids of negative space that force the eye toward the "Watch" or "Skip" actions. Overlap typography onto imagery using semi-transparent `surface_container` layers to create a 3D cinematic space.

---

## 2. Colors & Surface Philosophy

The palette is anchored in `#050505`, but the "soul" of the system lives in the interaction between the vibrant action colors and the charcoal hierarchy.

### The "No-Line" Rule
**Strict Mandate:** 1px solid borders for sectioning are prohibited. 
Structure must be defined through background shifts. To separate a navigation bar from a hero section, transition from `surface` (#131313) to `surface_container_low` (#1c1b1b). Use the "void" of the background to define the edges of your content.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of light-absorbing materials:
- **Base Layer:** `surface` (#131313) for the main canvas.
- **Deep Inset:** `surface_container_lowest` (#0e0e0e) for secondary metadata or "Skip" zones.
- **Elevated Content:** `surface_container_high` (#2a2a2a) for active cards or modals.

### The "Glass & Gradient" Rule
Standard flat buttons are insufficient for a premium feel. 
- **Main CTAs:** Use a subtle linear gradient from `primary_container` (#00f63e) to `surface_tint` (#00e639) to provide a "lit from within" neon glow.
- **Floating Elements:** Apply `backdrop-blur: 20px` to `surface_container` colors at 70% opacity. This "butter-glazed" effect allows the cinematic posters underneath to bleed through softly, grounding the UI in the content.

---

## 3. Typography: The Bold Editorial

We use **Inter** (or Geist) not as a utility, but as a brand signature. 

- **Display (display-lg/md):** Reserved for film titles. These should be tracked slightly tighter (-0.02em) to feel like a movie poster header.
- **Headline (headline-lg):** Used for stark, opinionated statements. 
- **Body (body-md):** Always `on_surface` (#e5e2e1). Never use pure white for long-form text; it causes "halo" eye strain on deep black backgrounds.
- **Labels (label-md):** Set in uppercase with increased letter-spacing (+0.05em) for a technical, "data-entry" cinematic aesthetic.

The typographic hierarchy is the primary driver of the brand. Large `display-lg` titles should often sit in close proximity to small `label-sm` metadata to create a "Big/Small" tension that feels sophisticated and custom.

---

## 4. Elevation & Depth

### Tonal Layering
Avoid shadows where possible. Instead, achieve lift by placing a `surface_container_high` card against a `surface` background. The subtle shift from `#131313` to `#2a2a2a` provides a "natural" lift that feels expensive and architectural.

### Ambient Shadows
If a floating element (like a context menu) requires a shadow, use:
- **Blur:** 40px - 60px.
- **Opacity:** 8%.
- **Tint:** Use a dark green-tinted black for "Watch" contexts or a dark red-tinted black for "Skip" contexts to reinforce the tonal atmosphere.

### The "Ghost Border" Fallback
If accessibility requires a border, use `outline_variant` (#474747) at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### The Action Pair (Watch & Skip)
- **Primary Action (Watch):** Background: `primary_container` (#00f63e). Text: `on_primary_container` (#000000). Use `xl` (0.75rem) roundedness. 
- **Destructive Action (Skip):** Background: `secondary_container` (#930100). Text: `on_secondary_container` (#ffdad4). This should feel "harsh" and definitive.

### Cards & Lists
- **Forbid Dividers:** Do not use lines to separate list items. Use `spacing-4` (1.4rem) gaps.
- **Hover State:** On hover, a card should shift from `surface` to `surface_container_highest` (#353534) with a `300ms ease-out` transition.

### Input Fields
- **Minimalist Input:** No background. Only an `outline_variant` bottom border (the only exception to the No-Line rule). When focused, the bottom border glows with the `surface_tint` (#00e639).

### Signature Component: The "Cinematic Scrubber"
For video or progress tracking, use a `surface_container_highest` rail with a `primary_container` (Neon Green) indicator. The indicator should have a soft outer glow (drop-shadow) of the same color to simulate a laser.

---

## 6. Do's and Don'ts

### Do:
- **Embrace the Void:** Use `spacing-16` and `spacing-20` to separate major content groups.
- **Vary the Greys:** Use the full spectrum of charcoal tokens to create a sense of "richness" in the dark mode.
- **Smooth Transitions:** Every state change (hover, active, focus) must have a minimum `200ms` duration.

### Don't:
- **Don't use pure white for borders:** It breaks the cinematic immersion and looks "cheap."
- **Don't use standard icons:** Use "Thin" or "Light" weight iconography to match the Inter/Geist aesthetic. Bold icons will feel too "clunky" for this system.
- **Don't crowd the edges:** Maintain a minimum page margin of `spacing-8` (2.75rem) at all times. Content needs room to breathe to feel premium.

### Accessibility Note:
While we use high-contrast neon, ensure all `on_primary` and `on_secondary` text meets WCAG AA standards. The neon green (#00f63e) is paired with black (#000000) for this exact reason—maximum legibility without sacrificing the "vibe."```