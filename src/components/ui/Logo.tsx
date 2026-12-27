interface LogoProps {
  /** Kept for callers; the photo mark works on both light and dark grounds. */
  tone?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Roha mark: a round crop of the real carved Roha Weyba sign (logo.png).
 * The PNG is a fallback for browsers without WebP support.
 */
export function LogoMark({
  className = 'h-9 w-9',
  alt = '',
}: {
  tone?: 'light' | 'dark';
  className?: string;
  alt?: string;
}) {
  return (
    <picture>
      <source srcSet="/images/logo-mark.webp" type="image/webp" />
      <img
        src="/images/logo-mark.png"
        alt={alt}
        width={256}
        height={256}
        className={`shrink-0 rounded-full object-cover ${className}`}
        decoding="async"
      />
    </picture>
  );
}

export function Logo({ tone = 'light', compact = false, className = '' }: LogoProps) {
  const text = tone === 'light' ? 'text-ivory' : 'text-forest-900';
  const sub = tone === 'light' ? 'text-ivory/55' : 'text-forest-900/60';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className={compact ? 'h-9 w-9' : 'h-11 w-11'} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.7rem] font-semibold leading-[1.05] tracking-[0.04em] ${text}`}>ሮሃ</span>
        {!compact && (
          <span className={`mt-1.5 font-sans text-[10px] font-medium tracking-[0.12em] ${sub}`}>ዌይባ እና ስፓ</span>
        )}
      </span>
    </span>
  );
}
