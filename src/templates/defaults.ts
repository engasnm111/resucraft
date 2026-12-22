import type {
  CustomGaps,
  CustomSizes,
  FontSizeTier,
  MarginTier,
  ResumeStyling,
  TemplateId,
} from '../schemas/resumeSchema';

export interface TemplateMetadata {
  id: TemplateId;
  name: string;
  tag: { en: string; th: string };
  description: { en: string; th: string };
  defaultPhotoSize: number;
  defaultAccent: string;
  defaultSizes: Record<FontSizeTier, CustomSizes>;
  defaultGaps: Record<MarginTier, CustomGaps>;
}

const MODERN_SLATE_SIZES: Record<FontSizeTier, CustomSizes> = {
  small: {
    name: 28,
    title: 12.5,
    sectionHeading: 10.5,
    summaryBody: 11,
    contactLabel: 9,
    contactValue: 10.5,
    expTitle: 12.5,
    expCompany: 10.5,
    expPeriod: 10,
    expDetails: 10.5,
    expLineHeight: 1.4,
    eduDegree: 11,
    eduInst: 10,
    eduPeriod: 9.5,
    skillCat: 10.5,
    skillItems: 10.5,
  },
  medium: {
    name: 34,
    title: 14,
    sectionHeading: 11.5,
    summaryBody: 12,
    contactLabel: 9.5,
    contactValue: 11.5,
    expTitle: 14,
    expCompany: 11.5,
    expPeriod: 10.5,
    expDetails: 11.5,
    expLineHeight: 1.5,
    eduDegree: 12,
    eduInst: 10.5,
    eduPeriod: 10,
    skillCat: 11,
    skillItems: 11,
  },
  large: {
    name: 40,
    title: 16,
    sectionHeading: 13,
    summaryBody: 13,
    contactLabel: 10.5,
    contactValue: 12.5,
    expTitle: 15.5,
    expCompany: 12.5,
    expPeriod: 11.5,
    expDetails: 12.5,
    expLineHeight: 1.65,
    eduDegree: 13,
    eduInst: 11.5,
    eduPeriod: 11,
    skillCat: 12,
    skillItems: 12,
  },
};

const EDITORIAL_SIZES: Record<FontSizeTier, CustomSizes> = {
  small: {
    name: 26,
    title: 11.5,
    sectionHeading: 11,
    summaryBody: 10.5,
    contactLabel: 9,
    contactValue: 10,
    expTitle: 12,
    expCompany: 10.5,
    expPeriod: 9.5,
    expDetails: 10.5,
    expLineHeight: 1.4,
    eduDegree: 11,
    eduInst: 10.5,
    eduPeriod: 9.5,
    skillCat: 10.5,
    skillItems: 10.5,
  },
  medium: {
    name: 32,
    title: 13,
    sectionHeading: 12,
    summaryBody: 11.5,
    contactLabel: 9.5,
    contactValue: 11,
    expTitle: 13.5,
    expCompany: 11,
    expPeriod: 10,
    expDetails: 11.5,
    expLineHeight: 1.5,
    eduDegree: 12,
    eduInst: 11,
    eduPeriod: 10,
    skillCat: 11,
    skillItems: 11,
  },
  large: {
    name: 38,
    title: 14.5,
    sectionHeading: 13.5,
    summaryBody: 13,
    contactLabel: 10.5,
    contactValue: 12,
    expTitle: 15,
    expCompany: 12,
    expPeriod: 11,
    expDetails: 12.5,
    expLineHeight: 1.65,
    eduDegree: 13,
    eduInst: 12,
    eduPeriod: 11,
    skillCat: 12,
    skillItems: 12,
  },
};

