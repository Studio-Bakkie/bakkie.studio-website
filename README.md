# bakkie.studio-website

Website van Studio Bakkie: Astro (statisch), gehost op Vercel, domein `www.bakkie.studio` (registrar en mail bij Strato). Nu: de coming-soon-pagina en een 404-pagina, nagebouwd vanuit de live site.

## Lokaal

Vereist Node.js 22 of hoger.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # schrijft naar dist/
npm run preview
```

## Opbouw

Zie [project-mind/design/ontwerp.md](project-mind/design/ontwerp.md) en [project-mind/brand.md](project-mind/brand.md) voor het merkpalet, de pagina's en de onderdelen, en [docs/stacki.md](docs/stacki.md) om de site visueel te bewerken met Stacki.

## Kennis en context

Deze repo is gekoppeld aan de Multi-Mind (`../multi-mind`) en de hackathon-kennis (`../studio-bakkie-hackathon`). Zet ze naast deze repo; zie [AGENTS.md](AGENTS.md) en [project-mind/INDEX.md](project-mind/INDEX.md).

## Skills

In `.claude/skills/` staan de wrappers `/knowledge-pull` en `/knowledge-push`. Ze lezen de centrale Skills in `../multi-mind/organization-mind/skills/`. Start Claude Code in deze map met `../multi-mind` en `../studio-bakkie-hackathon` ernaast; je Personal Mind (`~/personal-mind`) voeg je alleen toe als je dat wilt, met `claude --add-dir ~/personal-mind`.

## Deploy

De site draait op Vercel (team Spenser2, project `studio-bakkie`, gratis plan): `main` is productie en de branch `preview` is de Pre-Production-preview. Framework Astro, build `npm run build`, output `dist`. GitHub Pages is uitgeschakeld voor deze repo. Een pull request en een push naar `main` of `preview` draaien daarnaast een buildcontrole in GitHub Actions (`.github/workflows/build.yml`). Merge naar `main` alleen na goedkeuring.

## DNS

De nameservers van `bakkie.studio` staan bij Vercel; de DNS-records (ook de Strato-mailrecords) beheer je dus in Vercel, niet bij Strato. Aansturing en afspraken staan in de repo `multi-mind`.
