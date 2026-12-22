import { z } from 'zod';

export const templateIdSchema = z.enum([
  'modern-slate',
  'ivory-minimal',
  'tech-emerald',
  'creative-lavender',
  'ats-classic',
  'executive-grid',
]);
export type TemplateId = z.infer<typeof templateIdSchema>;

export const fontFamilySchema = z.enum([
  'Prompt',
  'Sarabun',
  'Noto Sans Thai',
  'Inter',
  'Lora',
  'Playfair Display',
]);
export type FontFamily = z.infer<typeof fontFamilySchema>;

export const fontSizeTierSchema = z.enum(['small', 'medium', 'large']);
export type FontSizeTier = z.infer<typeof fontSizeTierSchema>;

export const marginTierSchema = z.enum(['compact', 'normal', 'spacious']);
export type MarginTier = z.infer<typeof marginTierSchema>;

export const languageSchema = z.enum(['en', 'th']);
export type AppLanguage = z.infer<typeof languageSchema>;

export const themeModeSchema = z.enum(['dark', 'light']);
export type ThemeMode = z.infer<typeof themeModeSchema>;

const boundedPx = z.number().finite().min(5).max(120);
const boundedGap = z.number().finite().min(0).max(150);

export const customSizesSchema = z.object({
  name: boundedPx,
  title: boundedPx,
  sectionHeading: boundedPx,
  summaryBody: boundedPx,
  contactLabel: boundedPx,
  contactValue: boundedPx,
  expTitle: boundedPx,
  expCompany: boundedPx,
  expPeriod: boundedPx,
  expDetails: boundedPx,
  expLineHeight: z.number().finite().min(1).max(3),
  eduDegree: boundedPx,
  eduInst: boundedPx,
  eduPeriod: boundedPx,
  skillCat: boundedPx,
  skillItems: boundedPx,
});
export type CustomSizes = z.infer<typeof customSizesSchema>;

export const customGapsSchema = z.object({
  mainSection: boundedGap,
  sidebarSection: boundedGap,
  expItem: boundedGap,
  eduItem: boundedGap,
  skillItem: boundedGap,
  contactItem: boundedGap,
  sidebarPadding: boundedGap,
});
export type CustomGaps = z.infer<typeof customGapsSchema>;

export const visibilitySchema = z.object({
  profileImage: z.boolean(),
  jobTitle: z.boolean(),
  summary: z.boolean(),
  phone: z.boolean(),
  email: z.boolean(),
  address: z.boolean(),
  linkedin: z.boolean(),
  website: z.boolean(),
  experience: z.boolean(),
  education: z.boolean(),
  skills: z.boolean(),
  projects: z.boolean(),
  certifications: z.boolean(),
  languages: z.boolean(),
});
export type VisibilityMap = z.infer<typeof visibilitySchema>;
export type VisibilityKey = keyof VisibilityMap;

export const contactInfoSchema = z.object({
  phone: z.string(),
  email: z.string(),
  address: z.string(),
  linkedin: z.string(),
  website: z.string(),
});
export type ContactInfo = z.infer<typeof contactInfoSchema>;

export const personalInfoSchema = z.object({
  name: z.string(),
  jobTitle: z.string(),
  summary: z.string(),
  profileImage: z.string().nullable(),
  contact: contactInfoSchema,
});
export type PersonalInfo = z.infer<typeof personalInfoSchema>;

export const experienceItemSchema = z.object({
  id: z.string().min(1),
  jobTitle: z.string(),
  company: z.string(),
  period: z.string(),
  details: z.array(z.string()),
});
export type ExperienceItem = z.infer<typeof experienceItemSchema>;

export const educationItemSchema = z.object({
  id: z.string().min(1),
  degree: z.string(),
  institution: z.string(),
  period: z.string(),
  gpax: z.string(),
});
export type EducationItem = z.infer<typeof educationItemSchema>;

export const skillItemSchema = z.object({
  id: z.string().min(1),
  category: z.string(),
  items: z.string(),
});
export type SkillItem = z.infer<typeof skillItemSchema>;