const TECH_SIZES: Record<FontSizeTier, CustomSizes> = {
  small: {
    name: 24,
    title: 11.5,
    sectionHeading: 10.5,
    summaryBody: 10.5,
    contactLabel: 9,
    contactValue: 10,
    expTitle: 12,
    expCompany: 10.5,
    expPeriod: 9.5,
    expDetails: 10.5,
    expLineHeight: 1.4,
    eduDegree: 11,
    eduInst: 10,
    eduPeriod: 9.5,
    skillCat: 10.5,
    skillItems: 9.5,
  },
  medium: {
    name: 29,
    title: 13,
    sectionHeading: 11.5,
    summaryBody: 11.5,
    contactLabel: 9.5,
    contactValue: 11,
    expTitle: 13,
    expCompany: 11,
    expPeriod: 10,
    expDetails: 11.5,
    expLineHeight: 1.5,
    eduDegree: 11.5,
    eduInst: 10.5,
    eduPeriod: 10,
    skillCat: 11,
    skillItems: 10,
  },
  large: {
    name: 34,
    title: 14.5,
    sectionHeading: 13,
    summaryBody: 12.5,
    contactLabel: 10.5,
    contactValue: 12,
    expTitle: 14.5,
    expCompany: 12,
    expPeriod: 11,
    expDetails: 12.5,
    expLineHeight: 1.65,
    eduDegree: 12.5,
    eduInst: 11.5,
    eduPeriod: 11,
    skillCat: 12,
    skillItems: 11,
  },
};

const CREATIVE_SIZES: Record<FontSizeTier, CustomSizes> = {
  small: {
    name: 19,
    title: 10.5,
    sectionHeading: 10.5,
    summaryBody: 10.5,
    contactLabel: 9,
    contactValue: 10,
    expTitle: 12,
    expCompany: 10,
    expPeriod: 9.5,
    expDetails: 10.5,
    expLineHeight: 1.4,
    eduDegree: 11,
    eduInst: 10,
    eduPeriod: 9.5,
    skillCat: 10,
    skillItems: 10.5,
  },
  medium: {
    name: 22,
    title: 11.5,
    sectionHeading: 11.5,
    summaryBody: 11.5,
    contactLabel: 9.5,
    contactValue: 10.5,
    expTitle: 13,
    expCompany: 10.5,
    expPeriod: 10,
    expDetails: 11.5,
    expLineHeight: 1.5,
    eduDegree: 11.5,
    eduInst: 10.5,
    eduPeriod: 10,
    skillCat: 11,
    skillItems: 11,
  },
  large: {
    name: 26,
    title: 13,
    sectionHeading: 13,
    summaryBody: 12.5,
    contactLabel: 10.5,
    contactValue: 11.5,
    expTitle: 14.5,
    expCompany: 12,
    expPeriod: 11,
    expDetails: 12.5,
    expLineHeight: 1.65,
    eduDegree: 12.5,
    eduInst: 11.5,
    eduPeriod: 11,
    skillCat: 12,
    skillItems: 12,
  },
};

const STANDARD_GAPS: Record<MarginTier, CustomGaps> = {
  compact: {
    mainSection: 16,
    sidebarSection: 16,
    expItem: 11,
    eduItem: 8,
    skillItem: 8,
    contactItem: 6,
    sidebarPadding: 20,
  },
  normal: {
    mainSection: 24,
    sidebarSection: 24,
    expItem: 16,
    eduItem: 12,
    skillItem: 10,
    contactItem: 8,
    sidebarPadding: 26,
  },
  spacious: {
    mainSection: 34,
    sidebarSection: 32,
    expItem: 24,
    eduItem: 16,
    skillItem: 14,
    contactItem: 11,
    sidebarPadding: 34,
  },
};

const COMPACT_EDITORIAL_GAPS: Record<MarginTier, CustomGaps> = {
  compact: {
    mainSection: 14,
    sidebarSection: 12,
    expItem: 10,
    eduItem: 6,
    skillItem: 6,
    contactItem: 6,
    sidebarPadding: 18,
  },
  normal: {
    mainSection: 20,
    sidebarSection: 18,
    expItem: 14,
    eduItem: 10,
    skillItem: 8,
    contactItem: 8,
    sidebarPadding: 26,
  },
  spacious: {
    mainSection: 28,
    sidebarSection: 24,
    expItem: 20,
    eduItem: 14,
    skillItem: 12,
    contactItem: 11,
    sidebarPadding: 34,
  },
};

