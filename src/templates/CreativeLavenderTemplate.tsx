import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { TemplateRenderProps } from './ModernSlateTemplate';
import { LinkedinGlyph, ProfileAvatar } from './ProfileAvatar';
import { getVisibleBullets, hasAnyVisibleContact, stripProtocol } from './helpers';

export function CreativeLavenderTemplate({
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
    { key: 'linkedin', visible: visibility.linkedin, value: stripProtocol(contact.linkedin), Icon: LinkedinGlyph },
    { key: 'website', visible: visibility.website, value: stripProtocol(contact.website), Icon: Globe },
    { key: 'address', visible: visibility.address, value: contact.address, Icon: MapPin },
  ].filter((c) => c.visible && c.value.trim().length > 0);

  return (
    <div className="w-full h-full min-h-[1123px] bg-white text-slate-800 flex flex-col">
      {/* Accent gradient top bar */}
      <div
        className="h-2.5 w-full shrink-0"
        style={{ backgroundImage: `linear-gradient(90deg, ${accent} 0%, #8b5cf6 100%)` }}
      />

      <div
        className="flex flex-1 w-full min-w-0"
        style={{ padding: `${pagePadding}px`, gap: '24px' }}
      >
        {/* Left profile rail */}
        <aside
          className="w-[33%] shrink-0 pr-5 border-r border-slate-200 flex flex-col min-w-0"
          style={{ gap: `${gaps.sidebarSection}px` }}
        >
          <div className="flex flex-col items-center text-center min-w-0">
            {visibility.profileImage && (
              <ProfileAvatar
                image={personal.profileImage}
                name={personal.name}
                size={photoSize}
                primaryColor={accent}
                borderStyle={{
                  boxShadow: `0 0 0 3px #ffffff, 0 0 0 6px ${accent}`,
                }}
              />
            )}
            <h1
              className="font-bold text-slate-900 leading-tight uppercase mt-4"
              style={{ fontSize: `${sizes.name}px` }}
            >
              {personal.name || 'Your Name'}
            </h1>
            {visibility.jobTitle && personal.jobTitle && (
              <p
                className="font-bold uppercase tracking-wider mt-1"
                style={{ color: accent, fontSize: `${sizes.title}px` }}
              >
                {personal.jobTitle}
              </p>
            )}
          </div>

          {hasAnyVisibleContact(resume) && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2.5"
                style={{ fontSize: `${sizes.sectionHeading}px` }}
              >
                {headings.contact}
              </h2>
              <ul
                className="flex flex-col text-slate-600"
                style={{ gap: `${gaps.contactItem}px`, fontSize: `${sizes.contactValue}px` }}
              >
                {contacts.map(({ key, value, Icon }) => (
                  <li key={key} className="flex items-start gap-2 min-w-0">
                    <Icon
                      size={Math.max(11, sizes.contactValue)}
                      className="shrink-0 mt-0.5"
                      style={{ color: accent }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 leading-snug break-words">{value}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {visibility.education && resume.education.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2.5"
                style={{ fontSize: `${sizes.sectionHeading}px` }}
              >
                {headings.education}
              </h2>
              <div className="flex flex-col" style={{ gap: `${gaps.eduItem}px` }}>
                {resume.education.map((edu) => (
                  <div key={edu.id} className="min-w-0">
                    {edu.period && (
                      <div className="font-bold text-slate-400" style={{ fontSize: `${sizes.eduPeriod}px` }}>
                        {edu.period}
                      </div>
                    )}
                    <h3
                      className="font-bold text-slate-800 leading-snug mt-0.5"
                      style={{ fontSize: `${sizes.eduDegree}px` }}
                    >
                      {edu.degree}
                    </h3>
                    {edu.institution && (
                      <p className="text-slate-500 mt-0.5" style={{ fontSize: `${sizes.eduInst}px` }}>
                        {edu.institution}
                      </p>
                    )}
                    {edu.gpax && (
                      <p className="text-slate-500 mt-0.5" style={{ fontSize: `${sizes.eduInst}px` }}>
                        {headings.gpax}: <span className="font-semibold text-slate-700">{edu.gpax}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {visibility.languages && resume.languages.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2"
                style={{ fontSize: `${sizes.sectionHeading}px` }}
              >
                {headings.languages}
              </h2>
              <ul className="flex flex-col gap-1" style={{ fontSize: `${sizes.eduInst}px` }}>
                {resume.languages.map((lang) => (
                  <li key={lang.id} className="flex justify-between gap-2">
                    <span className="font-semibold text-slate-800">{lang.name}</span>
                    <span className="text-slate-500 text-right">{lang.proficiency}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>

        {/* Main right area */}
        <div
          className="w-[67%] shrink-0 min-w-0 flex flex-col"
          style={{ gap: `${gaps.mainSection}px` }}
        >
          {visibility.summary && personal.summary && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest pb-1 mb-2 border-b"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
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
                className="font-bold uppercase tracking-widest pb-1 mb-3 border-b"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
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
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          className="font-bold text-slate-800 leading-snug min-w-0"
                          style={{ fontSize: `${sizes.expTitle}px` }}
                        >
                          {exp.jobTitle}
                        </h3>
                        {exp.period && (
                          <span
                            className="shrink-0 font-semibold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full whitespace-nowrap"
                            style={{ fontSize: `${sizes.expPeriod}px` }}
                          >
                            {exp.period}
                          </span>
                        )}
                      </div>
                      {exp.company && (
                        <p
                          className="font-bold uppercase tracking-wide mt-0.5"
                          style={{ color: accent, fontSize: `${sizes.expCompany}px` }}
                        >
                          {exp.company}
                        </p>
                      )}
                      {bullets.length > 0 && (
                        <ul
                          className="mt-1.5 flex flex-col gap-1 text-slate-600"
                          style={{ fontSize: `${sizes.expDetails}px`, lineHeight: sizes.expLineHeight }}
                        >
                          {bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-1.5 min-w-0">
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

          {visibility.skills && resume.skills.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest pb-1 mb-2.5 border-b"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
                  fontSize: `${sizes.sectionHeading}px`,
                }}
              >
                {headings.skills}
              </h2>
              <div
                className="grid grid-cols-2 gap-x-5"
                style={{ rowGap: `${gaps.skillItem}px` }}
              >
                {resume.skills.map((skill) => (
                  <div key={skill.id} className="min-w-0">
                    <h3
                      className="font-bold uppercase tracking-wide text-slate-700 mb-0.5"
                      style={{ fontSize: `${sizes.skillCat}px` }}
                    >
                      {skill.category}
                    </h3>
                    <p
                      className="text-slate-600 leading-relaxed"
                      style={{ fontSize: `${sizes.skillItems}px` }}
                    >
                      {skill.items}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {visibility.projects && resume.projects.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest pb-1 mb-2 border-b"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
                  fontSize: `${sizes.sectionHeading}px`,
                }}
              >
                {headings.projects}
              </h2>
              <div className="flex flex-col" style={{ gap: `${Math.max(8, gaps.expItem - 4)}px` }}>
                {resume.projects.map((proj) => (
                  <div key={proj.id} className="min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="flex-1 min-w-0 leading-snug font-bold text-slate-800"
                        style={{ fontSize: `${sizes.expTitle - 1}px` }}
                      >
                        {proj.name}
                      </span>
                      {proj.period && (
                        <span
                          className="shrink-0 text-slate-500 font-medium whitespace-nowrap"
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

          {visibility.certifications && resume.certifications.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest pb-1 mb-2 border-b"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
                  fontSize: `${sizes.sectionHeading}px`,
                }}
              >
                {headings.certifications}
              </h2>
              <ul className="flex flex-col gap-1" style={{ fontSize: `${sizes.expDetails}px` }}>
                {resume.certifications.map((cert) => (
                  <li key={cert.id} className="flex justify-between gap-3">
                    <span className="min-w-0">
                      <span className="font-semibold text-slate-800">{cert.name}</span>
                      {cert.issuer && <span className="text-slate-500"> · {cert.issuer}</span>}
                    </span>
                    {cert.year && (
                      <span className="shrink-0 text-slate-500 whitespace-nowrap">{cert.year}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
