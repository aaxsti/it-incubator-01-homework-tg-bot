export function fetchWithTimeout(url, options) {
  return fetch(url, { ...options, signal: AbortSignal.timeout(5_000) });
}
