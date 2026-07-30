import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default tseslint.config(
  { ignores: ['build/**', '.react-router/**', 'node_modules/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,

      // D9/D16/P16: SSR-safe rule.
      // Browser globals must not be touched at module scope -- the server
      // evaluates every module during SSR. Use them inside useEffect, event
      // handlers, or lazy initialisers (`useState(() => ...)`) instead.
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'Program > VariableDeclaration > VariableDeclarator > MemberExpression[object.name=/^(window|document|localStorage|sessionStorage|navigator)$/]',
          message:
            'SSR-safe violation: do not read browser globals at module scope. Move it into useEffect / a lazy initialiser / an event handler.',
        },
        {
          selector:
            'Program > ExpressionStatement > CallExpression > MemberExpression[object.name=/^(window|document|localStorage|sessionStorage)$/]',
          message:
            'SSR-safe violation: do not call browser APIs at module scope. Move it into useEffect.',
        },
      ],
    },
  },
);
