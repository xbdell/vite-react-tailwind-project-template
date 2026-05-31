import eslintReact from "@eslint-react/eslint-plugin";
import eslintJs from "@eslint/js";
import { defineConfig } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import { ESLint } from "eslint";

export default defineConfig([
    { ignores: ["coverage/**"] },
    {
        files: ["**/*.ts", "**/*.tsx"],

        // Extend recommended rule sets from:
        // 1. ESLint JS's recommended rules
        // 2. TypeScript ESLint recommended rules
        // 3. ESLint React's recommended-typescript rules
        extends: [
            eslintJs.configs.recommended,
            tseslint.configs.recommended,
            eslintReact.configs["recommended-typescript"],
        ],

        // Configure language/parsing options
        languageOptions: {
            // Use TypeScript ESLint parser for TypeScript files
            parser: tseslint.parser,
            parserOptions: {
                projectService: {
                    allowDefaultProject: ["eslint.config.ts"],
                },
                tsconfigRootDir: import.meta.dirname,
            },
        },

        plugins: {
            "react-refresh": reactRefresh,
            "react-hooks": reactHooks as ESLint.Plugin,
        },

        // Custom rule overrides (modify rule levels or disable rules)
        rules: {
            ...reactHooks.configs.recommended.rules,
            "@eslint-react/no-missing-key": "warn",
            "react-refresh/only-export-components": [
                "warn",
                { allowConstantExport: true },
            ],
        },
    },
]);
