/**
 * Resolves a local public asset path against Vite's configured BASE_URL
 * (e.g. "/2years-Anni/" on GitHub Pages or "/" in local previews).
 */
export function assetPath(path: string): string {
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^(\.\/|\/)+/, '');

  return `${normalizedBase}${normalizedPath}`;
}
