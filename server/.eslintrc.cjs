module.exports = {
  root: true,
  env: { node: true, es2020: true },
  extends: ['eslint:recommended', 'plugin:node/recommended'],
  plugins: ['node', 'security'],
  parserOptions: { ecmaVersion: 2020 },
  rules: {
    'no-process-env': 'off',
    'node/no-unsupported-features/es-syntax': 'off',
    'no-unused-vars': 'warn',
    'no-console': 'off',
    'security/detect-object-injection': 'warn',
    'security/detect-non-literal-regexp': 'warn',
  },
};
