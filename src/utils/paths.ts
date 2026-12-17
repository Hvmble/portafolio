export function withBase(path: string): string {
  if (!path || /^(https?:|mailto:|tel:|#|data:)/.test(path)) return path;
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
