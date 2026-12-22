import { createId } from '../data/presets';
import {
  DEFAULT_VISIBILITY,
  fontFamilySchema,
  fontSizeTierSchema,
  legacyV1ResumeSchema,
  marginTierSchema,
  resumeBundleSchema,
  resumeDocumentSchema,
  templateIdSchema,
  type CustomGaps,
  type CustomSizes,
  type LegacyV1Resume,
  type ResumeBundle,
  type ResumeDocument,
  type VisibilityMap,
} from '../schemas/resumeSchema';
import { TEMPLATE_METADATA } from '../templates/defaults';
import { sanitizeFilename } from './filename';

export type ImportParseResult =
  | { ok: true; resume: ResumeDocument; migratedFromV1: boolean }
  | { ok: false; code: 'INVALID_JSON' | 'INVALID_SCHEMA'; details: string };

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

function mapLegacySizes(
  rawSizes: Record<string, Record<string, number>> | undefined,
): Record<string, CustomSizes> {
  if (!rawSizes) return {};
  const result: Record<string, CustomSizes> = {};
  for (const [tplKey, values] of Object.entries(rawSizes)) {
    const parsedTpl = templateIdSchema.safeParse(tplKey);
    if (!parsedTpl.success) continue;
    const base = TEMPLATE_METADATA[parsedTpl.data].defaultSizes.medium;
    const merged: CustomSizes = { ...base };
    for (const field of Object.keys(base) as Array<keyof CustomSizes>) {
      const candidate = values[field];
      if (typeof candidate === 'number' && Number.isFinite(candidate)) {
        if (field === 'expLineHeight') {
          merged[field] = Math.max(1, Math.min(3, candidate));
        } else {
          merged[field] = Math.max(5, Math.min(120, candidate));
        }
      }
    }
    result[parsedTpl.data] = merged;
  }
  return result;
}

function mapLegacyGaps(
  rawGaps: Record<string, Record<string, number>> | undefined,
): Record<string, CustomGaps> {
  if (!rawGaps) return {};
  const result: Record<string, CustomGaps> = {};
  for (const [tplKey, values] of Object.entries(rawGaps)) {
    const parsedTpl = templateIdSchema.safeParse(tplKey);
    if (!parsedTpl.success) continue;
    const base = TEMPLATE_METADATA[parsedTpl.data].defaultGaps.normal;
    const merged: CustomGaps = { ...base };
    for (const field of Object.keys(base) as Array<keyof CustomGaps>) {
      const candidate = values[field];
      if (typeof candidate === 'number' && Number.isFinite(candidate)) {
        merged[field] = Math.max(0, Math.min(150, candidate));
      }
    }
    result[parsedTpl.data] = merged;
  }
  return result;
}

