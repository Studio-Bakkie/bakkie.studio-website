# Stacki

[Stacki](https://stacki.build) is een visuele builder bovenop Astro-code. Je bewerkt op een canvas; de wijzigingen komen als gewone `.astro`-code in deze repo. Stacki draait lokaal (macOS, Windows, Linux), dus dit stappenplan voer je uit op je eigen computer.

Achtergrond en vergelijking met Webflow: `../studio-bakkie-hackathon/research/posts/stacki-astro-claude.md`.

## Eerste keer

1. Installeer Stacki vanaf stacki.build.
2. Clone deze repo en zet hem naast `multi-mind` en `studio-bakkie-hackathon`.
3. Draai `npm install`.
4. Open de projectmap in Stacki. Het project is een standaard Astro-project (`astro.config.mjs`, `src/pages`, `src/components`, `src/layouts`).
5. Werk op een taakbranch, niet op `main`. Stacki heeft een Git-paneel voor commits en branches.

## Afspraken

- Merk-tokens staan als CSS-variabelen in `src/styles/global.css`. Pas ze daar aan en niet per element, dan werkt de wijziging overal door.
- De glazen bol (`src/scripts/glass-orb.ts`) en de paginaovergang (`src/scripts/page-transition.ts`) zijn scripts, geen canvas-elementen: bewerk die in code.
- Publiceren gaat via een pull request naar `main` en pas na goedkeuring. De GitHub Pages-workflow publiceert bij elke merge. Gebruik de publiceerknop van Stacki dus niet voor Cloudflare of Vercel.
- Zet geen klantdata, geheimen of persoonsgegevens in de repo; de inhoud is openbaar.
- Het AI-paneel van Stacki draait op Claude Code en leest `AGENTS.md`. Daarmee werkt dezelfde Knowledge Pull als in een gewone Claude Code-sessie.

## Nog te controleren

- Hoe goed Stacki omgaat met de eigen CSS en scripts in deze repo (het onderzoek noemt versie 1.0.12 en een kleine community).
- Of de gratis Starter-versie genoeg is voor ons, of dat we Team nodig hebben.
