import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

// Импортируем рекомендованную конфигурацию Prettier
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),

  // Добавляем рекомендованную конфигурацию Prettier ПОСЛЕДНЕЙ
  eslintPluginPrettierRecommended,

  // Ваши ignores и другие настройки
  {
    ignores: [],
  },
];

export default eslintConfig;
