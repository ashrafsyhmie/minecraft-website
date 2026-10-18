---
name: Heartwood SMP
colors:
  surface: '#17130f'
  surface-dim: '#17130f'
  surface-bright: '#3d3833'
  surface-container-lowest: '#110e0a'
  surface-container-low: '#1f1b17'
  surface-container: '#231f1b'
  surface-container-high: '#2e2925'
  surface-container-highest: '#39342f'
  on-surface: '#eae1da'
  on-surface-variant: '#c1c9c0'
  inverse-surface: '#eae1da'
  inverse-on-surface: '#34302b'
  outline: '#8b938b'
  outline-variant: '#414942'
  surface-tint: '#a1d2af'
  primary: '#a1d2af'
  on-primary: '#073820'
  primary-container: '#2d5a3f'
  on-primary-container: '#9fcfad'
  inverse-primary: '#3a684c'
  secondary: '#ffb68d'
  on-secondary: '#532200'
  secondary-container: '#9b4600'
  on-secondary-container: '#ffceb5'
  tertiary: '#ffb95f'
  on-tertiary: '#472a00'
  tertiary-container: '#744800'
  on-tertiary-container: '#ffb657'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#bceecb'
  primary-fixed-dim: '#a1d2af'
  on-primary-fixed: '#002110'
  on-primary-fixed-variant: '#224f35'
  secondary-fixed: '#ffdbc9'
  secondary-fixed-dim: '#ffb68d'
  on-secondary-fixed: '#331200'
  on-secondary-fixed-variant: '#763300'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#17130f'
  on-background: '#eae1da'
  surface-variant: '#39342f'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.06em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system embodies the warmth of an evening spent around a Minecraft campfire after an expedition: grounded, communal, and atmospheric. It blends modern editorial web craftsmanship with understated voxel heritage—avoiding kitschy direct game rips in favor of a mature, tactile craft aesthetic.

The interface targets an intimate multiplayer community of builders, storytellers, and casual adventurers who appreciate cozy, welcoming spaces. Visual elements evoke timber cabins, hand-drawn maps, deep pine canopies, and soft furnace lanterns. 

The aesthetic is **Tactile Warmth with Subtle Voxel Motifs**:
- Micro-stepped or subtle pixel-dithered borders used sparingly on accents.
- Soft, paper/parchment surfaces layered over deep forest shadows.
- Warm ember lighting effects across interactive states and highlights.
- Grounded composition with balanced, breathing space to prevent visual clutter.

## Colors

The palette draws inspiration from twilight taiga biomes, oak timbers, and radiant torchlight. The default theme is an atmospheric dark mode anchored in deep loam and forest greens, illuminated by amber and parchment accents.

### Color Roles
- **Primary (`#2d5a3f`)**: Foliage Spruce. Utilized for core identity, solid primary buttons, success badges, and anchored headers. Its deep tint (`#1e3a29`) serves as a dark container background.
- **Secondary (`#e07a38`)**: Campfire Copper. Applied to active states, callouts, hotbar highlights, and key community notices.
- **Tertiary (`#f59e0b`)**: Lantern Amber. Reserved for embers, XP counters, badges, and glowing interactive hover states.
- **Neutral (`#1a1612`)**: Bog Loam. Grounding dark tone with a warm brown undertone, replacing cold grays to retain domestic warmth across canvases and structural elements.
- **Surface & Text Tones**:
  - `surface-base`: `#14110e` (Deepest cavern background)
  - `surface-card`: `#221d18` (Carved dark oak wood tone)
  - `surface-elevated`: `#2d2620` (Planed lumber container)
  - `text-primary`: `#fcfaf6` (Bone parchment)
  - `text-secondary`: `#d6c8b4` (Weathered birch parchment)
  - `text-tertiary`: `#948473` (Stone dust)

## Typography

The type system balances character and legibility. **Space Grotesk** serves as the display engine: its geometric quirks, tech-brutalist construction, and squared terminals hint at blocky voxel forms while preserving modern editorial rhythm. **Plus Jakarta Sans** provides a welcoming, humanist body typeface with generous counter-spaces that ensure long-form server rules, lore compendiums, and chat logs read effortlessly on any device.

### Hierarchy Guidelines
- **Display & Headlines**: Always rendered with tight letter spacing in `Space Grotesk`. Apply sentence case or title case; avoid full uppercase on headers longer than three words.
- **Body**: Set in `Plus Jakarta Sans` regular weights using warm parchment tones (`#fcfaf6` and `#d6c8b4`) against dark backgrounds to eliminate eye strain.
- **Labels & Overlines**: Use small, semi-bold `Plus Jakarta Sans` tracking open (+0.04em to +0.06em) for status indicators, player roles, and coordinate readouts.

## Layout & Spacing

