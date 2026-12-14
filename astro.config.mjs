import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://developer.strix.website',
  integrations: [
    starlight({
      title: 'Strix Developer Documentation',
      description: 'Technical documentation, engineering standards, and platform guides for Strix Engineering Studio.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
        ja: { label: '日本語', lang: 'ja' },
        'pt-br': { label: 'Português do Brasil', lang: 'pt-BR' },
        'zh-cn': { label: '简体中文', lang: 'zh-CN' },
        ru: { label: 'Русский', lang: 'ru' },
        fr: { label: 'Français', lang: 'fr' },
        ko: { label: '한국어', lang: 'ko' },
        de: { label: 'Deutsch', lang: 'de' },
      },
      sidebar: [
        { label: 'Start here', items: [
          { label: 'Welcome', slug: 'index' },
          { label: 'Developer onboarding', slug: 'getting-started/onboarding' },
          { label: 'Local development', slug: 'getting-started/local-development' },
        ]},
        { label: 'Engineering', items: [
          { label: 'Architecture', slug: 'engineering/architecture' },
          { label: 'Code standards', slug: 'engineering/code-standards' },
          { label: 'UI components and design system', slug: 'engineering/ui-components' },
          { label: 'Component catalog', slug: 'engineering/component-catalog' },
          { label: 'Layout patterns', slug: 'engineering/layout-patterns' },
          { label: 'UI recipes', slug: 'engineering/ui-recipes' },
          { label: 'Repository standards', slug: 'engineering/repository-standards' },
          { label: 'TypeScript web engineering', slug: 'engineering/typescript-web' },
          { label: 'Backend services and APIs', slug: 'engineering/backend-services' },
          { label: 'Flutter mobile engineering', slug: 'engineering/flutter-mobile' },
          { label: 'AI systems and integrations', slug: 'engineering/ai-and-integrations' },
          { label: 'Security and privacy', slug: 'engineering/security-and-privacy' },
          { label: 'Testing strategy', slug: 'engineering/testing' },
        ]},
        { label: 'Operations', items: [
          { label: 'CI/CD', items: [
            { label: 'CI/CD overview', slug: 'operations/ci-cd' },
          ]},
          { label: 'Deployment', slug: 'operations/deployment' },
          { label: 'Firebase and data operations', slug: 'operations/firebase-and-data-operations' },
          { label: 'Documentation maintenance', slug: 'operations/documentation-maintenance' },
          { label: 'Troubleshooting', slug: 'operations/troubleshooting' },
        ]},
        { label: 'Products and platforms', autogenerate: { directory: 'products' }},
      ],
      customCss: ['./src/styles/custom.css', './src/styles/ui.css'],
      components: {
        Footer: './src/components/DocsFooter.astro',
      },
      editLink: {
        baseUrl: 'https://github.com/strix-engineering-studio/strix-developer/edit/main/',
      },
    }),
  ],
});
