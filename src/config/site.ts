export const site = {
  name: 'MateIDE',
  domain: 'https://mateide.com',
  version: '0.1.0-alpha.1',
  matelabsUrl: 'https://matelabs.site/',
  gaId: (import.meta.env.PUBLIC_GA_MEASUREMENT_ID as string | undefined) ?? '',
} as const;
