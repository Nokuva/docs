# Nokuva Docs — Technical Specifications

## Architecture Spec

### Application Structure

The docs site is a single Next.js 16 application. The entire site is a Fumadocs instance — there are no separate "marketing" or "app" sections. Every route serves documentation content.

### Routing

| Route | Purpose |
|-------|---------|
| `/` | Home/landing (Fumadocs Home Layout) |
| `/docs/[...slug]` | Documentation pages (Fumadocs Docs Layout) |
| `/api/search` | Orama search endpoint |

### Content Pipeline

1. Authors write MDX files in `content/docs/`
2. Fumadocs MDX compiles them at build time via `source.config.ts`
3. The Loader API (`lib/source.ts`) provides a unified interface
4. Pages render via the catch-all route `app/docs/[[...slug]]/page.tsx`

## Design Spec

### Theme: Dark-First, High Contrast

All styling follows `.impeccable.md` design tokens:

| Token | Value |
|-------|-------|
| Background | `#040405` |
| Foreground | `#e8e8ec` |
| Card | `#0a0a0c` |
| Primary | `#e8e8ec` |
| Secondary | `#141416` |
| Muted | `#141416` |
| Muted Foreground | `#7e7e88` |
| Accent | `#18181b` |
| Border | `#1c1c1f` |
| Destructive | `#ef4444` |

### Typography

- System font stack with monospace accents
- Letter spacing: `-0.01em`
- Bold headlines, regular body, muted secondary

### Component Library

HeroUI v3 components are used throughout, integrated as custom MDX components via `components/mdx.tsx`. Available components include all HeroUI primitives: Button, Card, Accordion, Tabs, Alert, Badge, Tooltip, etc.

## Dependencies Spec

### Core

- `next` — React framework
- `react`, `react-dom` — React 19+
- `typescript` — Type safety

### Fumadocs

- `fumadocs-core` — Headless docs utilities
- `fumadocs-ui` — Default theme and UI components
- `fumadocs-mdx` — MDX content source

### UI

- `@heroui/react` — Full HeroUI component library
- `@heroui/styles` — HeroUI styling system

### Styling

- `tailwindcss` — Utility-first CSS (v4)
- `@types/mdx` — MDX type definitions