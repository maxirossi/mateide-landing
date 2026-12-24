// Empty string = the link or button is hidden everywhere. Only set URLs that are actually public.
export const links = {
  github: '',
  documentation: '',
  issues: '',
  releases: '',
  contributing: '',
  license: '',
  social: [] as { label: string; url: string }[],
};

// Set only after checking the LICENSE file of the MateIDE repository (e.g. 'MIT').
export const licenseName = '';

/** The site claims "open source" only when both the public repository and its license are configured. */
export const isOpenSource = Boolean(links.github && licenseName && links.license);
