# Nokuva Docs Design System

## Overview

Nokuva Docs uses a sophisticated dark-theme design system built on **HeroUI v3** and **Fumadocs**. The design prioritizes readability, accessibility, and a modern aesthetic with ultra-deep backgrounds and high-contrast foregrounds.

**Design Philosophy**: Dark-first, minimal, high-contrast. Every visual decision prioritizes focus and reduces eye strain during extended reading.

---

## Technology Stack

| Layer | Technology | Version |
|-------|------------|---------|
| UI Components | HeroUI | v3.x |
| Docs Framework | Fumadocs UI | Latest |
| Styling | Tailwind CSS | v4.x |
| Content | Fumadocs MDX | Latest |

---

## Color System

### Core Palette (Dark Theme)

The default theme uses an ultra-deep color palette designed for focus and readability.

| Token | Hex | Usage |
|-------|-----|-------|
| `--background` | `#040405` | Page background, deepest layer |
| `--foreground` | `#e8e8ec` | Primary text, high-contrast elements |
| `--card` | `#0a0a0c` | Elevated panels, cards |
| `--card-foreground` | `#e8e8ec` | Text on cards |
| `--popover` | `#0a0a0c` | Dropdown/popup backgrounds |
| `--popover-foreground` | `#e8e8ec` | Text in popovers |
| `--primary` | `#e8e8ec` | Primary actions (light on dark) |
| `--primary-foreground` | `#0a0a0c` | Text on primary |
| `--secondary` | `#141416` | Secondary surfaces |
| `--secondary-foreground` | `#e8e8ec` | Text on secondary |
| `--muted` | `#141416` | Muted container backgrounds |
| `--muted-foreground` | `#7e7e88` | Secondary text, hints, disabled |
| `--accent` | `#18181b` | Subtle accent backgrounds |
| `--accent-foreground` | `#e8e8ec` | Text on accent |
| `--destructive` | `#ef4444` | Error states, destructive actions |
| `--destructive-foreground` | `#e8e8ec` | Text on destructive |
| `--success` | `#22c55e` | Success states |
| `--success-foreground` | `#040405` | Text on success |
| `--warning` | `#eab308` | Warning states |
| `--warning-foreground` | `#040405` | Text on warning |
| `--border` | `#1c1c1f` | Subtle borders |
| `--input` | `#1c1c1f` | Input field borders |
| `--ring` | `#e8e8ec` | Focus ring color |

### Sidebar Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--sidebar` | `#040405` | Sidebar background |
| `--sidebar-foreground` | `#b0b0b8` | Sidebar text |
| `--sidebar-primary` | `#e8e8ec` | Active sidebar item |
| `--sidebar-accent` | `#141416` | Sidebar hover state |
| `--sidebar-border` | `#1c1c1f` | Sidebar dividers |

### Chart Colors

| Token | Hex |
|-------|-----|
| `--chart-1` | `#e8e8ec` |
| `--chart-2` | `#b0b0b8` |
| `--chart-3` | `#7e7e88` |
| `--chart-4` | `#4e4e56` |
| `--chart-5` | `#2e2e34` |

### Color Hierarchy

1. **Foreground** (`#e8e8ec`) — Primary text, headings
2. **Muted Foreground** (`#7e7e88`) — Secondary text, hints, disabled
3. **Muted** (`#141416`) — Subtle backgrounds, dividers
4. **Border** (`#1c1c1f`) — Component outlines
5. **Background** (`#040405`) — Page background

### Usage Guidelines

- **Text**: Use `foreground` for primary copy, `muted-foreground` for secondary
- **Backgrounds**: `background` for page, `card` for elevated panels
- **Borders**: `border` for dividers; use reduced opacity for hover/focus
- **Accents**: Reserve `destructive` for errors and critical actions only
- **Focus**: Apply `ring` with 1-2px width for keyboard focus indicators

---

## Typography

### Font Stack

```css
--font-sans: system-ui, -apple-system, sans-serif
--font-mono: 'Geist Mono', ui-monospace, monospace
```

### Type Scale

| Level | Size | Line Height | Weight | Usage |
|-------|------|-------------|--------|-------|
| H1 | 3rem (48px) | 1.1 | 700 | Page titles |
| H2 | 2.25rem (36px) | 1.15 | 600 | Section headings |
| H3 | 1.5rem (24px) | 1.25 | 600 | Subsections |
| H4 | 1.25rem (20px) | 1.3 | 600 | Minor headings |
| H5 | 1.125rem (18px) | 1.4 | 600 | Small headings |
| H6 | 1rem (16px) | 1.4 | 600 | Smallest headings |
| Body | 1rem (16px) | 1.6 | 400 | Default paragraph |
| Small | 0.875rem (14px) | 1.5 | 400 | Secondary copy |
| XS | 0.75rem (12px) | 1.4 | 400 | Labels, captions |
| Code | 0.875rem (14px) | 1.5 | 400 | Inline/block code |

