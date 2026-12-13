const js = require('@eslint/js');
const { defineConfig, globalIgnores } = require('eslint/config');
const prettier = require('eslint-config-prettier/flat');
const reactHooks = require('eslint-plugin-react-hooks');
const ts = require('typescript-eslint');

module.exports = defineConfig([
  globalIgnores([
    '.expo/**',
    'android/**',
    'ios/**',
    'build/**',
    'dist/**',
    'coverage/**',
    'expo-env.d.ts',
    'uniwind-types.d.ts',
  ]),
  js.configs.recommended,
  {
    files: ['*.config.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { __dirname: 'readonly' },
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [ts.configs.recommended, reactHooks.configs.flat.recommended],
    rules: {
      // Metro resolves local images from static require() calls.
      '@typescript-eslint/no-require-imports': ['error', { allow: ['\\.png$'] }],
    },
  },
  prettier,
]);
