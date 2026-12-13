// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'UNOM CS Notes',
  tagline: 'Structured Lecture Notes for University of Madras BCA & B.Sc CS',
  favicon: 'img/favicon.ico',

  future: {
    v4: true, // keep this line if it is already in your file
    experimental_faster: {
      swcHtmlMinimizer: false,
    },
  },

  url: 'https://unom-cs-notes.example.com',
  baseUrl: '/',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  clientModules: ['./src/clientModules/d3Transition.js'],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
      ({
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: '/',
      }),
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'UNOM CS Notes',
        logo: {
          alt: 'UNOM CS Notes Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'notesSidebar',
            position: 'left',
            label: 'Lecture Notes',
          },
          {
            to: '/bca/sem-2/120c2a-oop-cpp/unit-1/overview',
            label: '120C2A: OOP in C++',
            position: 'left',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Syllabus & Notes',
            items: [
              {
                label: 'Home',
                to: '/',
              },
              {
                label: 'Unit 1: OOP Concepts & C++ Basics',
                to: '/bca/sem-2/120c2a-oop-cpp/unit-1/overview',
              },
            ],
          },
        ],
        copyright: `Copyright © 2026 UNOM CS Notes.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['c', 'cpp'],
      },
    }),
};

export default config;
