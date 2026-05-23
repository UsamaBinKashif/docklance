# UI Context — Docklance

Design tokens for the freelancer dashboard: **technical, high-contrast, pro-tool** feel with **Bird Flower** (`#D1C915`) as the single brand pop. Supports **light and dark** modes. Large rounded surfaces (bento-style cards), geometric sans typography.

---

## Brand primary — Bird Flower scale

Use for primary buttons, active nav, focus rings, key charts, and hero cards. On primary-filled surfaces, use **foreground-on-primary** text (dark olive), not white.

| Token | Hex | Usage |
| --- | --- | --- |
| `primary-50` | `#FCFDE9` | Light mode subtle bg wash, tinted panels |
| `primary-100` | `#F7FAC8` | Light mode secondary surface, hover wash |
| `primary-200` | `#F3F794` | Feature card fills (light), badges (subtle) |
| `primary-300` | `#F1F257` | Highlights, chart bars (secondary) |
| `primary-400` | `#EBE727` | Hover on primary buttons, chart emphasis |
| `primary-500` | `#D1C915` | **Default primary** — buttons, links, icons |
| `primary-600` | `#B8A60F` | Primary hover / pressed |
| `primary-700` | `#917C0F` | Primary active, dark-mode chart midtones |
| `primary-800` | `#776214` | Borders on primary-tinted surfaces |
| `primary-900` | `#655217` | Dark text on light primary backgrounds |
| `primary-950` | `#3A2D09` | **Foreground-on-primary**, dark accents, dark-mode text |

---

## Neutral scale (warm charcoal)

Olive undertone to harmonize with Bird Flower. Use for backgrounds, borders, and body text—not for brand actions.

| Token | Hex | Usage |
| --- | --- | --- |
| `neutral-50` | `#FAFAF8` | Light mode page bg alt |
| `neutral-100` | `#F4F3EF` | Light mode muted bg |
| `neutral-200` | `#E8E6DF` | Light borders, dividers |
| `neutral-300` | `#D4D1C6` | Disabled borders, placeholders |
| `neutral-400` | `#A8A399` | Muted icons, tertiary text (light) |
| `neutral-500` | `#7C776C` | Secondary text (light) |
| `neutral-600` | `#5C584F` | Body text secondary (dark mode) |
| `neutral-700` | `#434039` | Elevated borders (dark) |
| `neutral-800` | `#2E2B26` | Dark mode card surface |
| `neutral-900` | `#1C1A16` | Dark mode elevated surface |
| `neutral-950` | `#0F0E0C` | Dark mode page background |

---

## Semantic colors (light & dark)

Same token names in both modes; hex switches per theme column.

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `background` | `#FFFFFF` | `#0F0E0C` | Page canvas |
| `background-subtle` | `#FCFDE9` | `#1C1A16` | App shell tint, sidebar wash |
| `foreground` | `#3A2D09` | `#FAFAF8` | Primary body text |
| `foreground-muted` | `#5C584F` | `#A8A399` | Secondary text, captions |
| `foreground-subtle` | `#7C776C` | `#7C776C` | Hints, timestamps |
| `surface` | `#FFFFFF` | `#1C1A16` | Cards, modals, dropdowns |
| `surface-elevated` | `#F4F3EF` | `#2E2B26` | Nested cards, popovers |
| `surface-primary` | `#F3F794` | `#D1C915` | Hero / marketing cards (dark: full primary fill) |
| `border` | `#E8E6DF` | `#434039` | Default borders |
| `border-strong` | `#D4D1C6` | `#5C584F` | Emphasized dividers |
| `ring` | `#D1C915` | `#EBE727` | Focus ring |
| `primary` | `#D1C915` | `#D1C915` | Buttons, active nav, key links |
| `primary-hover` | `#B8A60F` | `#EBE727` | Primary interactive hover |
| `primary-foreground` | `#3A2D09` | `#3A2D09` | Text/icons on primary fill |
| `secondary` | `#F4F3EF` | `#2E2B26` | Secondary buttons |
| `secondary-foreground` | `#3A2D09` | `#FAFAF8` | Text on secondary |
| `accent` | `#F1F257` | `#655217` | Tags, chips (non-AI) |
| `accent-foreground` | `#3A2D09` | `#F7FAC8` | Text on accent |
| `muted` | `#F4F3EF` | `#2E2B26` | Disabled fields, skeleton base |
| `muted-foreground` | `#7C776C` | `#A8A399` | Placeholder text |
| `destructive` | `#DC2626` | `#F87171` | Delete, errors |
| `destructive-foreground` | `#FFFFFF` | `#0F0E0C` | Text on destructive |
| `success` | `#16A34A` | `#4ADE80` | Approved review, saved state |
| `success-foreground` | `#FFFFFF` | `#0F0E0C` | Text on success |
| `warning` | `#CA8A04` | `#FACC15` | Pending review, drafts |
| `warning-foreground` | `#3A2D09` | `#3A2D09` | Text on warning |
| `info` | `#2563EB` | `#60A5FA` | Neutral system notices |
| `info-foreground` | `#FFFFFF` | `#0F0E0C` | Text on info |

