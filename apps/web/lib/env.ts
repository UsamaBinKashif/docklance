const DEFAULT_API_URL = 'http://localhost:3000';

/** Nest API base URL (no trailing slash). Server and client safe for public URL only. */
export function getApiBaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL;
  return url.replace(/\/$/, '');
}
