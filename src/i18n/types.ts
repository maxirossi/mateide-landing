import type { ScreenshotId } from '../config/screenshots';

export interface Item { title: string; text: string }

export interface Dictionary {
  meta: { title: string; titleOpenSource: string; description: string; ogAlt: string };
  a11y: { skip: string; nav: string; openMenu: string; closeMenu: string; language: string; home: string };
  nav: { features: string; how: string; screenshots: string; source: string; openSource: string };
  hero: {
    eyebrow: string; eyebrowOpenSource: string; title: [string, string, string]; subtitle: string;
    contribute: string; contributeLead: string; download: string; explore: string; github: string; how: string; caption: string; imageAlt: string;
  };
  features: { title: string; intro: string; items: Item[]; plannedLabel: string; planned: Item };
  how: { title: string; steps: Item[]; treeTitle: string; treeNotes: [string, string, string, string] };
  showcase: {
    title: string; intro: string; tabsLabel: string; enlarge: string; close: string; prev: string; next: string;
    fullscreen: string; viewer: string; shots: Record<ScreenshotId, Item & { tab: string; alt: string }>;
  };
  source: {
    title: [string, string]; text: string; prelaunchTitle: [string, string]; prelaunchText: string;
    repository: string; documentation: string; issues: string; releases: string; contributing: string; license: string;
    contribute: { title: string; intro: string; steps: Item[]; fork: string; issue: string; runTitle: string; requirements: string };
  };
  download: { title: string; downloadFor: string; releases: string; note: string; appImage: string; checksums: string; guide: string };
  footer: { documentation: string; releases: string; report: string; builtBy: string };
  consent: { text: string; accept: string; decline: string };
  notFound: { title: string; text: string; back: string };
}
