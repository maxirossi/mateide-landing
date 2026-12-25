export type Platform = 'linux' | 'windows' | 'macosArm' | 'macosIntel';

const base = 'https://mateide.com/downloads/v0.1.0-alpha.1';
const file = `${base}/MateIDE-0.1.0-alpha.1`;

// Direct binary URLs. A platform is listed only when it has a URL.
export const downloads: Record<Platform, string> = {
  linux: `${file}-linux-x64.deb`,
  windows: `${file}-windows-x64-setup.exe`,
  macosArm: `${file}-macos-arm64.dmg`,
  macosIntel: `${file}-macos-x64.dmg`,
};

export const platformNames: Record<Platform, string> = {
  linux: 'Linux (.deb)', windows: 'Windows', macosArm: 'macOS (Apple Silicon)', macosIntel: 'macOS (Intel)',
};

export const appImageUrl = `${file}-linux-x64.AppImage`;
export const checksumsUrl = `${base}/SHA256SUMS.txt`;

export const availableDownloads = (Object.keys(downloads) as Platform[]).filter((p) => downloads[p]);
