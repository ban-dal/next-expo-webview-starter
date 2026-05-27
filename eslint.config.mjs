import oxfmt from "eslint-plugin-oxfmt";

export default [
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/.expo/**",
      "**/.turbo/**",
      "**/dist/**",
      "**/coverage/**",
      "**/*.tsbuildinfo",
    ],
  },
  {
    ...oxfmt.configs.recommended,
    files: ["**/*.{js,jsx,ts,tsx,mjs,cjs}"],
  },
];
