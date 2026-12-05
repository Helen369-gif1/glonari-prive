> **Рабочие поправки (2026-12-05).** Это ваша дизайн-система v1.0; изменены только имена файлов текста и структуры.
> **Шрифты (решение владельца, 2026-12-05): вариант B** — Cinzel (Trajan Pro платный), Playfair Display Italic, Montserrat.
> **Цвета:** брендовые обязательны (§4.0), тёплая база — из Glonari Homes. Роли подтверждены владельцем (2026-12-05): база Homes, тёмные блоки Midnight/Obsidian, акцент Rose Gold (вместо золота Homes `#8A6628`).
> Упомянутые `prototype/`, `design/`, `development/` лежат в `reference/prototype-package/` (старый пакет, только как справка). Действующий текст: `Glonari_Prive_Website_Copy_Final_EN.md`.

# Glonari Privé™ — The Private Estates Collection — Visual Identity & Design System

Version: 1.0 (2026-12-05)  
Status: Proposed light-theme master system for the public website, prepared from the approved Glonari Privé visual identity boards and the current site package. Intended as the working source of truth for new page implementation after owner review.

## 1. Purpose and precedence

This document is the single visual source of truth for the Glonari Privé public website in its light-theme implementation.

Priority when documents differ:

1. The current task defines the scope of work.
2. Approved brand references come first: the Glonari Privé identity boards, approved logo, and the current visual direction shown in the reference sheets.
3. Already built and approved page layouts in the current package are the implementation baseline: `prototype/index.html`, `prototype/style.css`, and the desktop/mobile page concepts under `design/desktop/` and `design/mobile/`.
4. This file defines the approved visual language for all future public pages: typography, colors, spacing, components, and motion.
5. `SITE-STRUCTURE.md` defines the site routes and page structure.
6. `Glonari_Prive_Website_Copy_Final_EN.md` is the working approved copy file for page text. If needed, cross-check with `development/website-copy.md` from the original package.

## 2. Brand DNA

Glonari Privé is refined, private, and confident. It should feel like a luxury real estate and wealth brand, not a mass-market fintech product.

- **Yes: one precious accent family.** Rose gold / champagne metallic tones are the only accent direction. They represent prestige, intelligence, and exclusivity.
- **Yes: light editorial foundation.** Main public pages use a light, elegant background with dark text, restrained borders, and generous white space.
- **Yes: selective dark immersion.** Dark backgrounds are reserved for the header, hero moments, footer, selected feature bands, Gia, and private-access experiences.
- **Yes: editorial typography.** Headlines are sophisticated and serif-led; body copy is clean, modern, and highly readable.
- **Yes: thin lines and quiet structure.** Use fine dividers, slim frames, and understated section separation rather than heavy card decoration.
- **Yes: cinematic but controlled imagery.** Photography should feel architectural, warm, elevated, and aspirational.
- **No: loud fintech blue gradients.** Avoid bright SaaS blues, neon glows, or generic startup styling.
- **No: heavy glassmorphism.** No frosted-glass UI, no blur-heavy floating dashboards, no overstyled panels.
- **No: excessive rounded softness.** Corners stay crisp to slightly softened; this brand is elegant, not playful.
- **No: ornamental overload.** Metallic color is welcome, but avoid excessive gold decoration, bevels, or faux-3D luxury clichés.

## 3. Typography

| Role | Family | Where used |
|---|---|---|
| Primary display / main headlines | Trajan Pro, with `Cinzel` as fallback | Hero titles, major page headings, premium statements, key section titles |
| Secondary accent serif | Playfair Display Italic | Taglines, elevated sub-statements, elegant emphasis lines, selected short pull-lines |
| Supporting sans-serif | Montserrat (Light, Regular, Medium, Semibold) | Body copy, navigation, buttons, labels, form fields, captions, UI, supporting descriptions |
| Optional small UI fallback | Montserrat Medium / Semibold | Eyebrows, meta labels, chips, utility navigation, small headings |

