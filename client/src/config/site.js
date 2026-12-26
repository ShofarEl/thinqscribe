const buildHost = 'build.thescriberesearch.com';
const mainOrigin = 'https://www.thescriberesearch.com';

export const buildPath = '/build';
export const isBuildHost = window.location.hostname === buildHost;
export const buildHome = isBuildHost ? '/' : buildPath;

export function mainSiteLink(path) {
  return isBuildHost ? `${mainOrigin}${path}` : path;
}
