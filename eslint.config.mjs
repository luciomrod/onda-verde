import { dirname } from "path";
import { fileURLToPath } from "url";
import js from "@eslint/js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default [
  js.configs.recommended,
  {
    ignores: [
      ".next/*",
      "node_modules/*",
      "out/*",
      ".vercel/*",
      "public/*"
    ],
  },
  {
    rules: {
      "no-unused-vars": "off",
      "no-undef": "off"
    },
  },
];
