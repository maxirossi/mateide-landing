import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n';

export const screenshotIds = ['workspace', 'agents', 'flows', 'memory', 'diagrams', 'database'] as const;
export type ScreenshotId = (typeof screenshotIds)[number];

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/screenshots/*/*.webp', { eager: true });

/** Locale-specific capture, falling back to the English folder. */
export function screenshot(id: ScreenshotId, locale: Locale): ImageMetadata {
  const file = files[`../assets/screenshots/${locale}/${id}.webp`] ?? files[`../assets/screenshots/en/${id}.webp`];
  if (!file) throw new Error(`Missing screenshot: ${id}.webp`);
  return file.default;
}
