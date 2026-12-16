/**
 * Resolve a public asset path against the Vite base URL so the same source works
 * at `/` in development and under a sub-path (for example GitHub Pages).
 */
export function asset(path: string): string {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