**Sizes in use**

- **Eyebrow / section label:** 11–13px, uppercase, `0.18em–0.22em` letter spacing, Montserrat Medium/Semibold.
- **Hero H1:** `clamp(44px, 6vw, 84px)`, Trajan Pro, line-height `1.02–1.08`.
- **Primary section heading (H2):** `clamp(30px, 3.8vw, 52px)`, Trajan Pro, line-height `1.08–1.14`.
- **Subheading / card title (H3):** 24–30px, Trajan Pro, line-height `1.12–1.18`.
- **Lead paragraph:** 20–22px desktop, 18px tablet/mobile, Montserrat Light/Regular, line-height `1.5–1.65`.
- **Body copy:** 16–18px, Montserrat Regular, line-height `1.6–1.75`.
- **Small supporting text / captions:** 13–14px, Montserrat Regular/Medium, line-height `1.5–1.65`.
- **Buttons / nav labels:** 12–14px, Montserrat Semibold or Medium.

**Typography rules**

- Use **Trajan Pro** for major headings and premium identity moments. Do not replace it with a generic serif without approval.
- Use **Playfair Display Italic** sparingly as a luxury accent, not as a body text font.
- Use **Montserrat** for clarity in all supporting copy and UI.
- Avoid mixing more than these three type roles on a single screen.
- Keep body copy readable and not overly wide: ideal line length is `60–72ch`.

## 4. Color tokens

### 4.0 Брендовые цвета (обязательные)

| Название | Hex | Роль |
|---|---|---|
| Obsidian | `#0B1016` | footer, самые тёмные блоки |
| Midnight | `#142332` | тёмные секции, Gia |
| Rose Gold | `#B76E4C` | акцент: кнопки, линии, крупные детали (не мелкий текст на светлом) |
| Platinum | `#D9DDE3` | текст и рамки на тёмном |
| Champagne | `#F3EFE6` | светлая база |

Тёплая база из Glonari Homes: фон `#F4EDE2`, карточки `#FBF7F0`, линии `#E2D7C6`, текст `#1F1A14`, вторичный текст `#5C5145`.

The first identity board is the primary reference for color direction. The site is implemented as a **light-theme editorial site** that still uses the dark brand palette for premium moments.

| Token | Hex | Use |
|---|---|---|
| `--prive-bg` | `#F3EFE6` | Main page background (Champagne) |
| `--prive-surface` | `#FFFCF8` | Cards, content panels, form areas, elevated light surfaces |
| `--prive-surface-2` | `#D9DDE3` | Cool light alternate surface / comparison panels / data backgrounds |
| `--prive-line` | `#DDD6CA` | Hairlines, borders, dividers, quiet card outlines |
| `--prive-ink` | `#142332` | Main text, primary UI text, dark headings on light background |
| `--prive-ink-2` | `#4D5C68` | Secondary body text, support text, captions |
| `--prive-accent` | `#B76E4C` | Primary accent, buttons, links, icons, focus color, rose-gold highlights |
| `--prive-accent-soft` | `#D39A7B` | Hover state, lighter accent, dark-background detail |
| `--prive-dark` | `#0B1016` | Main dark brand field, hero overlay, private sections, footer |
| `--prive-dark-2` | `#142332` | Secondary dark band, Gia surfaces, deep panels |
| `--prive-platinum` | `#D9DDE3` | Light text on dark fields, premium borders, cool metallic support |
| `--prive-champagne` | `#F3EFE6` | Warm luxury base, editorial page tone |
| `--prive-white` | `#FFFFFF` | Clean text or surfaces when needed |
| `--prive-success-subtle` | `#E8EFE8` | Optional subdued success/message state |
| `--prive-warning-subtle` | `#F7EEE4` | Optional subdued warning/info state |

**Dark bands rule**

