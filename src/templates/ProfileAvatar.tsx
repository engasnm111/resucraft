import type { CSSProperties } from 'react';
import { getInitials } from './helpers';

interface ProfileAvatarProps {
  image: string | null;
  name: string;
  size: number;
  primaryColor: string;
  borderStyle?: CSSProperties;
}

export function ProfileAvatar({
  image,
  name,
  size,
  primaryColor,
  borderStyle,
}: ProfileAvatarProps) {
  const initialsFontSize = Math.max(14, Math.round(size * 0.28));

  return (
    <div
      className="rounded-full overflow-hidden shrink-0 flex items-center justify-center"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        ...borderStyle,
      }}
    >
      {image ? (
        <img
          src={image}
          alt={name || 'Profile photo'}
          width={size}
          height={size}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center font-bold text-white select-none"
          style={{
            backgroundColor: primaryColor,
            fontSize: `${initialsFontSize}px`,
          }}
        >
          {getInitials(name)}
        </div>
      )}
    </div>
  );
}

interface GlyphProps {
  size?: number;
  className?: string;
  style?: CSSProperties;
  'aria-hidden'?: boolean | 'true' | 'false';
}

export function LinkedinGlyph({ size = 12, className, style, ...rest }: GlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden={rest['aria-hidden'] ?? true}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
