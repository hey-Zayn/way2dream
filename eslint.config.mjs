import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    files: [
      "components/ui/button.tsx",
      "components/ui/card.tsx",
      "components/ui/input.tsx",
      "components/ui/select.tsx",
      "components/ui/section.tsx",
      "components/ui/section-header.tsx",
      "features/landing/**/*.tsx",
    ],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/#[0-9A-Fa-f]{3,8}/]",
          message: "Use a design-system token instead of a hex color literal.",
        },
        {
          selector: "Literal[value=/rounded-(md|lg|xl)/]",
          message: "Use rounded-pill, rounded-card, rounded-media, or rounded-sm.",
        },
        {
          selector: "Literal[value=/rounded-\\[/]",
          message: "Use a design-system radius token instead of an arbitrary radius.",
        },
      ],
    },
  },
]);

export default eslintConfig;
