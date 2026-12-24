export type Platform = 'linux' | 'windows' | 'macos';

// Direct binary URLs. A platform is listed only when it has a URL.
export const downloads: Record<Platform, string> = { linux: '', windows: '', macos: '' };

export const platformNames: Record<Platform, string> = { linux: 'Linux', windows: 'Windows', macos: 'macOS' };

export const availableDownloads = (Object.keys(downloads) as Platform[]).filter((p) => downloads[p]);
