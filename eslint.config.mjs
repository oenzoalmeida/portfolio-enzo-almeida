import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'test-results/**',
      'playwright-report/**',
      'assets/site.js',
      'scripts/build-resumes.mjs',
      'scripts/png-indexed.mjs'
    ]
  },
  js.configs.recommended,
  {
    files: ['content/**/*.mjs', 'scripts/**/*.mjs', 'assets/js/core/**/*.mjs', 'tests/**/*.mjs'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.browser
      }
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'error'
    }
  },
  {
    files: ['assets/js/modules/**/*.js'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'script',
      globals: {
        ...globals.browser,
        normalizeText: 'readonly',
        hasTechnologyTag: 'readonly',
        createInitialFilterState: 'readonly',
        hasActiveFilters: 'readonly',
        matchesProject: 'readonly',
        parseFilterParams: 'readonly',
        serializeFilterParams: 'readonly',
        searchEntries: 'readonly'
      }
    },
    rules: {
      'no-unused-vars': [
        'error',
        {
          varsIgnorePattern:
            '^init(?:Navigation|ProjectFilters|CommandPalette|Lightbox|VisualEffects|ProjectDestinations)$',
          argsIgnorePattern: '^_'
        }
      ],
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'error'
    }
  }
];
