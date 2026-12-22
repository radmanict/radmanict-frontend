const DEFAULT_ACADEMY_API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

/** Resolve backend storage paths against the API origin, not the frontend origin. */
export function resolveAcademyMediaUrl(path: string | null | undefined, apiBase = DEFAULT_ACADEMY_API): string {
  if (!path) return "";
  try { return new URL(path, apiBase).toString(); }
  catch { return path; }
}
