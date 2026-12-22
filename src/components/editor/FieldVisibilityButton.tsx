import { Eye, EyeOff } from 'lucide-react';

interface FieldVisibilityButtonProps {
  visible: boolean;
  onToggle: () => void;
  showLabel: string;
  hideLabel: string;
}

export function FieldVisibilityButton({
  visible,
  onToggle,
  showLabel,
  hideLabel,
}: FieldVisibilityButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={visible}
      className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium transition-colors ${
        visible
          ? 'text-[var(--accent-text)] hover:bg-[var(--accent-soft)]'
          : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)]'
      }`}
    >
      {visible ? <Eye size={12} aria-hidden="true" /> : <EyeOff size={12} aria-hidden="true" />}
      <span>{visible ? showLabel : hideLabel}</span>
    </button>
  );
}
