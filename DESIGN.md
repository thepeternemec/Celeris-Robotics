---
version: alpha
name: Celeris Robotics
description: "Celeris Robotics: a continuous industrial blue canvas, mint emphasis, precise DM Sans typography, darker workcell panels, and legible technical diagrams. Adapted from the free Linear reference on getdesign.md, with Celeris colors, content and original artwork."

colors:
  primary: "#b9f4d2"
  on-primary: "#103672"
  primary-hover: "#d6fbe5"
  primary-focus: "#b9f4d2"
  ink: "#f5f8ff"
  ink-muted: "#cfddf4"
  ink-subtle: "#a8bede"
  ink-tertiary: "#8ca7cf"
  canvas: "#15418b"
  surface-1: "#103672"
  surface-2: "#1c4b95"
  surface-3: "#2455a0"
  surface-4: "#2a5da9"
  hairline: "#4770ab"
  hairline-strong: "#6c8dbd"
  hairline-tertiary: "#7d9bc6"
  inverse-canvas: "#ffffff"
  inverse-surface-1: "#f5f6f6"
  inverse-surface-2: "#f6f7f7"
  inverse-ink: "#000000"
  brand-secure: "#7a7fad"
  semantic-success: "#27a644"
  semantic-overlay: "#000000"

typography:
  display-xl:
    fontFamily: DM Sans
    fontSize: 80px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -3.0px
  display-lg:
    fontFamily: DM Sans
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.10
    letterSpacing: -1.8px
  display-md:
    fontFamily: DM Sans
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -1.0px
  headline:
    fontFamily: DM Sans
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.20
    letterSpacing: -0.6px
  card-title:
    fontFamily: DM Sans
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.4px
  subhead:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.40
    letterSpacing: -0.2px
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: -0.1px
  body:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: -0.05px
  body-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: 0
  caption:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.40
    letterSpacing: 0
  button:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.20
    letterSpacing: 0
  eyebrow:
    fontFamily: DM Sans
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.30
    letterSpacing: 0.4px
  mono:
    fontFamily: ui-monospace
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: 0

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  xxl: 24px
  pill: 9999px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 96px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 14px
  button-primary-pressed:
    backgroundColor: "{colors.primary-focus}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
  button-secondary:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 14px
  button-tertiary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 14px
  button-inverse:
    backgroundColor: "{colors.inverse-canvas}"
    textColor: "{colors.inverse-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 14px
  pricing-card:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 24px
  pricing-card-featured:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 24px
  feature-card:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 24px
  product-screenshot-card:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: 24px
  testimonial-card:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.lg}"
    padding: 32px
  customer-logo-tile:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 16px
  text-input:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 8px 12px
  text-input-focused:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 8px 12px
  pricing-tab-default:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 6px 14px
  pricing-tab-selected:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 6px 14px
  cta-banner:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    rounded: "{rounded.lg}"
    padding: 48px
  changelog-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xs}"
    padding: 24px 0
  status-badge:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: 2px 8px
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    height: 56px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 64px 32px
---

# Celeris Robotics design system

Adapted from the free [Linear reference on getdesign.md](https://getdesign.md/linear.app/design-md). The reference supplies the precision of the typography, surface hierarchy, spacing and interaction language. Celeris retains its own blue and mint identity, industrial diagrams, wordmark and content.

## Visual direction

A calm industrial software company. Continuous blue canvas, darker workcell panels, generous editorial spacing, bright legible type, and mint reserved for emphasis, selected states and benchmark data. A subtle pixel field supports the hero; avoid floating cards or decorative numbers. Keep the CELERIS ROBOTICS wordmark on one line.

## Typography and layout

Use the self-hosted DM Sans family for headlines and body; Space Grotesk for the wordmark. Display size 80px on wide desktop, 56px for section openers, 40px on mobile. Display weight 500–600, body weight 400, line height 1.5–1.65. Body text 16–18px; metadata 12–14px. Container 1248px; a 4px spacing scale and 96–128px between major sections. Navigation collapses below 820px. Panels use 12px corners, controls use 8px corners, with crisp one-pixel borders.

## Product visuals and motion

Use the original robot and workcell illustrations. Label them as concepts, never live footage. Schematics remain uncropped. Animate the articulated robot links through an illustrative pick-and-place cycle, with a fixed base, a carried part, task stages and a pause control. Motion is not a replay of the speed benchmark. Use a subtle pixel field and scroll entrances, never whole-image bobbing. Pause offscreen and in hidden tabs. Respect reduced motion. Show selected navigation and controls clearly. All buttons and touch targets are at least 44px tall.

## Pitch

Use the same type, blue surfaces, mint data, and single-line wordmark. Desktop slides fit the presentation stage; mobile slides may scroll vertically. Preserve keyboard navigation, overview, speaker notes, fullscreen and print layouts. Print every slide on its own landscape page.

## Content boundaries

Preserve the founder-supplied 4.3× benchmark with its one-simulated-task qualification. All policy generation, processing and execution remain described as on premises. Do not invent customers, funding, partner endorsements, robot compatibility or telemetry. Keep Apple's attribution and the separation between published research and Celeris positioning.

