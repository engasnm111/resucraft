import type { TemplateRenderProps } from './ModernSlateTemplate';
import { getVisibleBullets, hasAnyVisibleContact, stripProtocol } from './helpers';

export function AtsClassicTemplate({
  resume,
  headings,
  sizes,
  gaps,
  pagePadding,
}: TemplateRenderProps) {
  const { personal, visibility, styling } = resume;
  const accent = styling.primaryColor;
  const { contact } = personal;

  const contactLine = [
    visibility.phone && contact.phone,
    visibility.email && contact.email,
    visibility.address && contact.address,
    visibility.linkedin && stripProtocol(contact.linkedin),
    visibility.website && stripProtocol(contact.website),
  ].filter((item): item is string => Boolean(item && item.trim().length > 0));

  return (
    <div
      className="w-full h-full min-h-[1123px] bg-white text-slate-900 flex flex-col"
      style={{ padding: `${pagePadding}px`, gap: `${gaps.mainSection}px` }}
    >
      {/* Clean single-column ATS header */}
      <header className="border-b-2 pb-3 min-w-0" style={{ borderColor: accent }}>
        <h1
          className="font-bold tracking-tight text-slate-950 leading-tight uppercase"
          style={{ fontSize: `${sizes.name}px` }}
        >
          {personal.name || 'Your Name'}
        </h1>
        {visibility.jobTitle && personal.jobTitle && (
          <p
            className="font-semibold mt-0.5"
            style={{ color: accent, fontSize: `${sizes.title}px` }}
          >
            {personal.jobTitle}
          </p>
        )}
        {hasAnyVisibleContact(resume) && (
          <p
            className="text-slate-600 mt-1.5 leading-snug"
            style={{ fontSize: `${sizes.contactValue}px` }}
          >
            {contactLine.join('  |  ')}
          </p>
        )}
      </header>

      {visibility.summary && personal.summary && (
        <section className="min-w-0">
          <h2
            className="font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-2"
            style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
          >
            {headings.summary}
          </h2>
          <p
            className="text-slate-700 leading-relaxed whitespace-pre-line"
            style={{ fontSize: `${sizes.summaryBody}px` }}
          >
            {personal.summary}
          </p>
        </section>
      )}

      {visibility.experience && resume.experience.length > 0 && (
        <section className="min-w-0">
          <h2
            className="font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-2.5"
            style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
          >
            {headings.experience}
          </h2>
          <div className="flex flex-col" style={{ gap: `${gaps.expItem}px` }}>
            {resume.experience.map((exp) => {
              const bullets = getVisibleBullets(exp.details);
              return (
                <article key={exp.id} className="min-w-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className="font-bold text-slate-950"
                      style={{ fontSize: `${sizes.expTitle}px` }}
                    >
                      {exp.jobTitle}
                    </h3>
                    {exp.period && (
                      <span
                        className="shrink-0 font-semibold text-slate-600 whitespace-nowrap"
                        style={{ fontSize: `${sizes.expPeriod}px` }}
                      >
                        {exp.period}
                      </span>
                    )}
                  </div>
                  {exp.company && (
                    <p
                      className="font-medium text-slate-700"
                      style={{ fontSize: `${sizes.expCompany}px` }}
                    >
                      {exp.company}
                    </p>
                  )}
                  {bullets.length > 0 && (
                    <ul
                      className="mt-1 list-disc pl-5 flex flex-col gap-0.5 text-slate-700"
                      style={{ fontSize: `${sizes.expDetails}px`, lineHeight: sizes.expLineHeight }}
                    >
                      {bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {visibility.education && resume.education.length > 0 && (
        <section className="min-w-0">
          <h2
            className="font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-2"
            style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
          >
            {headings.education}
          </h2>
          <div className="flex flex-col" style={{ gap: `${gaps.eduItem}px` }}>
            {resume.education.map((edu) => (
              <div key={edu.id} className="flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <div
                    className="font-bold text-slate-950"
                    style={{ fontSize: `${sizes.eduDegree}px` }}
                  >
                    {edu.degree}
                  </div>
                  <div className="text-slate-700" style={{ fontSize: `${sizes.eduInst}px` }}>
                    {edu.institution}
                    {edu.gpax ? ` — ${headings.gpax}: ${edu.gpax}` : ''}
                  </div>
                </div>
                {edu.period && (
                  <span
                    className="shrink-0 font-semibold text-slate-600 whitespace-nowrap"
                    style={{ fontSize: `${sizes.eduPeriod}px` }}
                  >
                    {edu.period}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {visibility.skills && resume.skills.length > 0 && (
        <section className="min-w-0">
          <h2
            className="font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-2"
            style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
          >
            {headings.skills}
          </h2>
          <div className="flex flex-col" style={{ gap: `${Math.max(4, gaps.skillItem - 2)}px` }}>
            {resume.skills.map((skill) => (
              <p key={skill.id} style={{ fontSize: `${sizes.skillItems}px` }}>
                <span
                  className="font-bold text-slate-950 mr-1.5"
                  style={{ fontSize: `${sizes.skillCat}px` }}
                >
                  {skill.category}:
                </span>
                <span className="text-slate-700">{skill.items}</span>
              </p>
            ))}
          </div>
        </section>
      )}

      {visibility.projects && resume.projects.length > 0 && (
        <section className="min-w-0">
          <h2
            className="font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-2"
            style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
          >
            {headings.projects}
          </h2>
          <div className="flex flex-col" style={{ gap: `${gaps.eduItem}px` }}>
            {resume.projects.map((proj) => (
              <div key={proj.id} className="min-w-0">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="flex-1 min-w-0 leading-snug font-bold text-slate-950" style={{ fontSize: `${sizes.expTitle - 1}px` }}>
                    {proj.name}
                    {proj.role && <span className="font-normal text-slate-600">, {proj.role}</span>}
                    {proj.url && <span className="font-normal text-slate-500"> ({stripProtocol(proj.url)})</span>}
                  </span>
                  {proj.period && (
                    <span className="shrink-0 text-slate-600 font-medium whitespace-nowrap" style={{ fontSize: `${sizes.expPeriod}px` }}>
                      {proj.period}
                    </span>
                  )}
                </div>
                {proj.description && (
                  <p className="text-slate-700 mt-0.5" style={{ fontSize: `${sizes.expDetails}px` }}>
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {visibility.certifications && resume.certifications.length > 0 && (
        <section className="min-w-0">
          <h2
            className="font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1.5"
            style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
          >
            {headings.certifications}
          </h2>
          <ul className="flex flex-col gap-1" style={{ fontSize: `${sizes.expDetails}px` }}>
            {resume.certifications.map((cert) => (
              <li key={cert.id} className="flex justify-between gap-3">
                <span>
                  <span className="font-semibold text-slate-950">{cert.name}</span>
                  {cert.issuer && <span className="text-slate-600"> — {cert.issuer}</span>}
                </span>
                {cert.year && <span className="shrink-0 text-slate-600">{cert.year}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {visibility.languages && resume.languages.length > 0 && (
        <section className="min-w-0">
          <h2
            className="font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1.5"
            style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
          >
            {headings.languages}
          </h2>
          <p className="text-slate-700" style={{ fontSize: `${sizes.expDetails}px` }}>
            {resume.languages
              .map((l) => (l.proficiency ? `${l.name} (${l.proficiency})` : l.name))
              .join('  |  ')}
          </p>
        </section>
      )}
    </div>
  );
}