---

## AI & product accent variants

Use **AI tokens only** for AI generate buttons, streaming states, and assistant panels—never for generic primary CTAs (those stay Bird Flower).

| Token | Hex | Usage |
| --- | --- | --- |
| `ai-50` | `#F5F3FF` | AI panel bg (light) |
| `ai-100` | `#EDE9FE` | AI chip bg (light) |
| `ai-500` | `#7C3AED` | AI primary action, “Generate with AI” |
| `ai-600` | `#6D28D9` | AI hover |
| `ai-700` | `#5B21B6` | AI pressed / active |
| `ai-foreground` | `#FFFFFF` | Text on `ai-500` fills |
| `ai-muted` | `#A78BFA` | AI sparkle icons, subtle borders (dark) |
| `ai-glow` | `rgba(124, 58, 237, 0.35)` | Focus halo on AI inputs (box-shadow) |
| `ai-gradient-from` | `#7C3AED` | Gradient start (optional hero) |
| `ai-gradient-to` | `#D1C915` | Gradient end — ties AI to brand |

| Token | Hex | Usage |
| --- | --- | --- |
| `embed-accent` | `#D1C915` | Public embed widget brand dot |
| `embed-surface` | `#FFFFFF` | Embed card (light host sites) |
| `embed-surface-dark` | `#1C1A16` | Embed card dark variant |
| `chart-1` | `#D1C915` | Primary series |
| `chart-2` | `#917C0F` | Secondary series |
| `chart-3` | `#7C3AED` | AI-related metrics |
| `chart-4` | `#60A5FA` | Info / comparison series |
| `chart-5` | `#4ADE80` | Success / growth series |

---

## Typography

| Token | Value | Usage |
| --- | --- | --- |
| `font-sans` | `"Geist Sans", "Inter", system-ui, sans-serif` | All UI — prefer Geist if bundled, else Inter |
| `font-mono` | `"Geist Mono", "JetBrains Mono", ui-monospace, monospace` | IDs, tokens, API keys, embed codes |
| `text-xs` | `0.75rem` / `1rem` lh | Badges, legal, table meta |
| `text-sm` | `0.875rem` / `1.25rem` lh | Secondary UI, form labels |
| `text-base` | `1rem` / `1.5rem` lh | Body, inputs |
| `text-lg` | `1.125rem` / `1.75rem` lh | Card titles, lead paragraphs |
| `text-xl` | `1.25rem` / `1.75rem` lh | Section headings |
| `text-2xl` | `1.5rem` / `2rem` lh | Page titles (dashboard) |
| `text-3xl` | `1.875rem` / `2.25rem` lh | Marketing / auth hero |
| `text-4xl` | `2.25rem` / `2.5rem` lh | Landing hero only |
| `font-normal` | `400` | Body |
| `font-medium` | `500` | Labels, table headers |
| `font-semibold` | `600` | Buttons, nav items |
| `font-bold` | `700` | Page titles, metric numbers |
| `tracking-tight` | `-0.025em` | Headings `text-xl` and up |
| `tracking-normal` | `0` | Body |
| `letter-spacing-wide` | `0.05em` | Uppercase section labels (optional) |