- Public light-theme pages should normally use **0 to 2 dark bands per page**.
- Typical usage: **header/hero** and **footer**.
- A third dark moment is allowed only when it has a clear narrative purpose (for example: Gia, private access, or a premium callout section).
- Dark bands use clean, hard transitions, not blurry fades into the page background.
- Inside a dark band, keep one clear internal spacing rhythm and avoid stacking multiple nested framed dark panels.

## 5. Spacing, grid and section rhythm

Core layout tokens (`css/main.css` or the future site-wide stylesheet):

```css
:root {
  --container: 1240px;
  --page-pad: clamp(24px, 4vw, 56px);
  --section-y: clamp(88px, 10vw, 148px);
  --header-h: 84px;        /* 72px at ≤768px, 64px at ≤480px */
  --radius: 10px;
  --ease: cubic-bezier(.22, .61, .36, 1);
  --shadow-soft: 0 14px 40px rgba(11, 16, 22, 0.08);
  --shadow-panel: 0 10px 30px rgba(20, 35, 50, 0.06);
}
```

Container pattern:

```css
.container {
  width: min(100%, calc(var(--container) + 2 * var(--page-pad)));
  margin-inline: auto;
  padding-inline: var(--page-pad);
}
```

Section spacing rule: a section gets only `padding-top: var(--section-y)`. Never put `--section-y` on both the top and the bottom — the paddings of neighbouring sections add up and double the gap. Only the last section before the footer gets a bottom `--section-y`. A section with a pinned scene gets `padding-top: 0` under `.has-scenes`, because the scene stage brings its own space from the header. Two corollaries: a section that starts with a full-bleed photo takes the gap as `margin-top`, so it shows the page background; a section on its own background colour (for example a dark band) keeps a bottom `--section-y` inside its band.

Vertical relationships:

| Relationship | Distance |
|---|---:|
| Eyebrow to heading | 16–20px |
| Heading to body | 24–32px |
| Body paragraph to secondary paragraph | 16px |
| Body to feature list / component | 32–48px |
| Heading group to major media/grid | 64–96px |
| Divider to content below | 24px |

Two-column split (desktop): `grid-template-columns: minmax(0,1fr) minmax(0,1fr)`, gap `48–96px` depending on composition. Use the smaller end for dense content, the larger end for editorial hero/detail sections. All grid children: `min-width: 0`.

### 5.1 Spacing QA gate (mandatory before reporting any section as done)

Rules:
1. The first text element of a section never touches the section's top edge. Gap from section top to the eyebrow/heading is `--section-y` (0 only for a pinned scene whose stage brings its own space).
2. Panels and bands (paper panels under photos, dark blocks, cards): padding top and bottom are equal (±8px). Padding between the last content and the next band's edge is a token, never "whatever is left".
3. No dead gap inside a section larger than `--section-y`; no content jammed against the next section (less than 64px) unless it's a hairline-separated footer-style block.
4. Two-column blocks share one alignment line (tops, or bottoms, or centers) — columns never float at different heights without a design reason stated in the report.
5. Heading group → content, eyebrow → heading, heading → body follow the table in §5.

How to check (do not judge by eye):
- Measure with `getBoundingClientRect` (Playwright) at `1440×900`, `1024`, `768` and `375×812`.
- For each section record: top gap, bottom gap, internal panel padding top/bottom, gap between columns' alignment lines.
- Take viewport screenshots scrolled to every section boundary (not full-page; full-page headless screenshots come out blank). Before/after when changing existing spacing.
- If a screenshot or measurement could not be taken, say so; do not claim it was checked.

Report format: after the 3–6 lines, add the table `section | top | bottom | panel pad T/B | OK?` for each section touched, at `1440` and `375`. A task without this table is not done. If any value breaks a rule, fix it before reporting; if it is intentional, state why.

### 5.2 Spacing check (mandatory)

After every edit to a page, check spacing with numbers, not by eye. Runs together with §5.1 and before every report.