### Letter Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `--tracking-tighter` | -0.06em | Display text |
| `--tracking-tight` | -0.035em | Headlines |
| `--tracking-normal` | -0.01em | Body text (default) |
| `--tracking-wide` | 0.015em | Labels |
| `--tracking-wider` | 0.04em | Buttons, UI |
| `--tracking-widest` | 0.09em | Overlines |

### Font Weights

- **400 (Regular)**: Body text
- **500 (Medium)**: Labels, links
- **600 (Semibold)**: Subheadings
- **700 (Bold)**: Main headings

---

## Spacing & Layout

### Spacing Scale

| Token | Value |
|-------|-------|
| `0` | 0px |
| `px` | 1px |
| `0.5` | 2px |
| `1` | 4px |
| `1.5` | 6px |
| `2` | 8px |
| `2.5` | 10px |
| `3` | 12px |
| `4` | 16px |
| `5` | 20px |
| `6` | 24px |
| `8` | 32px |
| `12` | 48px |
| `16` | 64px |

### Common Patterns

- **Section Spacing**: 64px desktop, 32px mobile
- **Horizontal Padding**: 32px desktop, 16px mobile
- **Card Padding**: 16px to 24px
- **Button Padding**: 8px vertical × 16px horizontal
- **Gap Between Elements**: 16px related, 32px sections

### Responsive Breakpoints

| Name | Width |
|------|-------|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |

---

## Shadows

### Shadow Scale

```css
--shadow-2xs: 0px 8px 12px -4px hsl(220 43% 11% / 0.1)
--shadow-xs:  0px 8px 12px -4px hsl(220 43% 11% / 0.1)
--shadow-sm:  0px 8px 12px -4px hsl(220 43% 11% / 0.2),
              0px 1px 2px -5px hsl(220 43% 11% / 0.2)
--shadow-md:  0px 8px 12px -4px hsl(220 43% 11% / 0.2),
              0px 2px 4px -5px hsl(220 43% 11% / 0.2)
--shadow-lg:  0px 8px 12px -4px hsl(220 43% 11% / 0.2),
              0px 4px 6px -5px hsl(220 43% 11% / 0.2)
--shadow-xl:  0px 8px 12px -4px hsl(220 43% 11% / 0.2),
              0px 8px 10px -5px hsl(220 43% 11% / 0.2)
--shadow-2xl: 0px 8px 12px -4px hsl(220 43% 11% / 0.5)
```

### Shadow Application

- **Cards**: `shadow-md` default, `shadow-lg` on hover
- **Modals/Dialogs**: `shadow-xl` or `shadow-2xl`
- **Dropdowns**: `shadow-lg`
- **Buttons**: No default; `shadow-sm` on focus

---

## Border Radius

All components use a consistent `4px` radius:

```css
--radius: 4px
--radius-sm: calc(var(--radius) - 4px)  /* 0px */
--radius-md: calc(var(--radius) - 2px)  /* 2px */
--radius-lg: var(--radius)              /* 4px */
--radius-xl: calc(var(--radius) + 4px)  /* 8px */
```

---

## HeroUI Components

HeroUI v3 uses compound components with dot notation. Available components:

### Layout

| Component | Usage |
|-----------|-------|
| `Card` | Container with `Card.Header`, `Card.Content`, `Card.Footer` |
| `Separator` | Horizontal/vertical divider |
| `Surface` | Base container with elevation |

### Navigation

| Component | Usage |
|-----------|-------|
| `Accordion` | Expandable sections with `Accordion.Item`, `Accordion.Trigger`, `Accordion.Panel` |
| `Breadcrumbs` | Navigation path |
| `Link` | Styled anchor |
| `Tabs` | Tabbed content with `Tabs.List`, `Tabs.Tab`, `Tabs.Panel` |

### Feedback

| Component | Usage |
|-----------|-------|
| `Alert` | Status messages |
| `Badge` | Status labels |
| `Chip` | Small tags |
| `Skeleton` | Loading placeholders |
| `Spinner` | Loading indicator |
| `Toast` | Notifications |

### Forms

| Component | Usage |
|-----------|-------|
| `Button` | Actions with variants: solid, outline, ghost |
| `Checkbox` | Boolean input |
| `Input` | Text input |
| `Switch` | Toggle control |
| `Select` | Dropdown selection |
| `TextField` | Labeled input |

### Overlays

