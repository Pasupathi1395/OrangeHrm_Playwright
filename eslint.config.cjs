// eslint.config.cjs
"use strict";

const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  // Global ignores
  {
    ignores: ["dist/**", "build/**", "node_modules/**", "coverage/**"],
  },

  // Base JS recommended rules
  js.configs.recommended,

  // Main config for source files
  {
    files: ["**/*.{js,cjs,mjs}"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: {
        ...globals.node,
        ...globals.es2021,
      },
    },
    rules: {
      // Possible errors
      "no-console": "warn",
      "no-debugger": "error",
      "no-duplicate-imports": "error",

      // Best practices
      "eqeqeq": ["error", "always"],
      "no-var": "error",
      "prefer-const": "error",
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "no-shadow": "warn",

      // Style
      "semi": ["error", "always"],
      "quotes": ["error", "double"],
      "indent": ["error", 2],
      "comma-dangle": ["error", "always-multiline"],
      "arrow-parens": ["error", "always"],
    },
  },

  // Test files
  {
    files: ["**/*.test.{js,cjs}", "**/*.spec.{js,cjs}", "tests/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
    rules: {
      "no-console": "off",
    },
  },
];