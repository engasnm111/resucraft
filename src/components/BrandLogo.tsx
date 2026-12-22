import { useId } from 'react';

interface BrandLogoProps {
  compact?: boolean;
  subtitle?: string;
}

export function BrandLogo({ compact = false, subtitle }: BrandLogoProps) {
  const gradId = useId();
  const sheetId = useId();

  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#14B8A6" />
          </linearGradient>
          <linearGradient id={sheetId} x1="9" y1="6" x2="27" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#ECFEFF" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="9" fill="#0C0F14" />
        <rect
          x="0.75"
          y="0.75"
          width="34.5"
          height="34.5"
          rx="8.25"
          stroke={`url(#${gradId})`}
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />
        <path
          d="M10 8.5C10 7.67157 10.6716 7 11.5 7H20.2L26 12.8V27.5C26 28.3284 25.3284 29 24.5 29H11.5C10.6716 29 10 28.3284 10 27.5V8.5Z"
          fill={`url(#${sheetId})`}
        />
        <path d="M20.2 7L26 12.8H21.7C20.8716 12.8 20.2 12.1284 20.2 11.3V7Z" fill="#99F6E4" />
        <rect x="13" y="13" width="6" height="2" rx="1" fill="#0F172A" />
        <rect x="13" y="17.5" width="10" height="1.75" rx="0.875" fill="#64748B" />
        <rect x="13" y="21.25" width="7.5" height="1.75" rx="0.875" fill="#94A3B8" />
        <path
          d="M21.2 28.4L27.6 22L30 24.4L23.6 30.8L20.3 31.7L21.2 28.4Z"
          fill={`url(#${gradId})`}
          stroke="#0C0F14"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M26.2 23.4L28.6 25.8" stroke="#FFFFFF" strokeWidth="1.1" strokeLinecap="round" />
      </svg>

      {!compact && (
        <div className="leading-tight min-w-0">
          <div className="text-[15px] font-extrabold tracking-tight text-[var(--text-primary)]">
            Resu<span className="text-[var(--accent-text)]">Craft</span>
          </div>
          {subtitle && (
            <p className="text-[11px] font-medium text-[var(--text-secondary)] truncate">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
