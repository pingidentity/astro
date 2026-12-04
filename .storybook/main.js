/** @type { import('@storybook/react-vite').StorybookConfig } */
import { fileURLToPath } from 'node:url';

// Cross-project story/docs content (e.g. Onyx Tokens pages from
// @pingux/storybook-docs) is compiled into this single storybook build.
const libPath = p => fileURLToPath(new URL(p, import.meta.url));

const config = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
    '../../storybook-docs/src/**/*.mdx',
    '../../storybook-docs/src/**/*.stories.@(js|jsx|ts|tsx)',
  ],

  addons: [
    '@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-designs', '@storybook/addon-mcp',
  ],

  viteFinal: async config => {
    return {
      ...config,
      plugins: [
        ...(config.plugins || []),
        {
          name: 'fix-mdx-react-shim',
          enforce: 'pre',
          resolveId(source) {
            if (source.includes('mdx-react-shim.js') && source.startsWith('file://')) {
              return new URL(source).pathname;
            }
            return null;
          },
        },
      ],
      resolve: {
        ...config.resolve,
        alias: {
          ...config.resolve?.alias,
          // Bare imports of the workspace packages do not resolve from the
          // source tree (their package.json entry points exist only in the
          // published tarball), so point them at the source/built entries.
          '@pingux/astro': libPath('../../astro/src/index.ts'),
          '@pingux/onyx-tokens': libPath('../../onyx-tokens/build/index.ts'),
        },
      },
    };
  },

  build: {
    test: {
      disableMDXjsx: true,
    },
  },

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  staticDirs: ['../public'],

  docs: {
    autodocs: 'tag',
  },
};

export default config;
