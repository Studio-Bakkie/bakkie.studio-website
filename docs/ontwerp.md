# Ontwerp en opbouw

Status: coming-soon-pagina, nagebouwd in Astro vanuit de live site.

## Herkomst

De live site `www.bakkie.studio` is een Vite/React/Tailwind-pagina in `TitoMikani/studio.bakkie` (gehost op Vercel). Deze repo bouwt dezelfde pagina na in Astro, zonder React, Tailwind of Supabase. De live site blijft voorlopig staan; DNS verandert pas als deze site op GitHub Pages werkt.

## Pagina's

- `/` (`src/pages/index.astro`): "Coming soon" met glazen bol. De bol is een knop die de zweefanimatie pauzeert.
- `/404.html` (`src/pages/404.astro`): foutpagina met `noindex`. GitHub Pages toont die bij elk onbekend pad.
- Een verborgen link over de kleinste bol op de homepage (`/page-not-found`) laat de paginaovergang zien.

## Merkpalet

Gedefinieerd als HSL-variabelen bovenaan `src/styles/global.css`. Gebruik deze variabelen en voeg geen losse kleuren toe.

| Token | HSL | Hex (bij benadering) |
| --- | --- | --- |
| `--brand-plum` (primair, tekst) | 319 100% 21% | `#6B0049` |
| `--brand-plum-soft` | 319 60% 35% | `#8F246D` |
| `--brand-lavender` (achtergrond) | 282 39% 84% | `#DDC6E6` |
| `--brand-lavender-deep` | 277 34% 77% | `#C9B0D8` |
| `--brand-peach` | 20 100% 91% | `#FFE0D1` |
| `--brand-coral` | 8 96% 78% | `#FD9F91` |
| `--brand-orange` | 27 100% 62% | `#FF943D` |

Koppen: Space Grotesk 700 (`public/fonts`, OFL-licentie). Lopende tekst: systeemlettertype.

## Onderdelen

- `src/layouts/Base.astro`: head, metatags, Open Graph, paginaovergang.
- `src/components/`: `Header`, `Footer`, `ColorFields`.
- `src/scripts/glass-orb.ts`: WebGL-shader die de kleurvelden en de brekende glazen bol tekent. Zonder WebGL blijft de CSS-bol zichtbaar.
- `src/scripts/page-transition.ts`: de bol vliegt naar de rand, de volgende pagina laadt en zoomt in (via `sessionStorage`). Respecteert `prefers-reduced-motion`.
- `public/og-image.png`: linkpreview (1200x630), een schermafbeelding van de homepage.

## Bewust anders dan de live site

- Geen React, Tailwind, Supabase of CSP-meta met externe domeinen: de pagina is volledig statisch.
- De `og-image.png` van de live site toont een ander merk; hier staat een eigen afbeelding van de homepage, plus `og:image` in de head.
