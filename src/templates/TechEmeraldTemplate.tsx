import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { TemplateRenderProps } from './ModernSlateTemplate';
import { LinkedinGlyph, ProfileAvatar } from './ProfileAvatar';
import { getVisibleBullets, splitSkills, stripProtocol } from './helpers';

export function TechEmeraldTemplate({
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

  const hasLinks = Boolean(
    (contact.linkedin && visibility.linkedin) || (contact.website && visibility.website),
  );

  return (
    <div className="w-full h-full min-h-[1123px] bg-white text-slate-800 flex flex-col">
      {/* Dark top banner header */}
      <header
        className="bg-slate-900 text-white px-7 py-6 flex items-center justify-between gap-6 relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(125deg, #0f172a 0%, #0f172a 58%, ${accent}40 100%)`,
        }}
      >
        <div className="min-w-0 flex-1">
          <h1
            className="font-extrabold tracking-tight text-white leading-tight uppercase"
            style={{ fontSize: `${sizes.name}px` }}
          >
            {personal.name || 'Your Name'}
          </h1>
          {visibility.jobTitle && personal.jobTitle && (
            <p
              className="font-semibold uppercase tracking-wider mt-1.5"
              style={{ color: accent, fontSize: `${sizes.title}px` }}
            >
              {personal.jobTitle}
            </p>
          )}
          <div
            className="flex flex-wrap items-center mt-3 text-slate-200"
            style={{
              gap: `${Math.max(8, gaps.contactItem)}px ${Math.max(14, gaps.contactItem + 6)}px`,
              fontSize: `${sizes.contactValue}px`,
            }}
          >
            {visibility.phone && contact.phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone size={12} style={{ color: accent }} aria-hidden="true" />
                <span>{contact.phone}</span>
              </span>
            )}
            {visibility.email && contact.email && (
              <span className="inline-flex items-center gap-1.5">
                <Mail size={12} style={{ color: accent }} aria-hidden="true" />
                <span>{contact.email}</span>
              </span>
            )}
            {visibility.address && contact.address && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={12} style={{ color: accent }} aria-hidden="true" />
                <span>{contact.address}</span>
              </span>
            )}
          </div>
        </div>
        {visibility.profileImage && (
          <ProfileAvatar
            image={personal.profileImage}
            name={personal.name}
            size={photoSize}
            primaryColor={accent}
            borderStyle={{ border: `2px solid ${accent}` }}
          />
        )}
      </header>

      {/* Dual columns body */}
      <div
        className="flex flex-1 w-full min-w-0"
        style={{ padding: `${pagePadding}px`, gap: '24px' }}
      >
        <div
          className="w-[65.5%] shrink-0 min-w-0 flex flex-col"
          style={{ gap: `${gaps.mainSection}px` }}
        >
          {visibility.summary && personal.summary && (
            <section className="min-w-0">
              <h2
                className="font-extrabold uppercase tracking-wider pb-1 mb-2 border-b-2"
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
                className="font-extrabold uppercase tracking-wider pb-1 mb-3 border-b-2"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
                  fontSize: `${sizes.sectionHeading}px`,
                }}
              >
                {headings.experience}
              </h2>
              <div className="flex flex-col">
                {resume.experience.map((exp, idx) => {
                  const bullets = getVisibleBullets(exp.details);
                  const isLast = idx === resume.experience.length - 1;
                  return (
                    <article
                      key={exp.id}
                      className={`relative pl-5 min-w-0 ${isLast ? '' : 'border-l-2 border-slate-200'}`}
                      style={{ paddingBottom: isLast ? 0 : `${gaps.expItem}px` }}
                    >
                      <span
                        className="absolute -left-[6px] top-1 w-2.5 h-2.5 rounded-full bg-white border-2"
                        style={{ borderColor: accent }}
                      />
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
                          className="font-semibold italic text-slate-500 mt-0.5"
                          style={{ fontSize: `${sizes.expCompany}px` }}
                        >
                          {exp.company}
                        </p>
                      )}
                      {bullets.length > 0 && (
                        <ul
                          className="mt-1.5 flex flex-col gap-1 text-slate-600"
                          style={{ fontSize: `${sizes.expDetails}px`, lineHeight: sizes.expLineHeight }}
                        >
                          {bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-1.5 min-w-0">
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
                className="font-extrabold uppercase tracking-wider pb-1 mb-2.5 border-b-2"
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
                    {proj.url && (
                      <p className="font-medium mt-0.5" style={{ color: accent, fontSize: `${sizes.expPeriod}px` }}>
                        {stripProtocol(proj.url)}
                      </p>
                    )}
                    {proj.description && (
                      <p
                        className="text-slate-600 mt-0.5 leading-relaxed"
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
        </div>

        {/* Right sidebar */}
        <aside
          className="w-[34.5%] shrink-0 border-l border-slate-200 pl-5 min-w-0 flex flex-col"
          style={{ gap: `${gaps.sidebarSection}px` }}
        >
          {hasLinks && (
            <section className="min-w-0">
              <h2
                className="font-extrabold uppercase tracking-wider pb-1 mb-2 border-b-2"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
                  fontSize: `${sizes.sectionHeading}px`,
                }}
              >
                {headings.links}
              </h2>
              <ul
                className="flex flex-col gap-1.5 text-slate-700"
                style={{ fontSize: `${sizes.contactValue}px` }}
              >
                {visibility.linkedin && contact.linkedin && (
                  <li className="flex items-start gap-2 min-w-0">
                    <LinkedinGlyph size={13} className="shrink-0 mt-0.5" style={{ color: accent }} aria-hidden="true" />
                    <span className="font-medium break-all">{stripProtocol(contact.linkedin)}</span>
                  </li>
                )}
                {visibility.website && contact.website && (
                  <li className="flex items-start gap-2 min-w-0">
                    <Globe size={13} className="shrink-0 mt-0.5" style={{ color: accent }} aria-hidden="true" />
                    <span className="font-medium break-all">{stripProtocol(contact.website)}</span>
                  </li>
                )}
              </ul>
            </section>
          )}

          {visibility.education && resume.education.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-extrabold uppercase tracking-wider pb-1 mb-2 border-b-2"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
                  fontSize: `${sizes.sectionHeading}px`,
                }}
              >
                {headings.education}
              </h2>
              <div className="flex flex-col" style={{ gap: `${gaps.eduItem}px` }}>
                {resume.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 min-w-0"
                  >
                    {edu.period && (
                      <div className="font-bold text-slate-500" style={{ fontSize: `${sizes.eduPeriod}px` }}>
                        {edu.period}
                      </div>
                    )}
                    <h3
                      className="font-bold text-slate-900 mt-0.5 leading-snug"
                      style={{ fontSize: `${sizes.eduDegree}px` }}
                    >
                      {edu.degree}
                    </h3>
                    {edu.institution && (
                      <p className="text-slate-600 mt-0.5" style={{ fontSize: `${sizes.eduInst}px` }}>
                        {edu.institution}
                      </p>
                    )}
                    {edu.gpax && (
                      <p className="text-slate-500 font-medium mt-0.5" style={{ fontSize: `${sizes.eduInst}px` }}>
                        {headings.gpax}: {edu.gpax}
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
                className="font-extrabold uppercase tracking-wider pb-1 mb-2 border-b-2"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
                  fontSize: `${sizes.sectionHeading}px`,
                }}
              >
                {headings.skills}
              </h2>
              <div className="flex flex-col" style={{ gap: `${gaps.skillItem}px` }}>
                {resume.skills.map((skill) => {
                  const tags = splitSkills(skill.items);
                  return (
                    <div key={skill.id} className="min-w-0">
                      <div
                        className="font-bold text-slate-800 mb-1"
                        style={{ fontSize: `${sizes.skillCat}px` }}
                      >
                        {skill.category}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {tags.map((tag, idx) => (
                          <span
                            key={`${skill.id}-${idx}`}
                            className="inline-block bg-slate-100 text-slate-700 border border-slate-200 rounded px-2 py-0.5 font-medium"
                            style={{ fontSize: `${sizes.skillItems}px` }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {visibility.certifications && resume.certifications.length > 0 && (
            <section className="min-w-0">
              <h2
                className="font-extrabold uppercase tracking-wider pb-1 mb-2 border-b-2"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
                  fontSize: `${sizes.sectionHeading}px`,
                }}
              >
                {headings.certifications}
              </h2>
              <ul className="flex flex-col gap-1.5" style={{ fontSize: `${sizes.eduInst}px` }}>
                {resume.certifications.map((cert) => (
                  <li key={cert.id} className="min-w-0">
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
                className="font-extrabold uppercase tracking-wider pb-1 mb-2 border-b-2"
                style={{
                  color: accent,
                  borderColor: `${accent}30`,
                  fontSize: `${sizes.sectionHeading}px`,
                }}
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
