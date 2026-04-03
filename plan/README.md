# Nokuva Docs — Project Plan

## Overview

A single Next.js 16.2 application serving as the complete Nokuva documentation site, powered by Fumadocs with HeroUI components.

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js | 16.x |
| Docs Framework | Fumadocs (Core + UI + MDX) | Latest |
| UI Components | HeroUI v3 | Latest |
| Styling | Tailwind CSS | v4 |
| Content | Fumadocs MDX | Latest |
| Search | Orama (Fumadocs default) | Built-in |
| Language | TypeScript | 5.x |

## Architecture

- **Single App**: One Next.js application — the entire site is a Fumadocs instance
- **Content Source**: Fumadocs MDX for markdown content in `content/docs/`
- **UI**: HeroUI components integrated into Fumadocs MDX components
- **Styling**: Tailwind CSS v4 with `.impeccable.md` design tokens (dark-first, high-contrast)

## Milestones

### Phase 1: Foundation
- [x] Project scaffolding (Next.js + Fumadocs + HeroUI)
- [ ] Design token integration from `.impeccable.md`
- [ ] Base layout and navigation
- [ ] Search configuration

### Phase 2: Content Structure
- [ ] Documentation hierarchy and page tree
- [ ] MDX component library (HeroUI-powered)

### Phase 3: Polish
- [ ] Dark theme refinement per `.impeccable.md`
- [ ] Accessibility audit (WCAG AA)
- [ ] Performance optimization
- [ ] Deploy configuration