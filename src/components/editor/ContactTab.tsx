import type { UiDictionary } from '../../i18n/translations';
import type { ContactInfo, ResumeDocument } from '../../schemas/resumeSchema';
import { useResumeStore } from '../../store/useResumeStore';
import { FieldVisibilityButton } from './FieldVisibilityButton';

interface ContactTabProps {
  resume: ResumeDocument;
  t: UiDictionary;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors';

export function ContactTab({ resume, t }: ContactTabProps) {
  const updateContactField = useResumeStore((s) => s.updateContactField);
  const toggleVisibility = useResumeStore((s) => s.toggleVisibility);

  const fields: Array<{
    key: keyof ContactInfo;
    label: string;
    placeholder: string;
    type?: string;
    multiline?: boolean;
  }> = [
    { key: 'phone', label: t.contact.phoneLabel, placeholder: t.contact.phonePlaceholder, type: 'tel' },
    { key: 'email', label: t.contact.emailLabel, placeholder: t.contact.emailPlaceholder, type: 'email' },
    { key: 'linkedin', label: t.contact.linkedinLabel, placeholder: t.contact.linkedinPlaceholder },
    { key: 'website', label: t.contact.websiteLabel, placeholder: t.contact.websitePlaceholder },
    { key: 'address', label: t.contact.addressLabel, placeholder: t.contact.addressPlaceholder, multiline: true },
  ];

  return (
    <div className="space-y-5">
      <div className="border-b border-[var(--border-subtle)] pb-2.5">
        <h3 className="text-sm font-bold text-[var(--text-primary)]">{t.contact.heading}</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map(({ key, label, placeholder, type = 'text', multiline }) => {
          const isVisible = resume.visibility[key];
          return (
            <div key={key} className={multiline ? 'sm:col-span-2' : ''}>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor={`field-contact-${key}`}
                  className="text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {label}
                </label>
                <FieldVisibilityButton
                  visible={isVisible}
                  onToggle={() => toggleVisibility(key)}
                  showLabel={t.visibility.show}
                  hideLabel={t.visibility.hide}
                />
              </div>
              {multiline ? (
                <textarea
                  id={`field-contact-${key}`}
                  rows={3}
                  value={resume.personal.contact[key]}
                  onChange={(e) => updateContactField(key, e.target.value)}
                  placeholder={placeholder}
                  className={`${INPUT_CLASS} resize-y ${isVisible ? '' : 'opacity-50'}`}
                />
              ) : (
                <input
                  id={`field-contact-${key}`}
                  type={type}
                  value={resume.personal.contact[key]}
                  onChange={(e) => updateContactField(key, e.target.value)}
                  placeholder={placeholder}
                  className={`${INPUT_CLASS} ${isVisible ? '' : 'opacity-50'}`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
