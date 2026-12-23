import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { TemplateRenderProps } from './ModernSlateTemplate';
import { LinkedinGlyph, ProfileAvatar } from './ProfileAvatar';
import { getVisibleBullets, hasAnyVisibleContact, stripProtocol } from './helpers';

export function ExecutiveGridTemplate({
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
    <div className="w-full h-full min-h-[1123px] bg-white text-slate-800 flex flex-col">
      {/* Executive accent bar */}
      <div className="h-2.5 w-full shrink-0" style={{ backgroundColor: accent }} />

      {/* Header strip */}
      <header
        className="flex items-center justify-between gap-6 border-b border-slate-200 bg-slate-50"
        style={{ padding: `${Math.max(20, pagePadding - 6)}px ${pagePadding}px` }}
      >
        <div className="min-w-0 flex-1">
          <h1
            className="font-extrabold tracking-tight text-slate-900 leading-tight uppercase"
            style={{ fontSize: `${sizes.name}px` }}
          >
            {personal.name || 'Your Name'}
          </h1>
          {visibility.jobTitle && personal.jobTitle && (
            <p
              className="font-semibold tracking-wider uppercase mt-1"
              style={{ color: accent, fontSize: `${sizes.title}px` }}
            >
              {personal.jobTitle}
            </p>
          )}
        </div>
        {visibility.profileImage && (
          <ProfileAvatar
            image={personal.profileImage}
            name={personal.name}
            size={photoSize}
            primaryColor={accent}
            borderStyle={{ border: `3px solid ${accent}33` }}
          />
        )}
      </header>

      {/* Main balanced 2/3 & 1/3 grid */}
      <div
        className="flex flex-1 w-full min-w-0"
        style={{ padding: `${pagePadding}px`, gap: '28px' }}
      >
        {/* 2/3 Primary Column */}
        <div
          className="w-[64%] shrink-0 min-w-0 flex flex-col"
          style={{ gap: `${gaps.mainSection}px` }}
        >
          {visibility.summary && personal.summary && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest mb-2 flex items-center gap-2"
                style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
              >
                <span className="w-5 h-[2px] shrink-0" style={{ backgroundColor: accent }} />
                <span>{headings.summary}</span>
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
                className="font-bold uppercase tracking-widest mb-3 flex items-center gap-2"
                style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
              >
                <span className="w-5 h-[2px] shrink-0" style={{ backgroundColor: accent }} />
                <span>{headings.experience}</span>
              </h2>
              <div className="flex flex-col" style={{ gap: `${gaps.expItem}px` }}>
                {resume.experience.map((exp) => {
                  const bullets = getVisibleBullets(exp.details);
                  return (
                    <article
                      key={exp.id}
                      className="min-w-0 pb-3 border-b border-slate-100 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h3
                          className="font-bold text-slate-900 min-w-0"
                          style={{ fontSize: `${sizes.expTitle}px` }}
                        >
                          {exp.jobTitle}
                        </h3>
                        {exp.period && (
                          <span
                            className="shrink-0 font-semibold text-slate-500 whitespace-nowrap"
                            style={{ fontSize: `${sizes.expPeriod}px` }}
                          >
                            {exp.period}
                          </span>
                        )}
                      </div>
                      {exp.company && (
                        <p
                          className="font-semibold mt-0.5"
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
                            <li key={idx} className="flex items-start gap-2 min-w-0">
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                                style={{ backgroundColor: accent }}
                              />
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
                className="font-bold uppercase tracking-widest mb-2.5 flex items-center gap-2"
                style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
              >
                <span className="w-5 h-[2px] shrink-0" style={{ backgroundColor: accent }} />
                <span>{headings.projects}</span>
              </h2>
              <div className="flex flex-col" style={{ gap: `${Math.max(8, gaps.expItem - 4)}px` }}>
                {resume.projects.map((proj) => (
                  <article key={proj.id} className="min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="flex-1 min-w-0 leading-snug font-bold text-slate-900"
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
                      <p className="text-slate-600 mt-0.5 leading-relaxed" style={{ fontSize: `${sizes.expDetails}px` }}>
                        {proj.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* 1/3 Structured Info Rail */}
        <aside
          className="w-[36%] shrink-0 min-w-0 flex flex-col bg-slate-50 border border-slate-200 rounded-lg"
          style={{
            padding: `${Math.max(16, gaps.sidebarPadding - 4)}px`,
            gap: `${gaps.sidebarSection}px`,
            alignSelf: 'flex-start',
          }}
        >
          {hasAnyVisibleContact(resume) && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest mb-2 pb-1 border-b border-slate-200"
                style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
              >
                {headings.contact}
              </h2>
              <ul
                className="flex flex-col text-slate-700"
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
                    <span className="min-w-0 break-words leading-snug">{value}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {visibility.education && resume.education.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest mb-2 pb-1 border-b border-slate-200"
                style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
              >
                {headings.education}
              </h2>
              <div className="flex flex-col" style={{ gap: `${gaps.eduItem}px` }}>
                {resume.education.map((edu) => (
                  <div key={edu.id} className="min-w-0">
                    <h3
                      className="font-bold text-slate-900 leading-snug"
                      style={{ fontSize: `${sizes.eduDegree}px` }}
                    >
                      {edu.degree}
                    </h3>
                    <p className="text-slate-600 mt-0.5" style={{ fontSize: `${sizes.eduInst}px` }}>
                      {edu.institution}
                    </p>
                    <p className="text-slate-500 mt-0.5" style={{ fontSize: `${sizes.eduPeriod}px` }}>
                      {[edu.period, edu.gpax ? `${headings.gpax}: ${edu.gpax}` : '']
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {visibility.skills && resume.skills.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest mb-2 pb-1 border-b border-slate-200"
                style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
              >
                {headings.skills}
              </h2>
              <div className="flex flex-col" style={{ gap: `${gaps.skillItem}px` }}>
                {resume.skills.map((skill) => (
                  <div key={skill.id} className="min-w-0">
                    <div
                      className="font-bold text-slate-900"
                      style={{ fontSize: `${sizes.skillCat}px` }}
                    >
                      {skill.category}
                    </div>
                    <div className="text-slate-600 mt-0.5" style={{ fontSize: `${sizes.skillItems}px` }}>
                      {skill.items}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {visibility.certifications && resume.certifications.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest mb-2 pb-1 border-b border-slate-200"
                style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
              >
                {headings.certifications}
              </h2>
              <ul className="flex flex-col gap-1.5" style={{ fontSize: `${sizes.eduInst}px` }}>
                {resume.certifications.map((cert) => (
                  <li key={cert.id}>
                    <div className="font-semibold text-slate-900 leading-snug">{cert.name}</div>
                    <div className="text-slate-500">
                      {[cert.issuer, cert.year].filter(Boolean).join(' · ')}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {visibility.languages && resume.languages.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-bold uppercase tracking-widest mb-2 pb-1 border-b border-slate-200"
                style={{ color: accent, fontSize: `${sizes.sectionHeading}px` }}
              >
                {headings.languages}
              </h2>
              <ul className="flex flex-col gap-1" style={{ fontSize: `${sizes.eduInst}px` }}>
                {resume.languages.map((lang) => (
                  <li key={lang.id} className="flex justify-between gap-2">
                    <span className="font-semibold text-slate-900">{lang.name}</span>
                    <span className="text-slate-500 text-right">{lang.proficiency}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
