import { en } from './en';
import { es } from './es';

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const dictionaries = { en, es };
export const localePath: Record<Locale, string> = { es: '/', en: '/en/' };
