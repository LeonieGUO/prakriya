/**
 * Resolves static public/ asset paths reliably across both local desktop (/)
 * and GitHub Pages subpath (/prakriya/) deployments.
 */
export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `./${clean}`;
}
