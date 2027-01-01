# Krugou Style: design guidelines

Rules for any person or agent building an interface with `krugou-style`.

The look is a wall of indigo diamond tiles in a dark room: deep navy shadow, saturated violet faces and a thin lit edge. Most of a screen is shadow. Indigo marks what matters.

## Color

Use roles, not raw shades. Roles switch with the theme; shades do not.

| Role | CSS variable | Tailwind | Use for |
| --- | --- | --- | --- |
| Canvas | `--kg-canvas` | `bg-canvas` | Page background |
| Surface | `--kg-surface` | `bg-surface` | Cards, panels, inputs |
| Raised | `--kg-raised` | `bg-raised` | Menus, dialogs, hovered rows |
| Line | `--kg-line` | `border-line` | Decorative dividers and card borders |
| Strong line | `--kg-line-strong` | `border-line-strong` | Input and outlined button borders |
| Foreground | `--kg-fg` | `text-fg` | Headings and body text |
| Muted | `--kg-muted` | `text-muted` | Secondary text |
| Primary | `--kg-primary` | `bg-primary` | The main action |
| Primary hover | `--kg-primary-hover` | `bg-primary-hover` | The main action, hovered or pressed |
| On primary | `--kg-on-primary` | `text-on-primary` | Text on primary |
| Accent | `--kg-accent` | `text-accent` | Links, selected items, highlighted text |
| Ring | `--kg-ring` | `outline-ring` | Keyboard focus |
| Success, warning, danger | `--kg-success` … | `text-success` … | Status text and icons |

- Use one primary action per view. Give the others an outline with `line-strong`.
- Never write a hex color in a project. If a role is missing, add it to `krugou-style`.
- Use `accent` for indigo text. `primary` is a background and is too dark for text on the dark canvas.
- `fg`, `muted`, `accent` and the status colors pass WCAG AA on canvas, surface and raised. Other pairs are not checked.
- `line` is too faint to be the only edge of a control. Use `line-strong` there.
- Never show status by color alone. Add a word or an icon.
- The raw scales (`--kg-indigo-50` to `950`, `--kg-ink-50` to `950`; in Tailwind `krugou-*` and `ink-*`) are for illustrations, charts and game art.

## Themes

Dark is the default. Set `data-theme` on `<html>` to `light`, `dark` or `auto` (follows the system). It also works on a single section. With roles you do not need Tailwind's `dark:` variant.

## Type

Mona Sans for everything, `--kg-font-mono` for code only.

| Text | Size | Weight | Width |
| --- | --- | --- | --- |
| Page title | `clamp(2.5rem, 7vw, 5rem)` | 800 | 125% |
| Section heading | 1.75rem | 750 | 112% |
| Card heading | 1.125rem | 650 | 100% |
| Body | 1rem, line height 1.6 | 400 | 100% |
| Small text | 0.875rem | 450 | 100% |

- Set width with `font-stretch`. Wide is for headings only.
- Keep body lines under 70 characters.
- Write in sentence case. No all-caps labels.
- Use `font-variant-numeric: tabular-nums` for scores, timers and tables.

## Space and shape

- Space in steps of 4px. Use 16px inside small cards, 24px inside large ones, and 64px or more between page sections.
- Corners are nearly square, like the tiles: 4px on controls, 8px on cards. No pills.
- Show depth with surface colors and a 1px line. Do not add drop shadows or glows.

## The tile wall

Add `class="kg-tiles"` and set `--kg-tile-size` (240px by default).

- Use it once per page, for a hero, title screen or empty state.
- Never put text straight on it. Put the text on a `canvas` or `surface` panel.

## Interaction

- Keep the focus ring. Never remove an outline without an equal replacement.
- Touch targets are at least 44 by 44px.
- Transitions take 120 to 200ms and change color, opacity or transform only.
- Honor `prefers-reduced-motion`.

## Before shipping

1. Check the page in dark and light.
2. Go through it with the keyboard only.
3. Check it at 375px wide.
4. Search the project for hex colors and replace them with roles.