export const projectItemSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  role: z.string(),
  period: z.string(),
  url: z.string(),
  description: z.string(),
});
export type ProjectItem = z.infer<typeof projectItemSchema>;

export const certificationItemSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  issuer: z.string(),
  year: z.string(),
});
export type CertificationItem = z.infer<typeof certificationItemSchema>;

export const languageItemSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  proficiency: z.string(),
});
export type LanguageItem = z.infer<typeof languageItemSchema>;

export const resumeStylingSchema = z.object({
  template: templateIdSchema,
  primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  fontFamily: fontFamilySchema,
  fontSize: fontSizeTierSchema,
  margins: marginTierSchema,
  sectionLanguage: languageSchema,
  profileImageSize: z.number().finite().min(40).max(250).optional(),
  customSizes: z.record(z.string(), customSizesSchema),
  customGaps: z.record(z.string(), customGapsSchema),
});
export type ResumeStyling = z.infer<typeof resumeStylingSchema>;

export const resumeDocumentSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  updatedAt: z.string(),
  personal: personalInfoSchema,
  experience: z.array(experienceItemSchema),
  education: z.array(educationItemSchema),
  skills: z.array(skillItemSchema),
  projects: z.array(projectItemSchema),
  certifications: z.array(certificationItemSchema),
  languages: z.array(languageItemSchema),
  visibility: visibilitySchema,
  styling: resumeStylingSchema,
});
export type ResumeDocument = z.infer<typeof resumeDocumentSchema>;

export const resumeBundleSchema = z.object({
  format: z.literal('resucraft-resume'),
  schemaVersion: z.literal(2),
  exportedAt: z.string(),
  resume: resumeDocumentSchema,
});
export type ResumeBundle = z.infer<typeof resumeBundleSchema>;

export const workspaceStateSchema = z.object({
  resumes: z.array(resumeDocumentSchema),
  activeResumeId: z.string().nullable(),
  uiLang: languageSchema,
  theme: themeModeSchema,
});
export type WorkspaceStateSnapshot = z.infer<typeof workspaceStateSchema>;

export const legacyV1ResumeSchema = z.object({
  title: z.string().optional(),
  name: z.string().optional(),
  job_title: z.string().optional(),
  summary: z.string().optional(),
  profile_image: z.string().nullable().optional(),
  contact: z
    .object({
      phone: z.string().optional(),
      email: z.string().optional(),
      address: z.string().optional(),
      linkedin: z.string().optional(),
      website: z.string().optional(),
    })
    .optional(),
  experience: z
    .array(
      z.object({
        job_title: z.string().optional(),
        company: z.string().optional(),
        period: z.string().optional(),
        details: z.array(z.string()).optional(),
      }),
    )
    .optional(),
  education: z
    .array(
      z.object({
        degree: z.string().optional(),
        institution: z.string().optional(),
        period: z.string().optional(),
        gpax: z.string().optional(),
      }),
    )
    .optional(),
  skills: z
    .array(
      z.object({
        category: z.string().optional(),
        items: z.string().optional(),
      }),
    )
    .optional(),
  visibility: z.record(z.string(), z.boolean()).optional(),
  styling: z
    .object({
      template: z.string().optional(),
      primary_color: z.string().optional(),
      font_family: z.string().optional(),
      font_size: z.string().optional(),
      margins: z.string().optional(),
      profile_image_size: z.number().optional(),
      custom_sizes: z.record(z.string(), z.record(z.string(), z.number())).optional(),
      custom_gaps: z.record(z.string(), z.record(z.string(), z.number())).optional(),
    })
    .optional(),
});

export type LegacyV1Resume = z.infer<typeof legacyV1ResumeSchema>;

export const DEFAULT_VISIBILITY: VisibilityMap = {
  profileImage: true,
  jobTitle: true,
  summary: true,
  phone: true,
  email: true,
  address: true,
  linkedin: true,
  website: true,
  experience: true,
  education: true,
  skills: true,
  projects: true,
  certifications: true,
  languages: true,
};
