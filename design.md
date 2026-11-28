# AyurSutra — UI Design & Technical Conventions

## Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#6B8F71` | Sage green — primary buttons, active nav |
| `--color-primary-dark` | `#4A6B4F` | Hover states, focus rings |
| `--color-primary-light` | `#E8F0E9` | Selected rows, light backgrounds |
| `--color-secondary` | `#D4A574` | Warm accent — badges, highlights |
| `--color-bg` | `#FAFAF5` | Page background (warm cream) |
| `--color-surface` | `#FFFFFF` | Cards, modals, form fields |
| `--color-text` | `#2D3436` | Primary text |
| `--color-text-secondary` | `#636E72` | Labels, placeholders |
| `--color-border` | `#DFE6E9` | Borders, dividers |
| `--color-danger` | `#D63031` | Delete, error states |
| `--color-warning` | `#E17055` | Warnings, low stock |
| `--color-success` | `#00B894` | Success, completed status |
| `--color-info` | `#0984E3` | Info badges, links |

## Typography
- Font family: `'Inter', sans-serif` (Google Fonts)
- Base size: 14px
- Headings: 600 weight; h1=28px, h2=22px, h3=18px
- Body: 400 weight, 14px, line-height 1.6

## Spacing
- Unit: 4px base → 8, 12, 16, 24, 32, 48
- Card padding: 24px
- Section gap: 24px
- Form field gap: 16px

## Components

### Layout
- **Sidebar**: 260px wide, collapsible, dark sage green, icons + labels
- **Top bar**: 64px height, breadcrumb, search, user avatar/dropdown
- **Content area**: max-width 1200px, centered, responsive padding

### Buttons
- Primary: sage green bg, white text, 8px radius, 12px 24px padding
- Secondary: outline with sage green border
- Danger: red bg for destructive actions
- Disabled: 50% opacity, no pointer events
- Hover: darken bg by 10%, subtle scale(1.01)

### Tables
- Striped rows (alternating `--color-bg` / `--color-surface`)
- Sticky header
- Row hover highlight
- Pagination bar below table
- Empty state message when no data

### Forms
- Label above input, 4px gap
- Input: 40px height, 8px radius, 1px border
- Validation: red border + error message below field
- Required indicator: red asterisk

### Cards
- White bg, 12px radius, subtle box-shadow
- Hover: lift shadow slightly

### Status Badges
- Pill shape (16px radius)
- Color-coded: green=active/completed, yellow=pending, red=cancelled, blue=scheduled, gray=draft

### Modals
- Centered overlay with backdrop blur
- Max-width 560px
- Close button top-right
- Action buttons bottom-right

### Alerts / Toasts
- Top-right positioned, auto-dismiss after 5s
- Success=green, Error=red, Warning=orange, Info=blue

## Responsive Breakpoints
| Name | Width |
|------|-------|
| Mobile | < 768px |
| Tablet | 768px – 1024px |
| Desktop | > 1024px |

- Sidebar collapses to hamburger on mobile
- Tables scroll horizontally on mobile
- Forms stack to single column on mobile

## Frontend Architecture
- Pages in `src/pages/` — one file per route
- Shared components in `src/components/` — Button, Table, Modal, FormField, Card, Badge, Alert, LoadingSpinner, EmptyState, ConfirmDialog, Pagination
- Layouts in `src/layouts/` — MainLayout (sidebar + topbar + content)
- Services in `src/services/` — Axios API wrappers per module
- Context in `src/context/` — AuthContext
- Hooks in `src/hooks/` — useAuth, useFetch, usePagination
- Utils in `src/utils/` — formatDate, formatCurrency, validators
- Styles in `src/styles/` — variables.css, global.css, component-specific CSS modules

## Routing
| Path | Page | Access |
|------|------|--------|
| `/login` | Login | Public |
| `/` | Dashboard | All roles |
| `/patients` | Patient List | ADMIN, RECEPTIONIST, PHYSICIAN |
| `/patients/new` | Register Patient | ADMIN, RECEPTIONIST |
| `/patients/:id` | Patient Profile | ADMIN, RECEPTIONIST, PHYSICIAN |
| `/patients/:id/edit` | Edit Patient | ADMIN, RECEPTIONIST |
| `/assessments` | Assessment List | PHYSICIAN |
| `/treatment-plans` | Treatment Plans | PHYSICIAN |
| `/schedule` | Therapy Schedule | ADMIN, RECEPTIONIST, PHYSICIAN, THERAPIST |
| `/therapists` | Therapist List | ADMIN |
| `/medicines` | Medicine Inventory | ADMIN |
| `/follow-ups` | Follow-ups | PHYSICIAN, RECEPTIONIST |
