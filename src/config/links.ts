const repo = 'https://github.com/maxirossi/mateide';

// Empty string = the link or button is hidden everywhere. Only set URLs that are actually public.
export const links = {
  github: repo,
  documentation: `${repo}#readme`,
  issues: `${repo}/issues`,
  releases: '',
  contributing: `${repo}/pulls`,
  fork: `${repo}/fork`,
  license: `${repo}/blob/main/LICENSE`,
  social: [] as { label: string; url: string }[],
};

// Set only after checking the LICENSE file of the MateIDE repository.
export const licenseName = 'MIT';

/** The site claims "open source" only when both the public repository and its license are configured. */
export const isOpenSource = Boolean(links.github && licenseName && links.license);

/** How to run MateIDE from source, as documented in its README. */
export const runFromSource = [`git clone ${repo}.git`, 'cd mateide', 'npm install', 'npm run dev'];
