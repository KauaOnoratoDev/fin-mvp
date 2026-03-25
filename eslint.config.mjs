import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import jestPlugin from 'eslint-plugin-jest'; // Adicione isso

export default tseslint.config(
    eslint.configs.recommended,
    ...tseslint.configs.recommended,
    eslintPluginPrettierRecommended,
    {
        // Aplica configurações específicas do Jest apenas para arquivos de teste
        files: ['**/*.test.ts', '**/*.spec.ts'],
        plugins: { jest: jestPlugin },
        languageOptions: {
            globals: jestPlugin.environments.globals.jest,
        },
        rules: {
            ...jestPlugin.configs.recommended.rules,
        },
    },
    {
        rules: {
            'prettier/prettier': 'error',
            '@typescript-eslint/no-unused-vars': 'warn',
        },
    },
);