const DEFAULT_ACADEMY_API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

/**
 * Resolve academy media against the backend API. Legacy /storage/academy URLs
 * are rewritten to the API media endpoint so existing uploads do not depend
 * on the web server's public/storage symlink.
 */
export function resolveAcademyMediaUrl(path: string | null | undefined, apiBase = DEFAULT_ACADEMY_API): string {
  if (!path) return "";
  try {
    const apiOrigin = new URL(apiBase);
    const resolved = new URL(path, apiOrigin);
    if (resolved.pathname.startsWith("/storage/academy/")) {
      const relativePath = resolved.pathname.slice("/storage/academy/".length);
      resolved.pathname = "/api/v1/academy-media/academy/" + relativePath;
      resolved.search = "";
      resolved.hash = "";
      resolved.protocol = apiOrigin.protocol;
      resolved.host = apiOrigin.host;
    }
    return resolved.toString();
  } catch {
    return path;
  }
}
