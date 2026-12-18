/** Prefix a public-file path with Vite's base. No-op in local preview (`/`). */
export function publicUrl(path: string): string {
  if (!path.startsWith("/")) return path;
  const base = import.meta.env.BASE_URL || "/";
  if (base === "/") return path;
  return `${base.replace(/\/$/, "")}${path}`;
}
