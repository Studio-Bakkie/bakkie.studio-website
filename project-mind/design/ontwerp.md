# Ontwerp en opbouw

Status: coming-soon-pagina, nagebouwd in Astro vanuit de live site.

## Herkomst

De live site `www.bakkie.studio` is een Vite/React/Tailwind-pagina in `TitoMikani/studio.bakkie` (gehost op Vercel). Deze repo bouwt dezelfde pagina na in Astro, zonder React, Tailwind of Supabase. De live site blijft voorlopig staan; De koppeling van het domein verandert pas als een Vercel-deployment van deze repo werkt.

## Pagina's

- `/` (`src/pages/index.astro`): "Coming soon" met glazen bol. De bol is een knop die de zweefanimatie pauzeert.
- `/404.html` (`src/pages/404.astro`): foutpagina met `noindex`. Vercel toont die bij een onbekend pad van een statische site.
- Een verborgen link over de kleinste bol op de homepage (`/page-not-found`) laat de paginaovergang zien.

## Merkpalet

Staat in [brand.md](../brand.md). De waarden zelf staan als variabelen in `src/styles/global.css`.

## Onderdelen

- `src/layouts/Base.astro`: head, metatags, Open Graph, paginaovergang.
- `src/components/`: `Header`, `Footer`, `ColorFields`.
- `src/scripts/glass-orb.ts`: WebGL-shader die de kleurvelden en de brekende glazen bol tekent. Zonder WebGL blijft de CSS-bol zichtbaar.
- `src/scripts/page-transition.ts`: de bol vliegt naar de rand, de volgende pagina laadt en zoomt in (via `sessionStorage`). Respecteert `prefers-reduced-motion`.
- `public/og-image.png`: linkpreview (1200x630), een schermafbeelding van de homepage.

## Bewust anders dan de live site

- Geen React, Tailwind, Supabase of CSP-meta met externe domeinen: de pagina is volledig statisch.
- De `og-image.png` van de live site toont een ander merk; hier staat een eigen afbeelding van de homepage, plus `og:image` in de head.
