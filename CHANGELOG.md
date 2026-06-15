# Changelog

All notable changes to this project will be documented in this file.

---

## [0.2.0] — 2026-06-15

### 🎨 Design Revamp — Vercel-inspired Design System

Complete visual overhaul of the Kanban board, replacing the dark glassmorphism theme with a clean, modern Vercel-inspired design language.

#### Changed

- **`app/globals.css`** — Full rewrite with Vercel design tokens:
  - Color system: stark black ink (`#171717`) on near-white canvas (`#fafafa`) with 4-step surface ladder
  - Typography: Geist sans + Geist Mono with aggressive negative letter-spacing on display sizes
  - Spacing: 4px base unit system (`xxs` → `4xl`)
  - Border radius: scale from `4px` (xs) to `100px` (pill) to `9999px` (full)
  - Shadows: 5-level stacked shadow system with inset hairline rings (no heavy drop-shadows)
  - Buttons: black pill CTAs with `100px` border-radius
  - Cards: white surfaces with multi-offset stacked shadows
  - Subtle mesh gradient backdrop using brand gradient stops (blue → teal → violet → pink → amber)
  - Custom scrollbar styling
  - Status-colored column top borders (blue = todo, violet = in-progress, amber = done)

- **`components/KanbanBoard.tsx`** — UI enhancements:
  - Added `data-status` attribute on columns for CSS-driven status indicator borders
  - Headline updated to sentence-case period-terminated style ("Task Board.")
  - Refined empty state copy

- **`components/TaskCard.tsx`** — Component polish:
  - Replaced plain `×` character with `Trash2` icon from lucide-react
  - Added `aria-label` on delete button for accessibility

- **`components/NewTaskModal.tsx`** — Modal improvements:
  - Updated heading to Vercel's sentence-case style ("Create new task.")
  - Added unique element IDs (`task-title`, `task-description`) for testing
  - Added `aria-label` on close button

- **`app/layout.tsx`** — Metadata update:
  - Title: "Task Board — Manage your work."
  - Description: "A clean, fast task management board to organize your workflow."

#### Added

- **`DESIGN.md`** — Vercel-inspired design system reference (via `getdesign`)
- **`CHANGELOG.md`** — This file

---

## [0.1.1] — 2026-06-15

### 🐛 Bug Fix — Environment Variable

#### Fixed

- **`.env.local`** — Added missing `=` sign in `NEXT_PUBLIC_SUPABASE_URL` entry
  - Before: `NEXT_PUBLIC_SUPABASE_URLhttps://...`
  - After: `NEXT_PUBLIC_SUPABASE_URL=https://...`
  - This was causing `supabaseUrl is required` error at startup

---

## [0.1.0] — 2026-06-03

### 🚀 Initial Release — Jira Clone MVP

#### Added

- Next.js 16 project with Turbopack
- Supabase integration for task persistence
- Kanban board with three columns: To Do, In Progress, Done
- Create, move, and delete tasks
- Responsive layout (3-column → 1-column)
- Dark glassmorphism UI theme
