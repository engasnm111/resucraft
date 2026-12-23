import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { TemplateRenderProps } from './ModernSlateTemplate';
import { LinkedinGlyph, ProfileAvatar } from './ProfileAvatar';
import { getVisibleBullets, hasAnyVisibleContact, stripProtocol } from './helpers';

export function IvoryMinimalTemplate({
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

  const contacts = [
    { key: 'phone', visible: visibility.phone, value: contact.phone, Icon: Phone },
    { key: 'email', visible: visibility.email, value: contact.email, Icon: Mail },
    { key: 'address', visible: visibility.address, value: contact.address, Icon: MapPin },
    { key: 'linkedin', visible: visibility.linkedin, value: stripProtocol(contact.linkedin), Icon: LinkedinGlyph },
    { key: 'website', visible: visibility.website, value: stripProtocol(contact.website), Icon: Globe },
  ].filter((c) => c.visible && c.value.trim().length > 0);

  return (
    <div
      className="w-full h-full min-h-[1123px] bg-[#fafaf9] text-slate-800 flex flex-col"
      style={{ padding: `${pagePadding}px`, gap: `${gaps.mainSection}px` }}
    >
      {/* Centered editorial header */}
      <header className="text-center min-w-0">
        {visibility.profileImage && personal.profileImage && (
          <div className="flex justify-center mb-3">
            <ProfileAvatar
              image={personal.profileImage}
              name={personal.name}
              size={photoSize}
              primaryColor={accent}
              borderStyle={{ border: '2px solid #cbd5e1' }}
            />
          </div>
        )}
        <h1
          className="font-bold tracking-tight text-slate-900 leading-tight uppercase"
          style={{
            fontFamily: "'Playfair Display', 'Sarabun', serif",
            fontSize: `${sizes.name}px`,
          }}
        >
          {personal.name || 'Your Name'}
        </h1>
        {visibility.jobTitle && personal.jobTitle && (
          <p
            className="font-semibold uppercase tracking-[0.16em] mt-1.5"
            style={{ color: accent, fontSize: `${sizes.title}px` }}
          >
            {personal.jobTitle}
          </p>
        )}
        {hasAnyVisibleContact(resume) && (
          <div
            className="flex flex-wrap justify-center mt-3"
            style={{ gap: `${gaps.contactItem}px` }}
          >
            {contacts.map(({ key, value, Icon }) => (
              <span
                key={key}
                className="inline-flex items-center gap-1.5 bg-stone-200/60 text-slate-700 px-2.5 py-1 rounded"
                style={{ fontSize: `${sizes.contactValue}px` }}
              >
                <Icon size={Math.max(10, sizes.contactValue)} style={{ color: accent }} aria-hidden="true" />
                <span>{value}</span>
              </span>
            ))}
          </div>
        )}
      </header>

      {visibility.summary && personal.summary && (
        <section className="min-w-0">
          <h2
            className="font-bold uppercase tracking-wider text-slate-900 pb-1 border-b border-stone-300 mb-2"
            style={{
              fontFamily: "'Playfair Display', 'Sarabun', serif",
              fontSize: `${sizes.sectionHeading}px`,
            }}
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
            className="font-bold uppercase tracking-wider text-slate-900 pb-1 border-b border-stone-300 mb-2.5"
            style={{
              fontFamily: "'Playfair Display', 'Sarabun', serif",
              fontSize: `${sizes.sectionHeading}px`,
            }}
          >
            {headings.experience}
          </h2>
          <div className="flex flex-col" style={{ gap: `${gaps.expItem}px` }}>
            {resume.experience.map((exp) => {
              const bullets = getVisibleBullets(exp.details);
              return (
                <article key={exp.id} className="min-w-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="min-w-0">
                      <span
                        className="font-bold text-slate-900"
                        style={{ fontSize: `${sizes.expTitle}px` }}
                      >
                        {exp.jobTitle}
                      </span>
                      {exp.company && (
                        <>
                          <span className="text-stone-400 mx-1.5">|</span>
                          <span
                            className="italic font-medium text-slate-600"
                            style={{ fontSize: `${sizes.expCompany}px` }}
                          >
                            {exp.company}
                          </span>
                        </>
                      )}
                    </div>
                    {exp.period && (
                      <span
                        className="shrink-0 font-semibold text-slate-500 whitespace-nowrap"
                        style={{ fontSize: `${sizes.expPeriod}px` }}
                      >
                        {exp.period}
                      </span>
                    )}
                  </div>
                  {bullets.length > 0 && (
                    <ul
                      className="mt-1 flex flex-col gap-0.5 text-slate-600"
                      style={{ fontSize: `${sizes.expDetails}px`, lineHeight: sizes.expLineHeight }}
                    >
                      {bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2 min-w-0">
                          <span className="text-stone-400 select-none">•</span>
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

      {visibility.education && resume.education.length > 0 && (
        <section className="min-w-0">
          <h2
            className="font-bold uppercase tracking-wider text-slate-900 pb-1 border-b border-stone-300 mb-2"
            style={{
              fontFamily: "'Playfair Display', 'Sarabun', serif",
              fontSize: `${sizes.sectionHeading}px`,
            }}
          >
            {headings.education}
          </h2>
          <div className="flex flex-col" style={{ gap: `${gaps.eduItem}px` }}>
            {resume.education.map((edu) => (
              <div key={edu.id} className="flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <span
                    className="font-bold text-slate-900"
                    style={{ fontSize: `${sizes.eduDegree}px` }}
                  >
                    {edu.degree}
                  </span>
                  {edu.institution && (
                    <>
                      <span className="text-stone-400 mx-1.5">|</span>
                      <span
                        className="text-slate-600"
                        style={{ fontSize: `${sizes.eduInst}px` }}
                      >
                        {edu.institution}
                      </span>
                    </>
                  )}
                  {edu.gpax && (
                    <span className="text-slate-500 ml-2" style={{ fontSize: `${sizes.eduInst}px` }}>
                      ({headings.gpax}: {edu.gpax})
                    </span>
                  )}
                </div>
                {edu.period && (
                  <span
                    className="shrink-0 font-semibold text-slate-500 whitespace-nowrap"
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
            className="font-bold uppercase tracking-wider text-slate-900 pb-1 border-b border-stone-300 mb-2"
            style={{
              fontFamily: "'Playfair Display', 'Sarabun', serif",
              fontSize: `${sizes.sectionHeading}px`,
            }}
          >
            {headings.skills}
          </h2>
          <div className="flex flex-col" style={{ gap: `${gaps.skillItem}px` }}>
            {resume.skills.map((skill) => (
              <div key={skill.id} className="flex gap-3 min-w-0">
                <span
                  className="font-bold text-slate-900 min-w-[130px] shrink-0"
                  style={{ fontSize: `${sizes.skillCat}px` }}
                >
                  {skill.category}:
                </span>
                <span className="text-slate-600 min-w-0" style={{ fontSize: `${sizes.skillItems}px` }}>
                  {skill.items}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {visibility.projects && resume.projects.length > 0 && (
        <section className="min-w-0">
          <h2
            className="font-bold uppercase tracking-wider text-slate-900 pb-1 border-b border-stone-300 mb-2"
            style={{
              fontFamily: "'Playfair Display', 'Sarabun', serif",
              fontSize: `${sizes.sectionHeading}px`,
            }}
          >
            {headings.projects}
          </h2>
          <div className="flex flex-col" style={{ gap: `${gaps.eduItem}px` }}>
            {resume.projects.map((proj) => (
              <div key={proj.id} className="min-w-0">
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className="flex-1 min-w-0 leading-snug font-bold text-slate-900"
                    style={{ fontSize: `${sizes.expTitle - 1}px` }}
                  >
                    {proj.name}
                    {proj.role && <span className="font-normal text-slate-500"> | {proj.role}</span>}
                  </span>
                  {proj.period && (
                    <span
                      className="shrink-0 font-medium text-slate-500 whitespace-nowrap"
                      style={{ fontSize: `${sizes.expPeriod}px` }}
                    >
                      {proj.period}
                    </span>
                  )}
                </div>
                {proj.description && (
                  <p className="text-slate-600 mt-0.5" style={{ fontSize: `${sizes.expDetails}px` }}>
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {((visibility.certifications && resume.certifications.length > 0) ||
        (visibility.languages && resume.languages.length > 0)) && (
        <div className="grid grid-cols-2 gap-6 min-w-0">
          {visibility.certifications && resume.certifications.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-wider text-slate-900 pb-1 border-b border-stone-300 mb-2"
                style={{
                  fontFamily: "'Playfair Display', 'Sarabun', serif",
                  fontSize: `${sizes.sectionHeading}px`,
                }}
              >
                {headings.certifications}
              </h2>
              <ul className="flex flex-col gap-1" style={{ fontSize: `${sizes.expDetails}px` }}>
                {resume.certifications.map((cert) => (
                  <li key={cert.id} className="text-slate-700">
                    <span className="font-semibold text-slate-900">{cert.name}</span>
                    {cert.issuer && <span className="text-slate-500"> · {cert.issuer}</span>}
                    {cert.year && <span className="text-slate-500"> ({cert.year})</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {visibility.languages && resume.languages.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-wider text-slate-900 pb-1 border-b border-stone-300 mb-2"
                style={{
                  fontFamily: "'Playfair Display', 'Sarabun', serif",
                  fontSize: `${sizes.sectionHeading}px`,
                }}
              >
                {headings.languages}
              </h2>
              <ul className="flex flex-col gap-1" style={{ fontSize: `${sizes.expDetails}px` }}>
                {resume.languages.map((lang) => (
                  <li key={lang.id} className="flex justify-between gap-2">
                    <span className="font-semibold text-slate-900">{lang.name}</span>
                    <span className="text-slate-600">{lang.proficiency}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
