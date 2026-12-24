import { en } from './en';
import { es } from './es';

export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const dictionaries = { en, es };
export const localePath: Record<Locale, string> = { en: '/', es: '/es/' };
