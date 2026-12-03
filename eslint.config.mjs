import next from 'eslint-config-next/core-web-vitals';

export default [
  ...next,
  { ignores: ['.next/', 'node_modules/', 'video-src/', '.data/'] },
  { rules: { 'no-unused-vars': ['warn', { argsIgnorePattern: '^_', caughtErrors: 'none' }], eqeqeq: 'warn', 'import/no-anonymous-default-export': 'off',
    // Used on purpose: browser-only data is read after the page loads.
    'react-hooks/set-state-in-effect': 'off', '@next/next/no-img-element': 'off' } },
];