export const TEMPLATE_METADATA: Record<TemplateId, TemplateMetadata> = {
  'modern-slate': {
    id: 'modern-slate',
    name: 'Modern Slate',
    tag: { en: 'Two-Column', th: 'สองคอลัมน์' },
    description: {
      en: 'High-contrast dark sidebar paired with a crisp editorial main canvas.',
      th: 'แถบข้างสีเข้มตัดกับพื้นหลักสีขาว สะอาดตาและทันสมัย',
    },
    defaultPhotoSize: 116,
    defaultAccent: '#10b981',
    defaultSizes: MODERN_SLATE_SIZES,
    defaultGaps: STANDARD_GAPS,
  },
  'ivory-minimal': {
    id: 'ivory-minimal',
    name: 'Ivory Minimalist',
    tag: { en: 'Serif Classic', th: 'คลาสสิก' },
    description: {
      en: 'Centered serif typography on warm ivory paper for academic and legal roles.',
      th: 'จัดกึ่งกลางด้วยฟอนต์เซอริฟบนพื้นสีงาช้าง เหมาะกับสายวิชาการและองค์กร',
    },
    defaultPhotoSize: 96,
    defaultAccent: '#0f766e',
    defaultSizes: EDITORIAL_SIZES,
    defaultGaps: COMPACT_EDITORIAL_GAPS,
  },
  'tech-emerald': {
    id: 'tech-emerald',
    name: 'Tech Emerald',
    tag: { en: 'Engineering', th: 'สายเทค' },
    description: {
      en: 'Dark banner header, timeline work history, and scannable skill pills.',
      th: 'เฮดเดอร์สีเข้มพร้อมเส้นไทม์ไลน์ประสบการณ์และป้ายทักษะอ่านง่าย',
    },
    defaultPhotoSize: 100,
    defaultAccent: '#10b981',
    defaultSizes: TECH_SIZES,
    defaultGaps: STANDARD_GAPS,
  },
  'creative-lavender': {
    id: 'creative-lavender',
    name: 'Creative Lavender',
    tag: { en: 'Design', th: 'สายครีเอทีฟ' },
    description: {
      en: 'Accent top rule, framed left profile column, and two-column skills grid.',
      th: 'แถบไล่สีด้านบน รูปโปรไฟล์มีกรอบวงแหวน และตารางทักษะสองคอลัมน์',
    },
    defaultPhotoSize: 106,
    defaultAccent: '#7c3aed',
    defaultSizes: CREATIVE_SIZES,
    defaultGaps: STANDARD_GAPS,
  },
  'ats-classic': {
    id: 'ats-classic',
    name: 'ATS Classic',
    tag: { en: 'ATS-Ready', th: 'ผ่านระบบ ATS' },
    description: {
      en: 'Single-column linear hierarchy built for maximum readability and parsing.',
      th: 'โครงสร้างคอลัมน์เดียวอ่านเรียงลำดับชัดเจน เป็นมิตรกับระบบคัดกรอง ATS',
    },
    defaultPhotoSize: 84,
    defaultAccent: '#0f172a',
    defaultSizes: EDITORIAL_SIZES,
    defaultGaps: COMPACT_EDITORIAL_GAPS,
  },
  'executive-grid': {
    id: 'executive-grid',
    name: 'Executive Grid',
    tag: { en: 'Leadership', th: 'สายบริหาร' },
    description: {
      en: 'Structured executive header with a balanced 2/3 experience and 1/3 info rail.',
      th: 'หัวกระดาษสไตล์ผู้บริหาร พร้อมโครงสร้างสัดส่วน 2/3 และ 1/3 ที่สมดุล',
    },
    defaultPhotoSize: 102,
    defaultAccent: '#0369a1',
    defaultSizes: TECH_SIZES,
    defaultGaps: STANDARD_GAPS,
  },
};