For each section, measure the distance between neighbouring blocks (`getBoundingClientRect`, Playwright) at **1440, 1024, 768 and 375 px** and put the numbers in the report.

Norms:
- Between large blocks (section → section, heading group → major media/grid): at least one `--section-y`.
- Between a pinned scene and the next section: at least `clamp(120px, 16vw, 240px)`.
- Nothing touches the edge of the neighbouring screen (scene stage, next section, viewport edge).
- Nothing overlaps the eyebrow of the next section (the eyebrow's top must be below the previous block's bottom).

If any number is below the norm, fix it before reporting. Do not report with a known violation; if a value is intentionally lower, state why in the report.

## 6. Responsive bands

- **≥ 1101px** — full desktop header (inline navigation + CTA / Gia trigger).
- **769–1100px** — tablet: navigation collapses to a burger menu; many two-column sections may remain side-by-side if they stay readable.
- **≤ 768px** — split layouts stack to one column; imagery gets shallower; sticky scenes are disabled unless a page explicitly supports them.
- **≤ 480px** — `--page-pad: 20px`, `--header-h: 64px`; CTA groups stack vertically; form groups become one column.

New pages should be tested at `1440×900`, `1024px`, `768px`, and `375px`.

## 7. Components (catalog)

Use already established components first. Do not invent a new visual pattern when an existing one can be reused.

| Component | Class(es) | Notes |
|---|---|---|
| Primary button | `.btn` | Solid rose-gold accent fill, light text, minimum height 48px |
| Secondary / outline button | `.btn.outline` | Transparent fill, dark stroke on light surfaces, pale metallic stroke on dark surfaces |
| Sticky site header | `.nav` | Dark premium bar, logo left, nav center/left, utility action(s) right |
| Brand logo block | `.brand` | Uses approved horizontal logo; preserve clear space |
| Main hero | `.hero`, `.hero-inner` | Large cinematic image, dark overlay, white/platinum text, CTA group |
| Compact hero | `.hero.compact` | Used for internal pages and secondary landing sections |
| Standard content section | `.section` | Main structural wrapper with premium spacing |
| Narrow utility section | `.section.narrow` | Tighter spacing for transitional or compact sections |
| Eyebrow label | `.eyebrow` | Uppercase small label above section heading |
| CTA group | `.actions` | Horizontal on desktop, stacked on mobile when needed |
| Two-column content split | `.split` | Editorial text + image or image + text layout |
| 2-column grid | `.grid2` | Cards or dual-pathway content |
| 3-column grid | `.grid3` | Feature or category cards |
| 4-column grid | `.grid4` | Compact icon/value or utility grid |
| Editorial content tile / card | `.tile`, `.tile-body` | Light surface card with image, title, paragraph, CTA link |
| Inline text link CTA | `.link` | Editorial underlined link treatment |
| Statistics row | `.statrow`, `.stat`, `.number` | Key numbers, outcomes, program data |
| Process step | `.steps`, `.step` | Sequential explanation blocks |
| Comparison / value bar | `.bar` | Simple horizontal measure or comparison visual |
| Framed content panel | `.frame` | Light bordered box for structured information |
| Key/value row | `.row` | Used in summaries, pricing, or info breakdowns |
| Responsive table wrapper | `.table-wrap`, `table` | Financial or comparison data, scrolls on small screens |
| Form layout | `.form`, `.inputs`, `label`, `input`, `select`, `textarea` | Consultation forms, gated entry, guided inputs |
| Checkbox row | `.check` | Consent / policy acknowledgment row |
| FAQ / guide accordion | `.guide-list details`, `.guide-list summary` | Experience Guide / FAQ system |
| Filter chips | `.filter`, `.filter button` | Guide filters or category toggles |
| Empty state panel | `.empty` | No result / blank content message |
| Restricted access panel | `.lock-panel`, `.locked` | Private or gated content notice |
| Preview tag | `.preview-tag` | Small flag for draft / preview / private status |
| Footer top block | `.foot-top` | Logo + short brand statement or support copy |
| Footer | `footer`, `.foot-links` | Dark brand footer with grouped links and disclosure |
| Gia launcher | `#gia-launch` | Fixed trigger in lower-right corner |
| Gia panel | `#gia-panel` | Expandable panel with conversation UI |
| Gia header | `.gia-head` | Dark top bar with Gia identity |
| Gia messages | `#gia-messages`, `.msg`, `.msg.user` | Conversation bubbles |
| Gia suggested actions | `.gia-actions` | Short action chips inside the panel |
| Gia input form | `#gia-form` | Single-line text entry + send button |
| Utility accessibility links | `.skip`, `.sr` | Screen-reader and skip-navigation support |
| Notification / site banner | `.mock-banner` | Optional announcement strip |

