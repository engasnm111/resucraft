export function sanitizeFilename(rawTitle: string, fallback = 'resucraft-resume'): string {
  const cleaned = rawTitle
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^\w\u0E00-\u0E7F-]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^[_-]+|[_-]+$/g, '');

  const limited = cleaned.slice(0, 80).replace(/[_-]+$/g, '');
  return limited || fallback;
}
