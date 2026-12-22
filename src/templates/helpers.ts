import type { ResumeDocument } from '../schemas/resumeSchema';

export function getInitials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return 'RC';
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    const first = Array.from(parts[0] ?? '')[0] ?? '';
    const last = Array.from(parts[parts.length - 1] ?? '')[0] ?? '';
    return `${first}${last}`.toUpperCase() || 'RC';
  }
  return Array.from(trimmed).slice(0, 2).join('').toUpperCase() || 'RC';
}

export function stripProtocol(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
}

export function hasAnyVisibleContact(resume: ResumeDocument): boolean {
  const { contact } = resume.personal;
  const { visibility } = resume;
  return Boolean(
    (contact.phone && visibility.phone) ||
      (contact.email && visibility.email) ||
      (contact.address && visibility.address) ||
      (contact.linkedin && visibility.linkedin) ||
      (contact.website && visibility.website),
  );
}

export function getVisibleBullets(details: string[]): string[] {
  return details.map((d) => d.trim()).filter(Boolean);
}

export function splitSkills(items: string): string[] {
  return items
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}