The layout is built around a flexible 12-column responsive grid that shifts gracefully between fluid viewports and cozy, card-based structural containers.

### Grid & Breakpoints
- **Desktop (1024px+)**: 12 columns, `gutter: 1.5rem`, max container width of `1200px` centered with variable margins.
- **Tablet (640px - 1023px)**: 8 columns, `gutter: 1.25rem`, outer margin `1.5rem`.
- **Mobile (< 640px)**: 4 columns, `gutter-mobile: 1rem`, outer `margin-mobile: 1rem`.

### Spatial Rhythm
Internal padding follows an 8px base rhythm (`space-xs` = 4px, `space-sm` = 8px, `space-md` = 16px, `space-lg` = 24px, `space-xl` = 40px). Component internals lean into compact warmth, while layout sections remain breathing and atmospheric with `space-xl` separators.

## Elevation & Depth

Visual hierarchy abandons clinical drop shadows in favor of **ambient furnace glow** and **layered wood/stone surfaces**.

- **Level 0 (Canvas)**: `#14110e` flat.
- **Level 1 (Cards & Panels)**: Surface `#221d18`, surrounded by a 1px perimeter border of `rgba(244, 239, 230, 0.08)` to replicate beveled, planed timber edges.
- **Level 2 (Dropdowns, Overlays, Active Cards)**: Surface `#2d2620`, illuminated by a soft, directional ambient shadow: `0 8px 24px rgba(0, 0, 0, 0.45)`.
- **Level 3 (Campfire Warmth / Interactive Highlight)**: Applied during focus, active buttons, or hero elements. Uses a subtle colored halo: `0 0 20px rgba(224, 122, 56, 0.25), 0 2px 8px rgba(0, 0, 0, 0.5)`.
- **Voxel Inset (Item Frames & Data Fields)**: Recessed elements feature a dark inner perimeter shadow `inset 0 2px 4px rgba(0, 0, 0, 0.4)` simulating carved inventory slots.

## Shapes

The design uses a balanced `roundedness: 2` scale (8px / 0.5rem base radius). While Minecraft is known for hard 90-degree voxels, a strictly sharp UI feels rigid and dated. Softening elements to 8px and 16px (`rounded-lg`) creates an approachable, modern tabletop charm while still allowing interior structural details—such as inventory slots and progress tracks—to use crisp, beveled proportions.

- **Base Radius (`0.5rem` / 8px)**: Inputs, small buttons, status tags, server ping badges.
- **Large Radius (`1rem` / 16px)**: Standard cards, modal sheets, banner containers.
- **Pill / Circular**: Avatar slots, player count counters, and icon-only floating action elements.

## Components

### Buttons
- **Primary**: Background `#2d5a3f` with text `#fcfaf6`, 1px top border `rgba(255, 255, 255, 0.15)`, and a subtle dark bottom bevel `border-b-2 border-[#1e3a29]`. Hover shifts to `#376c4c` with an amber glow.
- **Accent (Action/Play Now)**: Background `#e07a38` with text `#ffffff`. Active click shifts element down 1px to mimic a physical wood pressure plate.
- **Ghost/Tertiary**: Transparent with a 1px border of `rgba(244, 239, 230, 0.15)` and text `#d6c8b4`.

### Cards & Panels
- Constructed from `#221d18` with 16px padding.
- Surrounded by an ultra-thin 1px border tinted in `#3d2c1d`. 
- Includes an optional top-edge 2px wood-grain or copper trim for category differentiation.

### Inputs & Text Areas
- Background `#181410` with an inset shadow (`inset 0 2px 4px rgba(0, 0, 0, 0.35)`).
- Border: 1px solid `rgba(244, 239, 230, 0.1)`. Focus state illuminates the border to `#e07a38` with a 3px diffused outer halo (`rgba(224, 122, 56, 0.2)`).

### Chips & Badges
- **Server Status Badge**: Pill shape, background `#1e3a29`, text `#a3e3b5`, featuring a pulsing green lantern dot.
- **Tag Chips (Biome/Role)**: `#2a231b` background, 8px radius, text `#d6c8b4`, border `1px solid rgba(244, 239, 230, 0.08)`.

### Checkboxes & Radios
- 20px square with a 4px soft radius. Inactive: `#181410` fill with `#3d2c1d` border.
- Active: Solid `#2d5a3f` with an inner parchment `#fcfaf6` checkmark icon.

### Community-Specific Components
- **Server IP Copy Bar**: Monospaced IP address styled like a name-tag item frame with a 1-click tactile copy button displaying live online player ping.
- **Lore Accordion**: Expandable parchment panels with subtle stitched side margins for server rules, town charters, and settlement histories.
- **Dynmap / Seed HUD Card**: Floating mini-hud panel with coordinate markers, season clocks, and weather badges styled with translucent bark textures.