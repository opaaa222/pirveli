---
name: Aura Precision
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c5d7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8d90a0'
  outline-variant: '#434655'
  surface-tint: '#b6c4ff'
  primary: '#b6c4ff'
  on-primary: '#00277f'
  primary-container: '#6889ff'
  on-primary-container: '#002170'
  inverse-primary: '#1e51da'
  secondary: '#43e5b2'
  on-secondary: '#003828'
  secondary-container: '#01c897'
  on-secondary-container: '#004d38'
  tertiary: '#ffba20'
  on-tertiary: '#412d00'
  tertiary-container: '#bc8700'
  on-tertiary-container: '#392600'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b6c4ff'
  on-primary-fixed: '#001550'
  on-primary-fixed-variant: '#003ab2'
  secondary-fixed: '#60fcc7'
  secondary-fixed-dim: '#3adfac'
  on-secondary-fixed: '#002116'
  on-secondary-fixed-variant: '#00513b'
  tertiary-fixed: '#ffdea8'
  tertiary-fixed-dim: '#ffba20'
  on-tertiary-fixed: '#271900'
  on-tertiary-fixed-variant: '#5e4200'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-display:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-padding-desktop: 32px
  container-padding-mobile: 16px
  gutter: 24px
  stack-sm: 4px
  stack-md: 12px
  stack-lg: 24px
---

## Brand & Style
The design system is engineered for a premium, high-end financial experience. It targets high-net-worth individuals and professionals who require institutional-grade clarity paired with a sophisticated, modern aesthetic. 

The visual style is **Minimalist-Glassmorphic**. It leverages deep charcoal foundations to minimize eye strain while using "Electric Cobalt" and "Emerald" to signal growth and security. The interface should feel expensive, precise, and effortless. Key attributes include expansive whitespace, razor-sharp typography, and subtle translucency that suggests depth without clutter.

## Colors
The palette is anchored by a true-black and deep-charcoal base to establish a "void" of premium space. 

- **Primary (Electric Cobalt):** Reserved for primary actions, active states, and growth indicators.
- **Secondary (Emerald):** Specifically for positive financial trends, successful transactions, and "safe" status indicators.
- **Tertiary (Gold):** Used sparingly for premium features or advisory alerts.
- **Surface Strategy:** We use a hierarchical gray scale for containers. Backgrounds sit at `#0A0A0A`, while functional cards and containers sit at `#1E1E1E`. Glass effects are achieved using a 60% opacity fill of the surface color with a 20px backdrop blur.

## Typography
The system uses **Inter** for all primary interface elements to ensure maximum legibility and a neutral, professional tone. For technical data, transaction IDs, and ticker symbols, **JetBrains Mono** is introduced to provide a rhythmic, monospaced "institutional" feel.

- **Contrast:** High contrast is maintained between primary text (White/90% Opacity) and secondary text (60% Opacity).
- **Tabular Numerics:** All financial values must use `font-variant-numeric: tabular-nums` to ensure alignment in data tables and balance sheets.
- **Hierarchy:** Use the `label-caps` style for section headers and overlines to provide a structural framework.

## Layout & Spacing
This design system utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile.

- **Margins:** Large outer margins (32px+) create a "gallery" effect, isolating the dashboard content as a high-value object.
- **Rhythm:** An 8px linear scale governs all padding and margins. 
- **Density:** Financial tables should utilize "Comfortable" vertical padding (16px per row) to prevent information density from feeling overwhelming.
- **Breakpoints:** Mobile (<600px), Tablet (600px-1024px), Desktop (1025px+). On mobile, side-by-side cards must stack vertically.

## Elevation & Depth
Depth is communicated through **Tonal Layering** and **Glassmorphism** rather than traditional heavy shadows.

- **The Z-Index hierarchy:**
    1. **Base:** `#0A0A0A` (The Canvas)
    2. **Level 1 (Cards):** `#1E1E1E` with a 1px solid border of `rgba(255,255,255,0.08)`.
    3. **Level 2 (Modals/Popovers):** Surface color with `backdrop-filter: blur(20px)` and a subtle "inner glow" 1px border.
- **Shadows:** Use a single, extremely soft ambient shadow for floating elements: `0 24px 48px rgba(0,0,0,0.5)`. No shadows on standard cards.

## Shapes
The shape language is "Precision Soft." We use a **Soft (0.25rem)** base radius to maintain a professional, architectural feel while avoiding the clinical sharpness of 0px corners.

- **Small elements (Checkboxes, Tags):** 4px radius.
- **Standard elements (Buttons, Inputs):** 8px radius.
- **Large elements (Cards, Containers):** 12px radius.
- **Interactive States:** On hover, buttons should not change shape, but borders should brighten by 10%.

## Components
- **Buttons:** Primary buttons use a solid Electric Cobalt fill. Secondary buttons use a ghost style (1px border) with a subtle hover fill. Text is always centered.
- **Inputs:** Darker than the card surface (`#121212`) with a persistent 1px border. The border glows Primary Cobalt on focus.
- **Cards:** No shadows. High-definition 1px borders are mandatory. Backgrounds use a subtle noise texture (2% opacity) to add a tactile, premium feel.
- **Data Visualization:** Charts must use "Emerald" for growth and "Electric Cobalt" for neutral trends. Grid lines in charts should be `rgba(255,255,255,0.04)`.
- **Chips/Status:** High-saturation text on low-opacity backgrounds (e.g., Emerald text on 10% Emerald background) for status indicators like "Completed" or "Active."
- **Lists:** Transaction lists should have no horizontal dividers; use vertical spacing and alternating subtle backgrounds (zebra striping at 2%) to distinguish rows.