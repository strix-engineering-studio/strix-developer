# Strix Developer Documentation

The engineering handbook for Strix Engineering Studio, its product repositories, and supported client systems.

**Published documentation:** https://developer.strix.website

## Scope

- Developer onboarding and local setup
- Cross-project architecture and repository standards
- TypeScript web, Python/FastAPI, NestJS, Firebase, and Flutter practices
- API, SDK, MCP, connector, and integration contracts
- Testing, security, CI/CD, deployment, migrations, and operations
- Product-family repository index

## Stack

- Astro 5 + Starlight
- Markdown and MDX
- TypeScript
- GitHub Pages via GitHub Actions

## Local development

Requirements: Node.js 22 (use the repository's currently supported version) and npm.

```bash
npm install
npm run check
npm run build
npm run dev
```

Use `npm run preview` to inspect the production build locally.

## Documentation workflow

1. Edit the relevant file under `src/content/docs/`.
2. Keep one topic per page and use descriptive frontmatter.
3. Update `astro.config.mjs` when a new manually curated page needs navigation.
4. Validate links, headings, code fences, and examples.
5. Run `npm run check` and `npm run build`.
6. Open a pull request with the documentation scope and validation evidence.

Pushes to `main` trigger the GitHub Pages deployment workflow. Configure repository Settings → Pages to use GitHub Actions.

## Documentation rules

- Keep project-specific commands and versions aligned with the owning repository.
- Prefer links to canonical project READMEs and runbooks rather than duplicating them.
- Mark recommendations separately from verified implementation facts.
- Never commit secrets, customer-confidential details, private production data, or access tokens.
