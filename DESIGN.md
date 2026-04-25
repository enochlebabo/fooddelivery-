# Design Brief

## Direction

MealMesh Pro — Premium luxury food delivery platform with deep navy foundations and electric blue accents for a refined, boutique aesthetic.

## Tone

Luxury/refined minimalism — high-end restaurant discovery via intentional depth (elevation + subtle shadows) without decoration, creating boutique premium feeling distinct from casual delivery apps.

## Differentiation

Deep Navy (#0A1628) + Electric Blue (#2563EB) on pristine white cards creates an elevated, formal purchasing context where users perceive premium restaurant quality through visual hierarchy.

## Color Palette

| Token      | OKLCH              | Role                                    |
| ---------- | ------------------ | --------------------------------------- |
| background | `0.99 0.002 260`   | Light cream-white page background       |
| foreground | `0.18 0.012 260`   | Dark text on light backgrounds          |
| card       | `1.0 0.0 0`        | Pure white content cards                |
| primary    | `0.07 0.08 265`    | Deep Navy headers, nav, primary surfaces|
| accent     | `0.48 0.16 257`    | Electric Blue CTAs, interactive, badges |
| muted      | `0.95 0.008 260`   | Disabled states, secondary UI           |
| destructive| `0.55 0.22 25`     | Error, warning, critical actions        |

## Typography

- Display: **Fraunces** — elegant serif for restaurant names, section headlines, hero text
- Body: **General Sans** — clean sans-serif for UI copy, descriptions, body text
- Scale: hero `text-5xl md:text-7xl font-bold`, h2 `text-3xl md:text-4xl font-semibold`, label `text-sm font-semibold`, body `text-base`

## Elevation & Depth

Subtle shadow hierarchy (shadow-subtle: 0 2px 6px for cards, shadow-elevated: 0 8px 16px for elevated states) with controlled hover lift (+4px translateY) creates visual depth without overwhelming minimalist aesthetic.

## Structural Zones

| Zone    | Background            | Border        | Notes                                      |
| ------- | --------------------- | -------------- | ------------------------------------------ |
| Header  | Primary Navy          | None          | White text, Electric Blue accent links     |
| Content | Background (cream)    | None          | Alternating white card surfaces            |
| Cards   | Card (pure white)     | None          | shadow-subtle, 8-12px radius, hover-lift   |
| Footer  | Primary Navy          | border-t navy | White text, Electric Blue highlights       |
| Filters | Background or Card    | None          | Category chips: navy border, active filled |

## Spacing & Rhythm

Section gaps 2rem (md:3rem), content padding 1.5rem on mobile/2rem on tablet+, micro-spacing 0.5rem for UI elements; consistent density creates calm, premium browsing experience.

## Component Patterns

- Buttons: Electric Blue primary (accent), Navy secondary, white text, 8px radius, hover shift + shadow elevation
- Cards: pure white, 8-12px radius, shadow-subtle, hover card-hover-lift (lift -4px + shadow-elevated)
- Category chips: navy border pill (full radius), hover/active Electric Blue fill, white text when active
- Badges: Electric Blue circle background, white text (delivery time, star rating, cuisine tags)

## Motion

- Entrance: fade-in + subtle slide-up (0.3s ease-out) on card mount
- Hover: card-hover-lift utility (-4px translateY, shadow elevation, 0.3s smooth)
- Decorative: none (luxury requires restraint)

## Constraints

- No gradients, no layered transparency gradients
- No animations beyond hover/entrance (focused, premium feel)
- Maintain min 0.7 lightness gap (foreground vs background) for AA+ contrast
- Icons: navy for neutral, Electric Blue for interactive/active states
- Only white and pure blacks/navys in color space — no tinted neutrals

## Signature Detail

Deep Navy (#0A1628) header spans full width with Electric Blue cart badge — visual anchor creating premium SaaS aesthetic while practical navigation builds trust through clarity.
