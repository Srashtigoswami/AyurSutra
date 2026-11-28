---
name: AyurSutra Clinical Sanctuary
colors:
  surface: '#fafaf5'
  surface-dim: '#dadad6'
  surface-bright: '#fafaf5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4ef'
  surface-container: '#eeeee9'
  surface-container-high: '#e8e8e4'
  surface-container-highest: '#e2e3de'
  on-surface: '#1a1c19'
  on-surface-variant: '#434843'
  inverse-surface: '#2f312e'
  inverse-on-surface: '#f1f1ec'
  outline: '#747872'
  outline-variant: '#c3c8c0'
  surface-tint: '#526253'
  primary: '#0f1e12'
  on-primary: '#ffffff'
  primary-container: '#243326'
  on-primary-container: '#8a9c8a'
  inverse-primary: '#b9cbb9'
  secondary: '#44664b'
  on-secondary: '#ffffff'
  secondary-container: '#c5ecc9'
  on-secondary-container: '#4a6c50'
  tertiary: '#2b1600'
  on-tertiary: '#ffffff'
  tertiary-container: '#462903'
  on-tertiary-container: '#bb8f60'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d5e7d4'
  primary-fixed-dim: '#b9cbb9'
  on-primary-fixed: '#101f13'
  on-primary-fixed-variant: '#3b4b3c'
  secondary-fixed: '#c5ecc9'
  secondary-fixed-dim: '#aad0ae'
  on-secondary-fixed: '#00210c'
  on-secondary-fixed-variant: '#2c4e34'
  tertiary-fixed: '#ffdcbc'
  tertiary-fixed-dim: '#efbd8a'
  on-tertiary-fixed: '#2c1700'
  on-tertiary-fixed-variant: '#614018'
  background: '#fafaf5'
  on-background: '#1a1c19'
  surface-variant: '#e2e3de'
typography:
  headline-xl:
    fontFamily: Outfit
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Outfit
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: -0.005em
  headline-sm:
    fontFamily: Outfit
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.25rem
---

## Brand & Style
The design system establishes a clinical yet deeply grounded aesthetic tailored for classical Ayurvedic therapy clinics and Panchakarma wellness hospitals. The interface reconciles ancient holistic medical heritage with the demanding speed, precision, and clarity of modern clinical practice management. 

Its personality is serene, methodical, trustworthy, and restorative. Visual weight avoids cold sterile hospital blues in favor of earthy forest depths, soothing herbal sage tones, and balanced mineral accents. It draws upon modern tactile minimalism enriched by warm organic surfaces: crisp content planes suspended above warm cream fields, delicate micro-borders, and tactile warmth that reduces cognitive strain for Ayurvedic doctors, therapists, and clinic staff navigating multi-day Panchakarma schedules.

## Colors
The palette balances medicinal foliage greens with warm earthen substrates and precise status signaling:

- **Primary (`#243326`)**: Deep Forest Green. Serves as the structural anchor across top navigational headers, high-level clinical actions, and dominant headers.
- **Secondary (`#6B8F71`)**: Muted Sage Green. Used for active navigation pills, secondary CTAs, therapeutic stage tags, and calm focus rings.
- **Tertiary / Accent (`#D4A574`)**: Warm Copper Gold. Marks classical therapy milestones (e.g., Shirodhara, Abhyanga), active progress indicators, and key operational alerts.
- **Sub-Accent (`#E17055`)**: Soft Terracotta. Used for vital triage flags, dietary restrictions, and transitional states.
- **Canvas & Backgrounds**: Warm Cream (`#FAFAF5`) serves as the base viewport backdrop, contrasted by Off-White (`#F3F5EE`) for section divisions, sidebar groupings, and tabular backdrops.
- **Surfaces**: Pure White (`#FFFFFF`) cards layered with crisp hairline borders (`#DFE6E9`).
- **Semantic Status Signals**:
  - *Completed / Cleared*: Mint Green (`#00B894`)
  - *Pending / Session Draft*: Amber Terracotta (`#E17055`)
  - *Clinical Conflict / Allergy Warning*: Soft Red (`#D63031`)
  - *Therapy Scheduled*: Sky Blue (`#0984E3`)

## Typography
The system employs a dual-font structure. **Outfit** provides warmth, approachable balance, and refined geometric clarity for clinical dashboards, room headers, and major section titles. **Inter** handles clinical data, therapy session notes, dosage schedules, and metric displays.

All numeric values, treatment durations, and time tables must render using tabular numerals (`font-feature-settings: 'tnum' on, 'cv05' on`) to ensure absolute alignment within Panchakarma protocol timelines, fluid delivery rates, and session logs.

## Layout & Spacing
The layout adheres to a 12-column fluid grid system across desktop surfaces with a maximum content container width of 1600px.

