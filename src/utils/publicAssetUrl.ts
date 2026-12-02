/** Public static files from `public/` with Vite `base` (GitHub Pages subpath-safe). */
export function publicAssetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL;
  const path = relativePath.replace(/^\//, "");
  return `${base}${path}`;
}