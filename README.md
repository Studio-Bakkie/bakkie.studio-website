# bakkie.studio-website

Website van Studio Bakkie: Astro (statisch), gehost op GitHub Pages, domein `www.bakkie.studio` bij Strato.

## Lokaal

```
npm install
npm run dev
```

## Deploy

Push naar `main` start `.github/workflows/deploy.yml`. Eenmalig in GitHub: Settings > Pages > Source: **GitHub Actions**, en custom domain `www.bakkie.studio`.

## DNS (Strato)

- `A` voor `bakkie.studio`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- `CNAME` voor `www`: `studio-bakkie.github.io`

Wijzig de DNS pas als de site live staat op GitHub Pages. Aansturing en afspraken staan in de repo `multi-mind`.
