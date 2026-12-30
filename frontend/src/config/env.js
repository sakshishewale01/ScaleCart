/**
 * Reads and normalizes public frontend configuration from Vite env variables.
 * Only variables prefixed with VITE_ are exposed to browser code.
 */
export function getApiBaseUrl() {
  const raw = import.meta.env.VITE_API_BASE_URL;
  if (!raw || !raw.trim()) {
    throw new Error(
      "Missing VITE_API_BASE_URL. Copy frontend/.env.example to frontend/.env and restart Vite.",
    );
  }
  return raw.trim().replace(/\/+$/, "");
}
