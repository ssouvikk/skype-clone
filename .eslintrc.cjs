module.exports = {
  root: true,
  env: { es2022: true, node: true, browser: true },
  parser: "@typescript-eslint/parser",
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  plugins: ["@typescript-eslint", "react", "react-hooks", "import"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:import/recommended",
    "plugin:import/typescript",
    "prettier",
  ],
  /* Add TypeScript resolver so import plugin can resolve path aliases in monorepo */
  settings: {
    react: { version: "detect" },
    "import/resolver": {
      typescript: {
        // adjust these paths to match your monorepo tsconfig locations
        project: [
          "./tsconfig.base.json",
          "./apps/*/tsconfig.json",
          "./packages/*/tsconfig.json",
        ],
      },
    },
  },
  ignorePatterns: ["dist", "build", "node_modules"],
  rules: {
    "import/order": ["error", { "newlines-between": "always" }],
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
  },
  /* Per-package / file overrides — enable type-aware linting where appropriate */
  overrides: [
    {
      files: ["apps/backend/**/*.ts", "packages/**/src/**/*.ts"],
      parserOptions: {
        project: ["./apps/backend/tsconfig.json", "./tsconfig.base.json"],
      },
      env: { node: true },
      rules: {
        // allow console in backend dev entrypoints; change to "error" for prod policy
        "no-console": "off",
      },
    },
    {
      files: ["apps/web/**/*.{ts,tsx}"],
      parserOptions: {
        project: ["./apps/web/tsconfig.json", "./tsconfig.base.json"],
      },
      env: { browser: true },
      rules: {
        // prop-types are unnecessary when using TypeScript
        "react/prop-types": "off",
      },
    },
  ],
};
