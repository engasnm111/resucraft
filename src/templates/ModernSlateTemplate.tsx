import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { ResumeHeadings } from '../i18n/translations';
import type { CustomGaps, CustomSizes, ResumeDocument } from '../schemas/resumeSchema';
import { LinkedinGlyph, ProfileAvatar } from './ProfileAvatar';
import { getVisibleBullets, hasAnyVisibleContact, stripProtocol } from './helpers';

export interface TemplateRenderProps {
  resume: ResumeDocument;
  headings: ResumeHeadings;
  sizes: CustomSizes;
  gaps: CustomGaps;
  photoSize: number;
  pagePadding: number;
}

export function ModernSlateTemplate({
  resume,
  headings,
  sizes,
  gaps,
  photoSize,
  pagePadding,
}: TemplateRenderProps) {
  const { personal, visibility, styling } = resume;
  const accent = styling.primaryColor;
  const { contact } = personal;

  const contactEntries = [
    { key: 'phone', visible: visibility.phone, label: headings.phone, value: contact.phone, Icon: Phone },
    { key: 'email', visible: visibility.email, label: headings.email, value: contact.email, Icon: Mail },
    { key: 'address', visible: visibility.address, label: headings.address, value: contact.address, Icon: MapPin },
    { key: 'linkedin', visible: visibility.linkedin, label: headings.linkedin, value: stripProtocol(contact.linkedin), Icon: LinkedinGlyph },
    { key: 'website', visible: visibility.website, label: headings.website, value: stripProtocol(contact.website), Icon: Globe },
  ].filter((item) => item.visible && item.value.trim().length > 0);

  return (
    <div className="flex w-full h-full min-h-[1123px] bg-white text-slate-800">
      {/* Left dark slate sidebar */}
      <aside
        className="w-[33.5%] shrink-0 bg-slate-900 text-white flex flex-col min-w-0"
        style={{ padding: `${gaps.sidebarPadding}px`, gap: `${gaps.sidebarSection}px` }}
      >
        {visibility.profileImage && (
          <div className="flex justify-center pt-1">
            <ProfileAvatar
              image={personal.profileImage}
              name={personal.name}
              size={photoSize}
              primaryColor={accent}
              borderStyle={{ border: '4px solid #1e293b' }}
            />
          </div>
        )}

        {hasAnyVisibleContact(resume) && (
          <section className="min-w-0">
            <h2
              className="font-bold uppercase tracking-widest border-b border-slate-700/80 pb-1.5 mb-2.5"
              style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
            >
              {headings.contact}
            </h2>
            <ul className="flex flex-col" style={{ gap: `${gaps.contactItem}px` }}>
              {contactEntries.map(({ key, label, value, Icon }) => (
                <li key={key} className="flex flex-col min-w-0">
                  <span
                    className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-slate-400"
                    style={{ fontSize: `${sizes.contactLabel}px` }}
                  >
                    <Icon size={Math.max(10, sizes.contactLabel)} aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                  <span
                    className="font-medium text-slate-100 mt-0.5 break-words"
                    style={{ fontSize: `${sizes.contactValue}px`, lineHeight: 1.35 }}
                  >
                    {value}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {visibility.education && resume.education.length > 0 && (
          <section className="min-w-0">
            <h2
              className="font-bold uppercase tracking-widest border-b border-slate-700/80 pb-1.5 mb-2.5"
              style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
            >
              {headings.education}
            </h2>
            <div className="flex flex-col" style={{ gap: `${gaps.eduItem}px` }}>
              {resume.education.map((edu) => (
                <div key={edu.id} className="min-w-0">
                  {edu.period && (
                    <div
                      className="font-semibold"
                      style={{ color: accent, fontSize: `${sizes.eduPeriod}px` }}
                    >
                      {edu.period}
                    </div>
                  )}
                  <h3
                    className="font-bold text-white leading-snug"
                    style={{ fontSize: `${sizes.eduDegree}px` }}
                  >
                    {edu.degree}
                  </h3>
                  {edu.institution && (
                    <p
                      className="text-slate-300 mt-0.5 leading-snug"
                      style={{ fontSize: `${sizes.eduInst}px` }}
                    >
                      {edu.institution}
                    </p>
                  )}
                  {edu.gpax && (
                    <p className="text-slate-400 mt-0.5" style={{ fontSize: `${sizes.eduInst}px` }}>
                      {headings.gpax}: <span className="font-semibold text-slate-100">{edu.gpax}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {visibility.skills && resume.skills.length > 0 && (
          <section className="min-w-0">
            <h2
              className="font-bold uppercase tracking-widest border-b border-slate-700/80 pb-1.5 mb-2.5"
              style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
            >
              {headings.skills}
            </h2>
            <div className="flex flex-col" style={{ gap: `${gaps.skillItem}px` }}>
              {resume.skills.map((skill) => (
                <div key={skill.id} className="flex items-start gap-2.5 min-w-0">
                  <span
                    className="w-[3px] shrink-0 rounded-full mt-1"
                    style={{ height: '12px', backgroundColor: accent }}
                  />
                  <div className="min-w-0 leading-snug">
                    {skill.category && (
                      <span
                        className="font-bold text-white mr-1.5"
                        style={{ fontSize: `${sizes.skillCat}px` }}
                      >
                        {skill.category}:
                      </span>
                    )}
                    <span
                      className="text-slate-300"
                      style={{ fontSize: `${sizes.skillItems}px` }}
                    >
                      {skill.items}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {visibility.languages && resume.languages.length > 0 && (
          <section className="min-w-0">
            <h2
              className="font-bold uppercase tracking-widest border-b border-slate-700/80 pb-1.5 mb-2.5"
              style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
            >
              {headings.languages}
            </h2>
            <ul className="flex flex-col" style={{ gap: `${Math.max(4, gaps.skillItem - 2)}px` }}>
              {resume.languages.map((lang) => (
                <li
                  key={lang.id}
                  className="flex items-baseline justify-between gap-2 min-w-0"
                  style={{ fontSize: `${sizes.skillItems}px` }}
                >
                  <span className="font-semibold text-white">{lang.name}</span>
                  <span className="text-slate-300 text-right">{lang.proficiency}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </aside>

      {/* Main content area */}
      <div
        className="w-[66.5%] shrink-0 flex flex-col min-w-0 bg-white"
        style={{ padding: `${pagePadding}px`, gap: `${gaps.mainSection}px` }}
      >
        <header className="border-b-2 border-slate-100 pb-4 min-w-0">
          <h1
            className="font-extrabold tracking-tight text-slate-900 leading-tight uppercase"
            style={{ fontSize: `${sizes.name}px` }}
          >
            {personal.name || 'Your Name'}
          </h1>
          {visibility.jobTitle && personal.jobTitle && (
            <p
              className="font-bold uppercase tracking-wider mt-1.5"
              style={{ color: accent, fontSize: `${sizes.title}px` }}
            >
              {personal.jobTitle}
            </p>
          )}
        </header>

        {visibility.summary && personal.summary && (
          <section className="min-w-0">
            <h2
              className="font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2"
              style={{ fontSize: `${sizes.sectionHeading}px` }}
            >
              {headings.summary}
            </h2>
            <p
              className="text-slate-600 leading-relaxed whitespace-pre-line"
              style={{ fontSize: `${sizes.summaryBody}px` }}
            >
              {personal.summary}
            </p>
          </section>
        )}

        {visibility.experience && resume.experience.length > 0 && (
          <section className="min-w-0">
            <h2
              className="font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-3"
              style={{ fontSize: `${sizes.sectionHeading}px` }}
            >
              {headings.experience}
            </h2>
            <div className="flex flex-col" style={{ gap: `${gaps.expItem}px` }}>
              {resume.experience.map((exp) => {
                const bullets = getVisibleBullets(exp.details);
                return (
                  <article key={exp.id} className="min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <h3
                        className="font-bold text-slate-900 leading-snug min-w-0"
                        style={{ fontSize: `${sizes.expTitle}px` }}
                      >
                        {exp.jobTitle}
                      </h3>
                      {exp.period && (
                        <span
                          className="shrink-0 font-semibold px-2 py-0.5 rounded whitespace-nowrap"
                          style={{
                            color: accent,
                            backgroundColor: `${accent}18`,
                            fontSize: `${sizes.expPeriod}px`,
                          }}
                        >
                          {exp.period}
                        </span>
                      )}
                    </div>
                    {exp.company && (
                      <p
                        className="font-semibold italic text-slate-500 mt-0.5"
                        style={{ fontSize: `${sizes.expCompany}px` }}
                      >
                        {exp.company}
                      </p>
                    )}
                    {bullets.length > 0 && (
                      <ul
                        className="mt-1.5 flex flex-col gap-1 text-slate-600"
                        style={{
                          fontSize: `${sizes.expDetails}px`,
                          lineHeight: sizes.expLineHeight,
                        }}
                      >
                        {bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2 min-w-0">
                            <span className="text-slate-400 select-none">•</span>
                            <span className="min-w-0">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {visibility.projects && resume.projects.length > 0 && (
          <section className="min-w-0">
            <h2
              className="font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2.5"
              style={{ fontSize: `${sizes.sectionHeading}px` }}
            >
              {headings.projects}
            </h2>
            <div className="flex flex-col" style={{ gap: `${Math.max(8, gaps.expItem - 4)}px` }}>
              {resume.projects.map((proj) => (
                <article key={proj.id} className="min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex-1 min-w-0 leading-snug">
                      <span
                        className="font-bold text-slate-900"
                        style={{ fontSize: `${sizes.expTitle - 1}px` }}
                      >
                        {proj.name}
                      </span>
                      {proj.role && (
                        <span
                          className="text-slate-500 ml-1.5"
                          style={{ fontSize: `${sizes.expCompany}px` }}
                        >
                          · {proj.role}
                        </span>
                      )}
                    </div>
                    {proj.period && (
                      <span
                        className="shrink-0 font-medium text-slate-500 whitespace-nowrap"
                        style={{ fontSize: `${sizes.expPeriod}px` }}
                      >
                        {proj.period}
                      </span>
                    )}
                  </div>
                  {proj.url && (
                    <p
                      className="font-medium mt-0.5"
                      style={{ color: accent, fontSize: `${sizes.expPeriod}px` }}
                    >
                      {stripProtocol(proj.url)}
                    </p>
                  )}
                  {proj.description && (
                    <p
                      className="text-slate-600 mt-1 leading-relaxed"
                      style={{ fontSize: `${sizes.expDetails}px`, lineHeight: sizes.expLineHeight }}
                    >
                      {proj.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {visibility.certifications && resume.certifications.length > 0 && (
          <section className="min-w-0">
            <h2
              className="font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2"
              style={{ fontSize: `${sizes.sectionHeading}px` }}
            >
              {headings.certifications}
            </h2>
            <ul className="flex flex-col" style={{ gap: `${Math.max(4, gaps.eduItem - 4)}px` }}>
              {resume.certifications.map((cert) => (
                <li
                  key={cert.id}
                  className="flex items-baseline justify-between gap-3"
                  style={{ fontSize: `${sizes.expDetails}px` }}
                >
                  <span className="min-w-0">
                    <span className="font-semibold text-slate-900">{cert.name}</span>
                    {cert.issuer && <span className="text-slate-500"> · {cert.issuer}</span>}
                  </span>
                  {cert.year && (
                    <span
                      className="shrink-0 text-slate-500 font-medium whitespace-nowrap"
                      style={{ fontSize: `${sizes.expPeriod}px` }}
                    >
                      {cert.year}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
