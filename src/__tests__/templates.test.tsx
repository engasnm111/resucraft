import { render } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { createSampleEnglishResume } from '../data/presets';
import type { TemplateId } from '../schemas/resumeSchema';
import { ResumeCanvas } from '../templates/ResumeCanvas';

const ALL_TEMPLATES: TemplateId[] = [
  'modern-slate',
  'ivory-minimal',
  'tech-emerald',
  'creative-lavender',
  'ats-classic',
  'executive-grid',
];

describe('ResumeCanvas templates', () => {
  it.each(ALL_TEMPLATES)('renders %s with EN and TH headings and optional sections', (tpl) => {
    const doc = createSampleEnglishResume();
    doc.styling.template = tpl;

    const { container, rerender } = render(
      <ResumeCanvas resume={doc} pageRef={createRef<HTMLDivElement>()} />,
    );

    expect(container.textContent).toContain('Sample Candidate');
    expect(container.textContent).toContain('Work Experience');
    expect(container.textContent).toContain('Projects');
    expect(container.textContent).toContain('Certifications');
    expect(container.textContent).toContain('Languages');

    const thaiDoc = {
      ...doc,
      styling: { ...doc.styling, sectionLanguage: 'th' as const },
    };
    rerender(<ResumeCanvas resume={thaiDoc} pageRef={createRef<HTMLDivElement>()} />);

    expect(container.textContent).toContain('ประสบการณ์ทำงาน');
    expect(container.textContent).toContain('ผลงานและโปรเจกต์');
    expect(container.textContent).toContain('ใบรับรองและการอบรม');
    expect(container.textContent).toContain('ภาษา');
  });

  it.each(ALL_TEMPLATES)('escapes untrusted HTML/XSS strings safely in %s', (tpl) => {
    const doc = createSampleEnglishResume();
    doc.styling.template = tpl;
    const xssPayload = '<script>window.__xss=1</script><img src=x onerror="window.__xss=2" />';
    doc.personal.name = xssPayload;
    doc.experience[0]!.details = [xssPayload];
    doc.skills[0]!.items = xssPayload;

    const { container } = render(
      <ResumeCanvas resume={doc} pageRef={createRef<HTMLDivElement>()} />,
    );

    expect(container.querySelectorAll('script')).toHaveLength(0);
    expect(container.querySelectorAll('img')).toHaveLength(0);
    expect(container.textContent).toContain('<script>window.__xss=1</script>');
  });

  it('hides sections when visibility flags are set to false', () => {
    const doc = createSampleEnglishResume();
    doc.visibility.experience = false;
    doc.visibility.projects = false;
    doc.visibility.certifications = false;
    doc.visibility.languages = false;

    const { container } = render(
      <ResumeCanvas resume={doc} pageRef={createRef<HTMLDivElement>()} />,
    );

    expect(container.textContent).not.toContain('Northwind Cloud Tools');
    expect(container.textContent).not.toContain('ResuCraft Studio');
    expect(container.textContent).not.toContain('Certified Cloud Developer Associate');
    expect(container.textContent).not.toContain('Spanish');
  });

  it.each(['creative-lavender', 'executive-grid', 'tech-emerald'] as const)(
    'uses a flex-1 primary column in the gapped two-column layout of %s',
    (tpl) => {
      const doc = createSampleEnglishResume();
      doc.styling.template = tpl;

      const { container } = render(
        <ResumeCanvas resume={doc} pageRef={createRef<HTMLDivElement>()} />,
      );

      const twoColWrapper = Array.from(container.querySelectorAll('div')).find((el) => {
        const children = Array.from(el.children);
        return (
          el.classList.contains('flex') &&
          el.style.gap !== '' &&
          children.length === 2 &&
          children.some((child) => child.tagName === 'ASIDE')
        );
      });

      expect(twoColWrapper).toBeDefined();
      const children = Array.from(twoColWrapper!.children);
      const primaryCol = children.find((child) => child.tagName === 'DIV');
      expect(primaryCol).toBeDefined();
      expect(primaryCol!.classList.contains('flex-1')).toBe(true);
      expect(primaryCol!.classList.contains('shrink-0')).toBe(false);
    },
  );
});