export const TEMPLATE_LIST: TemplateMetadata[] = [
  TEMPLATE_METADATA['modern-slate'],
  TEMPLATE_METADATA['ivory-minimal'],
  TEMPLATE_METADATA['tech-emerald'],
  TEMPLATE_METADATA['creative-lavender'],
  TEMPLATE_METADATA['ats-classic'],
  TEMPLATE_METADATA['executive-grid'],
];

export const ACCENT_SWATCHES = [
  { name: 'Emerald', hex: '#10b981' },
  { name: 'Teal', hex: '#0f766e' },
  { name: 'Ocean', hex: '#0369a1' },
  { name: 'Indigo', hex: '#4f46e5' },
  { name: 'Violet', hex: '#7c3aed' },
  { name: 'Rose', hex: '#be123c' },
  { name: 'Amber', hex: '#b45309' },
  { name: 'Slate', hex: '#0f172a' },
] as const;

export const FONT_FAMILY_OPTIONS = [
  { value: 'Prompt', label: 'Prompt', note: { en: 'Modern geometric (TH/EN)', th: 'โมเดิร์น ไร้หัว (ไทย/อังกฤษ)' } },
  { value: 'Sarabun', label: 'Sarabun', note: { en: 'Formal looped (TH/EN)', th: 'ทางการ มีหัว (ไทย/อังกฤษ)' } },
  { value: 'Noto Sans Thai', label: 'Noto Sans Thai', note: { en: 'Clean neutral (TH/EN)', th: 'สะอาดตา อ่านง่าย (ไทย/อังกฤษ)' } },
  { value: 'Inter', label: 'Inter', note: { en: 'Crisp international sans', th: 'สไตล์สากล คมชัด' } },
  { value: 'Lora', label: 'Lora', note: { en: 'Classic editorial serif', th: 'เซอริฟ คลาสสิก' } },
  { value: 'Playfair Display', label: 'Playfair Display', note: { en: 'Display editorial serif', th: 'เซอริฟ หรูหรา' } },
] as const;

export const FONT_CSS_MAP: Record<string, string> = {
  Prompt: "'Prompt', 'Noto Sans Thai', sans-serif",
  Sarabun: "'Sarabun', 'Noto Sans Thai', sans-serif",
  'Noto Sans Thai': "'Noto Sans Thai', 'Inter', sans-serif",
  Inter: "'Inter', 'Noto Sans Thai', sans-serif",
  Lora: "'Lora', 'Sarabun', serif",
  'Playfair Display': "'Playfair Display', 'Sarabun', serif",
};

export function resolveTemplateSizes(styling: ResumeStyling): CustomSizes {
  const meta = TEMPLATE_METADATA[styling.template];
  const base = meta.defaultSizes[styling.fontSize];
  const custom = styling.customSizes[styling.template];
  if (!custom) {
    return { ...base };
  }
  return { ...base, ...custom };
}

export function resolveTemplateGaps(styling: ResumeStyling): CustomGaps {
  const meta = TEMPLATE_METADATA[styling.template];
  const base = meta.defaultGaps[styling.margins];
  const custom = styling.customGaps[styling.template];
  if (!custom) {
    return { ...base };
  }
  return { ...base, ...custom };
}

export function resolvePhotoSize(styling: ResumeStyling): number {
  const meta = TEMPLATE_METADATA[styling.template];
  const raw = styling.profileImageSize;
  if (typeof raw === 'number' && Number.isFinite(raw) && raw >= 40 && raw <= 250) {
    return Math.round(raw);
  }
  return meta.defaultPhotoSize;
}

export const MARGIN_PADDING_PX: Record<MarginTier, number> = {
  compact: 22,
  normal: 32,
  spacious: 44,
};
