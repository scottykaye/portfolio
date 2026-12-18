const tsParser = require('@typescript-eslint/parser')
const pluginTsEslint = require('@typescript-eslint/eslint-plugin')
const eslintConfigPrettier = require('eslint-config-prettier')
const prettierPlugin = require('eslint-plugin-prettier')

module.exports = [
  {
    ignores: [
      'node_modules',
      '.next',
      'out',
      '**/dist/**',
      '*.d.ts',
      'eslint.config.cjs',
      '**/apps/waku/dist/**',
    ],
  },
  eslintConfigPrettier, // disable all conflicting formatting rules
  {
    files: ['**/*.tsx', '**/*.ts'],
    plugins: {
      '@typescript-eslint': pluginTsEslint,
      prettier: prettierPlugin,
    },
    languageOptions: {
      parser: tsParser,
    },
    rules: {
      ...pluginTsEslint.configs.recommended.rules,
      'prettier/prettier': ['error', { useTabs: true }],
      '@typescript-eslint/await-thenable': 'off',
      '@typescript-eslint/no-array-delete': 'off',
      '@typescript-eslint/no-base-to-string': 'off',
      '@typescript-eslint/no-duplicate-type-constituents': 'off',
    },
  },
]
