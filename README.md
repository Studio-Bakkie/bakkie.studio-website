# bakkie.studio-website

Website van Studio Bakkie: Astro (statisch), gehost op GitHub Pages, domein `www.bakkie.studio` bij Strato. Nu: de coming-soon-pagina en een 404-pagina, nagebouwd vanuit de live site.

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

Een pull request bouwt de site als controle (`.github/workflows/deploy.yml`). Een push naar `main` bouwt en publiceert op GitHub Pages. Eenmalig in GitHub: Settings > Pages > Source: **GitHub Actions**, en custom domain `www.bakkie.studio`. Merge naar `main` alleen na goedkeuring.

## DNS (Strato)

- `A` voor `bakkie.studio`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- `CNAME` voor `www`: `studio-bakkie.github.io`

Wijzig de DNS pas als de site live staat op GitHub Pages. De live site draait voorlopig nog op Vercel. Aansturing en afspraken staan in de repo `multi-mind`.