### 7.1 Media rules

- Every photo has an explicit `width`/`height` (or `aspect-ratio`) and `srcset` for at least two sizes.
- `loading="lazy"` on everything except the first-screen images (`fetchpriority="high"`).
- Decorative images: empty `alt=""`; meaningful photography has a full descriptive `alt`.
- `object-fit: cover` for all cropped photography.
- The image direction is **luxury residential photography**: coastal villas, city-view residences, estate entries, warm twilight interiors, and elevated arrival moments.
- Avoid generic business stock imagery, abstract fintech illustrations, or overprocessed gold texture backgrounds.
- If a residence is illustrative, label it clearly.

## 8. Motion

- Reveal: opacity `0 → 1`, `translateY(28px) → 0`, `900ms`, `var(--ease)`.
- Hover feedback: `200–300ms`.
- Scrubbed scenes use GSAP `fromTo` (never bare `from` — breaks under `ScrollTrigger.refresh()`).
- `prefers-reduced-motion: reduce` must show the complete static final composition — every reveal and every pinned scene needs a no-motion fallback.
- Motion must feel restrained and premium. Avoid flashy loops, bouncing UI, dramatic parallax, or animated metallic effects.

## 9. What not to bring in from other design systems

- Do not bring the **warm beige/olive residential softness** of Glonari Homes into Privé as the primary tone.
- Do not bring **bright blue, saturated corporate gradients, or hard fintech UI** from other Glonari systems.
- Do not bring **heavy glassmorphism, chatbot-style bubbles across the whole page, or dashboard-first SaaS layouts**.
- Do not bring **large playful radii, cartoon iconography, or casual social-app interactions**.
- Do not bring **yellow-tinted imagery** or decorative overlays that reduce luxury clarity.

## 10. Before building a new page

Read this file in full, then review `SITE-STRUCTURE.md` for page structure and `Glonari_Prive_Website_Copy_Final_EN.md` for approved copy. Start with the components in §7 before introducing new ones.

New public pages must visually match the Glonari Privé identity:

- the same header and footer logic,
- the same type scale,
- the same color palette,
- the same restrained editorial spacing,
- the same premium light-theme approach,
- the same motion language,
- and the same balance of real-estate aspiration + intelligent wealth positioning.

If a new component is required, it should feel like a natural extension of the current system: elegant, quiet, precise, and premium.

## 11. Required instruction for future prompts

When creating or editing public-facing pages for Glonari Privé:

- Use a **light editorial theme** as the default.
- Use **dark premium bands selectively**, not as the whole page background.
- Use **Trajan Pro for major headings**, **Playfair Display Italic for accents**, and **Montserrat for all supporting copy and UI**.
- Use **Champagne** as the page base, **Midnight/Obsidian** for text and dark sections, and **Rose Gold** as the only accent family.
- Keep layouts clean, structured, and spacious.
- Prefer thin dividers, premium imagery, and elegant typography over decorative UI styling.
- Reuse the existing component set before inventing new UI patterns.
- Keep Gia premium and helpful, not playful or gimmicky.
- When uncertain, choose the solution that feels more **private, elevated, and timeless**.

