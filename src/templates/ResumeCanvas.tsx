import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { useA4AutoFit } from '../hooks/useA4AutoFit';
import { RESUME_HEADINGS } from '../i18n/translations';
import type { ResumeDocument } from '../schemas/resumeSchema';
import { AtsClassicTemplate } from './AtsClassicTemplate';
import { CreativeLavenderTemplate } from './CreativeLavenderTemplate';
import { ExecutiveGridTemplate } from './ExecutiveGridTemplate';
import { IvoryMinimalTemplate } from './IvoryMinimalTemplate';
import { ModernSlateTemplate, type TemplateRenderProps } from './ModernSlateTemplate';
import { TechEmeraldTemplate } from './TechEmeraldTemplate';
import {
  FONT_CSS_MAP,
  MARGIN_PADDING_PX,
  resolvePhotoSize,
  resolveTemplateGaps,
  resolveTemplateSizes,
} from './defaults';

interface ResumeCanvasProps {
  resume: ResumeDocument;
  pageRef: RefObject<HTMLDivElement | null>;
  onFitScaleChange?: (scale: number) => void;
}

function renderTemplateById(id: ResumeDocument['styling']['template'], props: TemplateRenderProps) {
  switch (id) {
    case 'modern-slate':
      return <ModernSlateTemplate {...props} />;
    case 'ivory-minimal':
      return <IvoryMinimalTemplate {...props} />;
    case 'tech-emerald':
      return <TechEmeraldTemplate {...props} />;
    case 'creative-lavender':
      return <CreativeLavenderTemplate {...props} />;
    case 'ats-classic':
      return <AtsClassicTemplate {...props} />;
    case 'executive-grid':
      return <ExecutiveGridTemplate {...props} />;
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

export function ResumeCanvas({ resume, pageRef, onFitScaleChange }: ResumeCanvasProps) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const headings = RESUME_HEADINGS[resume.styling.sectionLanguage];
  const sizes = resolveTemplateSizes(resume.styling);
  const gaps = resolveTemplateGaps(resume.styling);
  const photoSize = resolvePhotoSize(resume.styling);
  const pagePadding = MARGIN_PADDING_PX[resume.styling.margins];
  const fontFamily = FONT_CSS_MAP[resume.styling.fontFamily] ?? FONT_CSS_MAP.Inter;

  const dependencyKey = useMemo(() => JSON.stringify(resume), [resume]);
  const fitScale = useA4AutoFit(pageRef, innerRef, dependencyKey);

  useEffect(() => {
    onFitScaleChange?.(fitScale);
  }, [fitScale, onFitScaleChange]);

  return (
    <div
      id="resume-print-area"
      ref={pageRef}
      className="a4-page"
      data-template={resume.styling.template}
      data-fit-scale={fitScale.toFixed(4)}
      style={{ fontFamily }}
    >
      <div ref={innerRef} className="a4-inner">
        {renderTemplateById(resume.styling.template, {
          resume,
          headings,
          sizes,
          gaps,
          photoSize,
          pagePadding,
        })}
      </div>
    </div>
  );
}
