import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://developer.strix.website',
  integrations: [
    starlight({
      title: {
        en: 'Strix Developer Documentation',
        es: 'Documentación para desarrolladores de Strix',
        ja: 'Strix 開発者ドキュメント',
        'pt-br': 'Documentação para desenvolvedores da Strix',
        'zh-cn': 'Strix 开发者文档',
        ru: 'Документация разработчика Strix',
        fr: 'Documentation développeur Strix',
        ko: 'Strix 개발자 문서',
        de: 'Strix-Entwicklerdokumentation',
      },
      description: {
        en: 'Technical documentation for Strix Engineering Studio.',
        es: 'Documentación técnica de Strix Engineering Studio.',
        ja: 'Strix Engineering Studio の技術ドキュメント。',
        'pt-br': 'Documentação técnica da Strix Engineering Studio.',
        'zh-cn': 'Strix Engineering Studio 技术文档。',
        ru: 'Техническая документация Strix Engineering Studio.',
        fr: 'Documentation technique de Strix Engineering Studio.',
        ko: 'Strix Engineering Studio 기술 문서.',
        de: 'Technische Dokumentation von Strix Engineering Studio.',
      },
      defaultLocale: 'en',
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
      customCss: ['./src/styles/custom.css'],
      components: {
        Footer: './src/components/DocsFooter.astro',
      },
      editLink: {
        baseUrl: 'https://github.com/strix-engineering-studio/strix-developer/edit/main/',
      },
    }),
  ],
});