| Component | Usage |
|-----------|-------|
| `Modal` | Dialog overlay |
| `Popover` | Floating content |
| `Tooltip` | Hover hints |
| `Drawer` | Slide-out panel |

### Data Display

| Component | Usage |
|-----------|-------|
| `Avatar` | User images |
| `Kbd` | Keyboard keys |
| `Table` | Data tables |

### MDX Available Components

These components are available directly in MDX documentation files:

```mdx
<Button variant="solid">Click me</Button>
<Alert>Important message</Alert>
<Chip>Label</Chip>
<Badge>Status</Badge>
<Accordion>...</Accordion>
<Card>...</Card>
<Tabs>...</Tabs>
<Tooltip>...</Tooltip>
```

---

## Glass Morphism

### Glass Utilities

```css
.glass {
  background: color-mix(in srgb, var(--card) 50%, transparent);
  backdrop-filter: blur(12px);
  border: 1px solid color-mix(in srgb, var(--border) 50%, transparent);
}

.glass-sm {
  background: color-mix(in srgb, var(--card) 30%, transparent);
  backdrop-filter: blur(8px);
}

.glass-lg {
  background: color-mix(in srgb, var(--card) 70%, transparent);
  backdrop-filter: blur(16px);
}

.glass-xl {
  background: color-mix(in srgb, var(--card) 80%, transparent);
  backdrop-filter: blur(24px);
}
```

---

## Animations

### Entrance Animations

| Class | Effect |
|-------|--------|
| `.animate-fade-in` | Fade in |
| `.animate-slide-up` | Slide up with blur |
| `.animate-scale-in` | Scale from 95% |
| `.animate-blur-fade-in` | Blur to sharp |

### Utility Animations

| Class | Effect |
|-------|--------|
| `.animate-blob` | Floating blob effect |
| `.animate-marquee-left` | Scroll left |
| `.animate-marquee-right` | Scroll right |
| `.animation-delay-2000` | 2s delay |
| `.animation-delay-4000` | 4s delay |

### Transitions

- **Default duration**: 150ms
- **Easing**: `cubic-bezier(0.25, 0.4, 0.25, 1)`
- **Properties**: color, background, opacity, transform

---

## Accessibility

### Color Contrast

- **Text**: Minimum 4.5:1 ratio (WCAG AA)
- **Interactive**: Minimum 3:1 for borders
- **Focus indicators**: Always visible

### Keyboard Navigation

- Logical tab order
- Visible focus rings
- Skip links for screen readers

### Motion

- Respect `prefers-reduced-motion`
- Provide pause controls for animations
- Avoid flashing content

---

## Fumadocs Integration

### Theme Variables

Fumadocs uses `--color-fd-*` variables. These are mapped to match the Nokuva palette:

```css
--color-fd-background: #040405
--color-fd-foreground: #e8e8ec
--color-fd-card: #0a0a0c
--color-fd-primary: #e8e8ec
--color-fd-secondary: #141416
--color-fd-muted: #141416
--color-fd-muted-foreground: #7e7e88
--color-fd-border: rgba(255, 255, 255, 0.08)
```

### Navbar Override

```css
#nd-nav {
  background: rgba(4, 4, 5, 0.6) !important;
  backdrop-filter: blur(16px);
  border-bottom-color: rgba(255, 255, 255, 0.06);
}
```

### Sidebar Override

```css
#nd-sidebar {
  --color-fd-muted: #0e0e11;
  --color-fd-border: rgba(255, 255, 255, 0.06);
}

#nd-sidebar [data-active="true"] {
  background: rgba(255, 255, 255, 0.05);
  color: #e8e8ec;
}
```

---

## Implementation

### Using CSS Variables

```css
.custom-element {
  background-color: var(--card);
  color: var(--card-foreground);
  border: 1px solid var(--border);
}
```

### Using Tailwind Classes

```tsx
<div className="bg-background text-foreground">
  <div className="bg-card border-border rounded-[4px] p-4">
    <p className="text-muted-foreground">Secondary text</p>
  </div>
</div>
```

### HeroUI Component Pattern

```tsx
import { Button, Card } from "@heroui/react";

export function Example() {
  return (
    <Card>
      <Card.Header>
        <Card.Title>Title</Card.Title>
      </Card.Header>
      <Card.Content>
        <p>Content goes here</p>
      </Card.Content>
      <Card.Footer>
        <Button variant="solid">Action</Button>
      </Card.Footer>
    </Card>
  );
}
```

---

## File Reference

- **CSS Variables**: `src/app/globals.css`
- **MDX Components**: `src/components/mdx.tsx`
- **Layout Config**: `src/lib/layout.shared.tsx`
- **Content**: `src/content/docs/`
