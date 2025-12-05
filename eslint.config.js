import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import jest from 'eslint-plugin-jest'
import globals from 'globals'

export default [
    {
        ignores: ['node_modules', 'dist', 'build', 'indice.json', 'docs'] // reemplaza .eslintignore
    },
    js.configs.recommended,
    {
        files: ['**/*.{ts,tsx}'],
        languageOptions: {
            parser: tsParser,
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {...globals.node}
        },
        plugins: {
            '@typescript-eslint': tsPlugin
        },
        rules: {
            // activa las reglas recomendadas del plugin
            ...tsPlugin.configs.recommended.rules,
            quotes: ['error', 'single'],
            '@typescript-eslint/no-unused-vars': ['warn'],
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/no-explicit-any': 'off'
        }
    },
    {
        files: ['**/*.test.{ts,tsx,js}'],
        plugins: {
            jest
        },
        languageOptions: {
            globals: jest.environments.globals.globals
        },
        rules: {
            ...jest.configs.recommended.rules
        }
    }
    // , prettier // si quieres desactivar conflictos con Prettier (usa plugin:prettier)
];