function migrateLegacyV1(raw: LegacyV1Resume, fallbackTitle?: string): ResumeDocument {
  const styling = raw.styling;
  const tplParsed = templateIdSchema.safeParse(styling?.template);
  const template = tplParsed.success ? tplParsed.data : 'modern-slate';

  const fontParsed = fontFamilySchema.safeParse(styling?.font_family);
  const fontFamily = fontParsed.success ? fontParsed.data : 'Prompt';

  const sizeParsed = fontSizeTierSchema.safeParse(styling?.font_size);
  const fontSize = sizeParsed.success ? sizeParsed.data : 'medium';

  const marginParsed = marginTierSchema.safeParse(styling?.margins);
  const margins = marginParsed.success ? marginParsed.data : 'normal';

  const primaryColor =
    styling?.primary_color && HEX_COLOR_RE.test(styling.primary_color)
      ? styling.primary_color
      : TEMPLATE_METADATA[template].defaultAccent;

  const visRaw = raw.visibility ?? {};
  const visibility: VisibilityMap = {
    ...DEFAULT_VISIBILITY,
    profileImage: visRaw.profile_image ?? visRaw.profileImage ?? true,
    jobTitle: visRaw.job_title ?? visRaw.jobTitle ?? true,
    summary: visRaw.summary ?? true,
    phone: visRaw.phone ?? true,
    email: visRaw.email ?? true,
    address: visRaw.address ?? true,
    linkedin: visRaw.linkedin ?? true,
    website: visRaw.website ?? true,
    experience: visRaw.experience ?? true,
    education: visRaw.education ?? true,
    skills: visRaw.skills ?? true,
  };

  const photo = raw.profile_image && raw.profile_image.startsWith('data:image/')
    ? raw.profile_image
    : null;

  const hasThai = /[\u0E00-\u0E7F]/.test(`${raw.name ?? ''} ${raw.summary ?? ''}`);

  const profileImageSize =
    typeof styling?.profile_image_size === 'number' &&
    Number.isFinite(styling.profile_image_size) &&
    styling.profile_image_size >= 40 &&
    styling.profile_image_size <= 250
      ? styling.profile_image_size
      : undefined;

  return {
    id: createId(),
    title: (raw.title || fallbackTitle || raw.name || 'Imported Resume').trim(),
    updatedAt: new Date().toISOString(),
    personal: {
      name: raw.name ?? '',
      jobTitle: raw.job_title ?? '',
      summary: raw.summary ?? '',
      profileImage: photo,
      contact: {
        phone: raw.contact?.phone ?? '',
        email: raw.contact?.email ?? '',
        address: raw.contact?.address ?? '',
        linkedin: raw.contact?.linkedin ?? '',
        website: raw.contact?.website ?? '',
      },
    },
    experience: (raw.experience ?? []).map((item) => ({
      id: createId(),
      jobTitle: item.job_title ?? '',
      company: item.company ?? '',
      period: item.period ?? '',
      details: item.details ?? [],
    })),
    education: (raw.education ?? []).map((item) => ({
      id: createId(),
      degree: item.degree ?? '',
      institution: item.institution ?? '',
      period: item.period ?? '',
      gpax: item.gpax ?? '',
    })),
    skills: (raw.skills ?? []).map((item) => ({
      id: createId(),
      category: item.category ?? '',
      items: item.items ?? '',
    })),
    projects: [],
    certifications: [],
    languages: [],
    visibility,
    styling: {
      template,
      primaryColor,
      fontFamily,
      fontSize,
      margins,
      sectionLanguage: hasThai ? 'th' : 'en',
      ...(profileImageSize !== undefined ? { profileImageSize } : {}),
      customSizes: mapLegacySizes(styling?.custom_sizes),
      customGaps: mapLegacyGaps(styling?.custom_gaps),
    },
  };
}

export function createResumeBundle(resume: ResumeDocument): ResumeBundle {
  return {
    format: 'resucraft-resume',
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    resume,
  };
}

export function exportResumeFile(resume: ResumeDocument): void {
  const bundle = createResumeBundle(resume);
  const blob = new Blob([JSON.stringify(bundle, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${sanitizeFilename(resume.title)}.resume.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function parseResumeJson(rawText: string): ImportParseResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    return {
      ok: false,
      code: 'INVALID_JSON',
      details: err instanceof Error ? err.message : 'Unable to parse JSON',
    };
  }

  // 1. Check v2 ResuCraft bundle
  const bundleResult = resumeBundleSchema.safeParse(parsed);
  if (bundleResult.success) {
    return {
      ok: true,
      migratedFromV1: false,
      resume: {
        ...bundleResult.data.resume,
        id: createId(),
        updatedAt: new Date().toISOString(),
      },
    };
  }

  // 2. Check bare v2 ResumeDocument
  const docResult = resumeDocumentSchema.safeParse(parsed);
  if (docResult.success) {
    return {
      ok: true,
      migratedFromV1: false,
      resume: {
        ...docResult.data,
        id: createId(),
        updatedAt: new Date().toISOString(),
      },
    };
  }

  // 3. Check legacy v1 envelope ({ title?, resume_data: {...} }) or raw v1 object
  if (typeof parsed === 'object' && parsed !== null) {
    const obj = parsed as Record<string, unknown>;
    const candidate =
      typeof obj.resume_data === 'object' && obj.resume_data !== null
        ? obj.resume_data
        : parsed;
    const envelopeTitle = typeof obj.title === 'string' ? obj.title : undefined;

    const candidateObj = candidate as Record<string, unknown>;
    const looksLikeLegacy =
      'job_title' in candidateObj ||
      'profile_image' in candidateObj ||
      ('name' in candidateObj && ('experience' in candidateObj || 'education' in candidateObj || 'skills' in candidateObj || 'contact' in candidateObj));

    if (looksLikeLegacy) {
      const legacyResult = legacyV1ResumeSchema.safeParse(candidate);
      if (legacyResult.success) {
        return {
          ok: true,
          migratedFromV1: true,
          resume: migrateLegacyV1(legacyResult.data, envelopeTitle),
        };
      }
    }
  }

  const issueText = bundleResult.error.issues
    .slice(0, 3)
    .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
    .join('; ');

  return {
    ok: false,
    code: 'INVALID_SCHEMA',
    details: issueText || 'Unrecognized resume file format',
  };
}
