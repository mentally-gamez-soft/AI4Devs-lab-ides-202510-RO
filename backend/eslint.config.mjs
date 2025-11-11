import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    files: ["src/**/*.{ts,tsx,js}"],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      globals: { jest: true, node: true },
    },
    ignores: ["dist/**"],
    rules: {
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    },
  },
];
