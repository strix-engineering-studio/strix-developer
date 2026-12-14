# Strix Developer Documentation

The engineering handbook for Strix Engineering Studio, its product repositories, and supported client systems.

**Published documentation:** https://developer.strix.website

## Documentation experience

Built with Astro 5 and Starlight, styled around a GitHub Docs-inspired responsive reading experience.

- Responsive documentation landing page with topic cards.
- Article navigation, search, table of contents, and light/dark themes.
- Mobile-first sidebar navigation and horizontally scrollable code/table content.
- Page-level helpfulness feedback and contribution links.
- Nine configured locales: English, Spanish, Japanese, Brazilian Portuguese, Simplified Chinese, Russian, French, Korean, and German.

## Documentation scope

- Developer onboarding and local setup
- Cross-project architecture and repository standards
- TypeScript web, Python/FastAPI, NestJS, Firebase, and Flutter practices
- API, SDK, MCP, connector, and integration contracts
- Testing, security, CI/CD, deployment, migrations, and operations
- Product-family repository index

## Local development

Requirements: Node.js 22 and npm. Use the supported version configured by the repository and CI.

```bash
npm ci
npm run check
npm run build
npm run dev
```

Use `npm run preview` to inspect the production build locally.

## Localization

Locale routes:

| Language | Route |
|---|---|
| English | `/` |
| Español | `/es/` |
| 日本語 | `/ja/` |
| Português do Brasil | `/pt-br/` |
| 简体中文 | `/zh-cn/` |
| Русский | `/ru/` |
| Français | `/fr/` |
| 한국어 | `/ko/` |
| Deutsch | `/de/` |

The localized home and product-index pages are translated. Most deeper engineering articles remain English-first until their translations are added. The locale picker and footer must not be interpreted as proof that all articles are translated.

## Documentation workflow

1. Edit the relevant file under `src/content/docs/`.
2. Keep one topic per page and use descriptive frontmatter.
3. Update `astro.config.mjs` when a new manually curated page needs navigation.
4. Update the locale content when changing shared navigation or landing content.
5. Validate links, headings, code fences, and examples.
6. Run `npm ci`, `npm run check`, and `npm run build`.
7. Open a pull request with the documentation scope and validation evidence.

Pull requests run validation. Pushes to `main` trigger the GitHub Pages deployment workflow. Configure repository Settings → Pages to use GitHub Actions.

## Documentation rules

- Keep project-specific commands and versions aligned with the owning repository.
- Prefer links to canonical project READMEs and runbooks rather than duplicating them.
- Mark recommendations separately from verified implementation facts.
- Never commit secrets, customer-confidential details, private production data, or access tokens.
