import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: ['node_modules/**', 'vendor/**', '.astro/**', 'dist/**', 'release/**', 'scripts/**', 'site/_astro/**', 'site/index.html', 'public/paper-doll-studio/**'],
  },
);
