export const FALLBACK_SHARED_APP_URL =
  'https://ais-pre-bu7y2kgk2f5jptuqfdxjy6-918789270521.europe-west2.run.app';

export function resolveDirectAppUrl(origin?: string): string {
  const raw =
    origin ?? (typeof window !== 'undefined' ? window.location.origin : '');
  const trimmed = raw.trim();

  if (!trimmed || trimmed === 'null') {
    return FALLBACK_SHARED_APP_URL;
  }

  if (trimmed.includes('https://ais-dev-')) {
    return trimmed.replace('https://ais-dev-', 'https://ais-pre-');
  }

  return trimmed;
}
