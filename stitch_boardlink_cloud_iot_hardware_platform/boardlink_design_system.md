---
name: "BoardLink Design System"
description: "Precision cloud-hardware SaaS design system for BoardLink (My Chip Server), balancing crisp light-mode clarity for discovery and management with high-contrast dark surfaces for remote developer workspaces."
---

## Overview

BoardLink (My Chip Server) is a cloud-based IoT hardware access platform where engineers, students, and researchers discover, reserve, and program physical microcontroller development boards directly from a web browser. The visual language is engineered for technical credibility and operational clarity: crisp architectural surfaces, restrained elevation, structured data density, and purposeful color coding that reserves saturated hues for interactive actions and live hardware telemetry.

The primary experience across the Public Website, Customer Dashboard, and Web Admin Panel uses a clean light theme (`#F8FAFC` canvas with `#FFFFFF` elevated cards and `#E2E8F0` hairline borders). Dark surfaces (`#0B1120` and `#111827`) are supported for developer-focused remote hardware workspaces, serial monitors, and terminal panels where prolonged code and log inspection benefits from reduced glare.

## Colors

The palette anchors on Deep Navy (`#14213D`) for authoritative brand presence, Electric Blue (`#2563EB`) for primary interactive actions, and Cyan (`#06B6D4`) for active hardware telemetry and technical highlights. Semantic status colors are strictly reserved for board availability, reservation states, and system health.

- **Primary (`#14213D`):** Deep Navy for brand headers, active navigation states, and high-authority surfaces.
- **Secondary (`#2563EB`):** Electric Blue for primary buttons, links, active tabs, and focus rings.
- **Accent (`#06B6D4`):** Cyan for live connection indicators, hardware pin highlights, and subtle technical accents.
- **Surfaces & Text:** Slate-tinted neutrals (`#F8FAFC` background, `#FFFFFF` surface, `#0F172A` main text, `#64748B` secondary text, `#E2E8F0` borders) keep dense tables and hardware specs scannable without visual noise.
- **Status:** Success (`#16A34A`) for Available/Connected, Warning (`#F59E0B`) for Reserved/Pending, and Danger (`#DC2626`) for Offline/Error.

```yaml
colors:
  deep-navy: "#14213D"
  electric-blue: "#2563EB"
  cyan-accent: "#06B6D4"
  success: "#16A34A"
  on-success: "#272727"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#F59E0B"
  on-warning: "#0F172A"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  danger: "#DC2626"
  on-danger: "#FFFFFF"
  danger-container: "#FEE2E2"
  on-danger-container: "#7F1D1D"
  light:
    primary: "#14213D"
    on-primary: "#FFFFFF"
    primary-container: "#EDF0FF"
    on-primary-container: "#0D1B36"
    secondary: "#2563EB"
    on-secondary: "#FFFFFF"
    secondary-container: "#DBE1FF"
    on-secondary-container: "#00174B"
    accent: "#06B6D4"
    on-accent: "#001F26"
    accent-container: "#D8F6FF"
    on-accent-container: "#004E5C"
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#FFFFFF"
    on-surface: "#0F172A"
    surface-variant: "#F1F5F9"
    on-surface-variant: "#475569"
    secondary-text: "#64748B"
    outline: "#E2E8F0"
    outline-strong: "#CBD5E1"
  dark:
    primary: "#3B82F6"
    on-primary: "#1E1E1E"
    primary-container: "#1E293B"
    on-primary-container: "#DBE1FF"
    secondary: "#60A5FA"
    on-secondary: "#0F172A"
    accent: "#22D3EE"
    on-accent: "#001F26"
    background: "#0B1120"
    on-background: "#F8FAFC"
    surface: "#111827"
    on-surface: "#F8FAFC"
    surface-variant: "#1E293B"
    on-surface-variant: "#94A3B8"
    secondary-text: "#94A3B8"
    outline: "#1E293B"
    outline-strong: "#334155"
```

## Typography

A three-role typographic hierarchy pairs **Plus Jakarta Sans** for display and section headings with **Inter** for UI controls, tables, and body copy, and **Source Code Pro** for microcontroller pinouts, board identifiers, terminal logs, and API examples. Numeric values in tables, timers, and telemetry readouts always use `tabular-nums`.

```yaml
typography:
  display-xl:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1.2px
  display-xl-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.8px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.15px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Public marketing pages use a centered `1280px` max-width container with generous vertical section rhythm (`64px`–`80px` on desktop, `40px` on mobile). Authenticated Customer and Admin dashboards use a persistent `256px` left sidebar paired with a `64px` top utility bar and a fluid main content grid (`24px` gutters on desktop, collapsing to single-column `16px` gutters on mobile). The Remote Hardware Workspace uses a full-bleed multi-pane IDE grid with `1px` structural dividers.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on crisp `1px` borders (`#E2E8F0`) and subtle tonal contrast between the `#F8FAFC` page canvas and `#FFFFFF` card surfaces rather than heavy drop shadows. Interactive cards, dropdown menus, and modals use restrained, neutral-tinted ambient shadows (`0 1px 3px rgba(15, 23, 42, 0.06)` for cards, `0 10px 25px -5px rgba(15, 23, 42, 0.1)` for popovers and dialogs). Glassmorphism, backdrop blurs, and decorative gradients are avoided.

## Shapes

Cards, panels, and data containers use a consistent `10px`–`12px` corner radius (`DEFAULT` / `md`) to feel modern and engineered without looking overly playful. Buttons, inputs, and table rows use `8px` (`sm`), larger feature containers use `14px` (`lg`), and status pills use `9999px` (`full`).

```yaml
rounded:
  xs: 6px
  sm: 8px
  DEFAULT: 10px
  md: 12px
  lg: 14px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are immediate and mechanical. Hover, focus, and toggle transitions complete in `120ms` using `ease-out`. Modals, drawers, and dropdowns enter in `200ms` with smooth deceleration and exit in `140ms`. Decorative looping animations and layout-shifting transitions are prohibited; only `transform`, `opacity`, and `color` properties animate.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is direct, technical, and concise—written for embedded engineers, students, and lab administrators.

- **Tone:** Precise, capable, and matter-of-fact. Avoid marketing hype ("Revolutionize", "Seamlessly", "Elevate").
- **Capitalisation:** Sentence case for headings, labels, and navigation items; exact hardware names and protocol acronyms stay uppercase (e.g., `ESP32-S3`, `STM32F4`, `UART`, `GPIO`, `SPI`, `I2C`).
- **Action Labels:** Verb-first outcomes (`Reserve Board`, `Open Workspace`, `Release Hardware`, `View Details`), never generic `Submit` or `OK`.
- **Numbers & Dates:** Use `tabular-nums` for counts, durations, frequencies, and timestamps (e.g., `240 MHz`, `2h 00m`, `Dec 29, 2026 · 14:00 UTC`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