- **Desktop (1024px and above)**: Full 12 columns with `1.25rem` (20px) gutters and `2rem` (32px) margins. Top navigation is fixed at a slim 64px height with Deep Forest Green fill. Left-hand sub-navigation for treatment rooms or patient rosters utilizes a fixed 280px drawer.
- **Tablet (768px – 1023px)**: Reflows to an 8-column grid with `1rem` gutters and `1.5rem` outer margins. Side panels collapse into off-canvas sliding overlays.
- **Mobile (< 768px)**: 4-column layout with `0.75rem` (12px) gutters and `1rem` (16px) canvas margins. Multi-column schedule matrices pivot into stacked vertical timeline cards.

## Elevation & Depth
Elevation emphasizes calm tactile grounding over artificial float. It relies on crisp containment, 1px low-contrast borders, and warm vegetal ambient shadows.

- **Level 0 (Flat Canvas)**: Base background `#FAFAF5` with `#F3F5EE` content groupings.
- **Level 1 (Card & Section Plane)**: Pure White (`#FFFFFF`) with a `1px solid #DFE6E9` stroke and an ambient drop shadow: `0 2px 6px -1px rgba(36, 51, 38, 0.04), 0 1px 3px -1px rgba(36, 51, 38, 0.02)`.
- **Level 2 (Dropdowns, Popovers, & Hover States)**: Elevated panels feature `0 10px 15px -3px rgba(36, 51, 38, 0.07), 0 4px 6px -2px rgba(36, 51, 38, 0.03)` with a hairline stroke tinted with Warm Copper Gold (`rgba(212, 165, 116, 0.35)`).
- **Level 3 (Modal Sheets & Therapy Detail Drawers)**: Deep overlays backed by a 24% opacity `#243326` wash with backdrop blur (4px), using a layered shadow: `0 20px 25px -5px rgba(36, 51, 38, 0.12), 0 10px 10px -5px rgba(36, 51, 38, 0.04)`.

## Shapes
The visual framework adheres to a balanced **Rounded** geometry (`12px` / `0.75rem` default card curvature, mapped to `rounded-lg` token sets at `1rem` for major container sheets). 

Therapeutic chips, quick-status filters, and dosage badges utilize pill profiles (`rounded-full`) to communicate organic softness. Interactive form fields, data tables, and modal frames use standard `12px` (`0.75rem`) border radii to preserve clinical precision without severe right-angled harshness.

## Components

### Top Navigation Bar
- **Surface**: Solid Deep Forest Green (`#243326`) with an active indicator baseline in Warm Copper Gold (`#D4A574`, 2px thick).
- **Contents**: Clinical clinic switcher, date/Panchakarma cycle picker, therapist room allocation status, and high-contrast practitioner profile indicator.

### Buttons & Action Triggers
- **Primary Action**: Solid Deep Forest Green (`#243326`) with crisp white typography, 12px corner radius, and subtle inset border. Hover shifts background to Muted Sage Green (`#6B8F71`).
- **Secondary Action**: Warm Cream surface with 1px border (`#DFE6E9`), forest green text, and active copper border transitions.
- **Accent Action**: Warm Copper Gold (`#D4A574`) background with `#243326` text, reserved exclusively for prescribing therapies, locking daily session plans, or completing clinical checklists.

### Status Chips & Therapy Badges
- Compact pill-shaped tokens with subtle tinted fills (12% opacity of semantic hue) and matching bold text:
  - *Vamana / Virechana / Basti tags*: Sage Green fill (`#6B8F71`, 12%), Sage border, Forest text.
  - *Completed*: Mint Green fill (`#00B894`, 15%) with `#007A63` label.
  - *Pending / Vitals Incomplete*: Terracotta fill (`#E17055`, 15%) with `#B33920` label.
  - *Contraindication / Allergy*: Soft Red fill (`#D63031`, 15%) with `#991B1B` label.

### Clinical Input Fields
- Background in pure `#FFFFFF`, framed with a `1px solid #DFE6E9` stroke.
- Height standardized to 40px with `space-sm` horizontal padding and 8px border radius.
- Focus state replaces border with `#6B8F71` and introduces a soft `0 0 0 3px rgba(107, 143, 113, 0.2)` ring.

### Checkboxes & Radios
- Forest Green (`#243326`) when selected, with smooth check/dot icons in Warm Copper Gold (`#D4A574`).
- Unchecked state features an Off-White (`#F3F5EE`) well with `#DFE6E9` border.

### Patient & Therapy Cards
- Base: Pure white card with 12px rounded boundaries and subtle elevation.
- Header includes patient Dosha classification chip (Vata, Pitta, Kapha) followed by assigned therapist, room number, and time matrix.
- Interactive expansion displays Panchakarma preparation instructions (Purva Karma), main therapy progression (Pradhana Karma), and restorative diet regimen (Paschat Karma).