**Rules:** Headings `text-xl+` use `font-bold` + `tracking-tight`. Body stays `font-normal` `text-base`. Do not use more than two weights on one card. Monospace only for copy-paste and technical strings.

---

## Border radius

Matches reference UI: **large card radius**, tighter controls.

| Token | Value | Usage |
| --- | --- | --- |
| `radius-none` | `0` | Tables flush to edge, full-bleed media |
| `radius-sm` | `0.375rem` (6px) | Checkboxes, small chips |
| `radius-md` | `0.5rem` (8px) | Inputs, buttons (default) |
| `radius-lg` | `0.75rem` (12px) | Dropdowns, tooltips |
| `radius-xl` | `1rem` (16px) | Standard cards, modals |
| `radius-2xl` | `1.5rem` (24px) | Feature bento cards, images in cards |
| `radius-3xl` | `2rem` (32px) | Hero panels, auth layout shell |
| `radius-full` | `9999px` | Avatars, pills, icon buttons |

**Default mapping:** `button` → `radius-md`; `card` → `radius-2xl`; `dialog` → `radius-xl`; `avatar` → `radius-full`.

---

## Shadows (elevation)

| Token | Value | Usage |
| --- | --- | --- |
| `shadow-sm` | `0 1px 2px rgba(58, 45, 9, 0.06)` | Inputs (light) |
| `shadow-md` | `0 4px 12px rgba(58, 45, 9, 0.08)` | Cards (light) |
| `shadow-lg` | `0 8px 24px rgba(0, 0, 0, 0.24)` | Modals (dark) |
| `shadow-primary` | `0 4px 14px rgba(209, 201, 21, 0.25)` | Primary CTA glow (sparingly) |

Dark mode: prefer **border** (`border` token) over heavy shadows on cards.

---

## Tailwind / CSS variable map (implementation)

```css
/* Light */
--background: #FFFFFF;
--foreground: #3A2D09;
--primary: #D1C915;
--primary-foreground: #3A2D09;
--secondary: #F4F3EF;
--secondary-foreground: #3A2D09;
--muted: #F4F3EF;
--muted-foreground: #7C776C;
--accent: #F1F257;
--accent-foreground: #3A2D09;
--destructive: #DC2626;
--border: #E8E6DF;
--ring: #D1C915;
--radius: 0.5rem;
--ai: #7C3AED;
--ai-foreground: #FFFFFF;
```

```css
/* Dark */
--background: #0F0E0C;
--foreground: #FAFAF8;
--primary: #D1C915;
--primary-foreground: #3A2D09;
--secondary: #2E2B26;
--secondary-foreground: #FAFAF8;
--muted: #2E2B26;
--muted-foreground: #A8A399;
--accent: #655217;
--accent-foreground: #F7FAC8;
--destructive: #F87171;
--border: #434039;
--ring: #EBE727;
--radius: 0.5rem;
--ai: #7C3AED;
--ai-foreground: #FFFFFF;
```

---

## Usage rules (agent + human)

1. **One pop color per view:** Bird Flower OR AI violet on a screen—not both as large fills.
2. **Dark mode cards:** `surface` + `border`; reserve full `primary-500` fills for one hero metric or CTA per page.
3. **Review states:** `success` = approved, `warning` = pending, `destructive` = rejected—never repurpose `primary` for status.
4. **Public embed:** use `embed-*` tokens only so third-party pages stay on-brand without dashboard dark shell.
5. **Contrast:** Body text on `background` must meet WCAG AA; on `primary-500` always use `primary-foreground` (`#3A2D09`).

---

## Related documents

- [overview.md](./overview.md) — product scope
- [architecture.md](./architecture.md) — app structure
- [ai-workflow-rules.md](./ai-workflow-rules.md) — agent implementation rules
