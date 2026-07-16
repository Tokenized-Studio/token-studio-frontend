# Token Studio — Brand Guide

This Brand Guide defines the visual and verbal identity for Token Studio's
frontend. Use this as the single source of truth for logos, color usage,
typography, voice, and UI patterns to keep the product consistent and
accessible.

**Overview**

- **Product name:** Token Studio — a web interface for creating and managing
  tokens and related workflows.
- **Mission:** Make token creation and management intuitive, secure, and
  delightful for developers and creators.
- **Personality:** Confident, clear, helpful, and approachable.

**Voice & Tone**

- **Voice:** Precise and friendly. Communicate technical details without jargon
  where possible.
- **Tone:** Varies by context:
  - Instructional UI copy: Direct and concise (imperatives are fine).
  - Error messaging: Empathetic, actionable (explain why and how to fix).
  - Marketing / onboarding: Enthusiastic, trust-building, clear benefits.

**Logo & Clearspace**

- **Primary logo:** Use the Token Studio wordmark with the icon lock-up on light
  backgrounds.
- **Clearspace:** Maintain at least half the logo height on all sides free of
  other elements.
- **Minimum size:** Ensure legibility — do not render the logo smaller than 24px
  tall in UI contexts.
- **Backgrounds:** Use white or brand background for the primary lock-up. For
  dark mode, use the reversed (white) version.
- **Incorrect uses:** Do not stretch, rotate, change colors, or apply effects
  like drop shadows to the logo.

**Color Palette**

- **Primary:**
  - Brand Blue: #2563EB — main interactive color (buttons, links, primary CTAs).
- **Accent / Support:**
  - Aqua: #06B6D4 — highlights, success accents.
  - Purple: #7C3AED — emphasis and brand flair.
- **Backgrounds & Surfaces:**
  - Surface Light: #FFFFFF
  - Surface Neutral: #F3F4F6
  - Surface Dark (dark mode): #0F172A
- **Text:**
  - Primary Text: #0F172A (dark)
  - Secondary Text: #6B7280
  - Link/CTA Text (on brand blue): #FFFFFF when on blue backgrounds
- **Accessibility:** Ensure contrast ratios meet WCAG AA for normal text (4.5:1)
  and WCAG AAA where possible for headings. Test color pairings in both light
  and dark modes.

**Typography**

- **Primary font:** Inter (or system UI fallback). Use for UI, headings, labels,
  and body text.
- **Hierarchy:**
  - H1: 28–32px — bold
  - H2: 20–24px — semibold
  - Body: 14–16px — regular
  - UI labels / small text: 12–13px — medium
- **Line-height & spacing:** Use comfortable line-height (1.4–1.6) and generous
  spacing for form labels and inputs.

**Iconography & Imagery**

- **Style:** Simple, geometric icons with 2px strokes that match the UI rhythm.
  Prefer an outline style for neutral actions and filled style for
  primary/selected actions.
- **Illustrations:** Use friendly, minimal illustrations for onboarding and
  empty states. Avoid overly complex or photorealistic imagery.

**UI Components & Patterns**

- **Buttons:** Primary (filled brand blue), Secondary (outline/neutral), Text
  buttons for low-weight actions.
- **Forms:** Clear labels, helper text under fields, and explicit validation
  messages. Use inline validation where feasible.
- **Modals & Dialogs:** Centered, with clear primary/secondary action
  separation. Use `ConfirmDialog` patterns for destructive actions.
- **Notifications:** Brief, dismissible; use success (green/aqua), warning
  (amber), and error (red) variants.

**Layout & Spacing**

- Use a 4px base grid. Spacing increments: 4, 8, 12, 16, 24, 32.
- Keep content left-aligned in forms and readable widths for text blocks
  (~60–75ch).

**Accessibility**

- Follow semantic HTML and ARIA where necessary. Ensure keyboard navigation
  across all interactive elements.
- Color contrast: aim for >=4.5:1 for body text; provide alternative cues
  (icons, text) in addition to color.
- Motion: reduce motion where user preference indicates (respect
  `prefers-reduced-motion`).

**Examples & Usage**

- Primary CTA: Filled brand blue button with white text, clear label (e.g.,
  "Create token").
- Secondary action: Outline button labeled "Save draft".
- Error message: concise headline + actionable help (e.g., "Transaction failed —
  check your network and try again.").

**Do's and Don'ts**

- **Do:** Use clear labels, maintain ample contrast, use whitespace to clarify
  hierarchy.
- **Don't:** Crowd the UI, use decorative animations that distract, or overload
  the color palette.

**Naming & Copy Conventions**

- Use sentence case for UI labels: "Create token", "Save draft".
- Keep microcopy short and action-focused. Prefer verbs first for CTA copy.

**Assets & Files**

- Store logo and icon assets in public/assets/brand/ (or the repo's canonical
  asset folder). Keep SVGs as source and provide optimized PNG fallbacks for
  legacy needs.

**Contact & Governance**

- For brand questions or asset requests, contact the design/ownership team via
  the project repo or the designated Slack/design channel.

---

This document is a living resource. Update it when introducing new components,
colors, or content strategies. For changes, create a PR that includes updated
usage examples and asset files.
