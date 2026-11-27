interface BrandLogoProps {
  /** 'dark' when rendered on dark surfaces (#0A0A0A / #111E4C), 'light' on white/gray surfaces */
  surface?: 'dark' | 'light';
  /** Compact icon-only mode for small spaces */
  iconOnly?: boolean;
  className?: string;
}

/**
 * Faithful vector rendering of the All American English triangular emblem
 * (split crimson #CD0F11 left chevron and navy #111E4C right chevron enclosing
 * the stylized lowercase "e" in the lower apex), always on transparent background.
 */
export function BrandLogo({ surface = 'dark', iconOnly = false, className = '' }: BrandLogoProps) {
  const navyStroke = surface === 'dark' ? '#FFFFFF' : '#111E4C';
  const wordmarkColor = surface === 'dark' ? 'text-white' : 'text-[#111E4C]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="28"
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Left crimson outer leg */}
        <path
          d="M32 3L4.5 52H15.2L32 21.5L32 3Z"
          fill="#CD0F11"
        />
        {/* Right navy/white outer leg */}
        <path
          d="M32 3L59.5 52H48.8L32 21.5V3Z"
          fill={navyStroke}
        />
        {/* Inner red diagonal accent */}
        <path
          d="M32 14.5L17.5 41.5H24.2L32 27L32 14.5Z"
          fill="#CD0F11"
        />
        {/* Inner navy/white diagonal accent */}
        <path
          d="M32 14.5L46.5 41.5H39.8L32 27V14.5Z"
          fill={navyStroke}
        />
        {/* Stylized lowercase 'e' core */}
        <path
          d="M32 34.5C27.2 34.5 23.6 38 23.6 42.8C23.6 47.7 27.3 51.2 32.5 51.2C36 51.2 38.7 49.6 40 47.2L36.5 45.3C35.7 46.6 34.3 47.4 32.6 47.4C30.1 47.4 28.4 46 28.1 44H40.5C40.6 43.5 40.7 42.9 40.7 42.3C40.7 37.6 37.1 34.5 32 34.5ZM28.2 40.9C28.6 39 30.1 37.9 32.1 37.9C34.1 37.9 35.6 39 36 40.9H28.2Z"
          fill="#CD0F11"
        />
      </svg>

      {!iconOnly && (
        <span
          className={`font-[var(--font-display)] text-[14px] sm:text-[15px] font-extrabold tracking-[-0.03em] leading-none ${wordmarkColor}`}
        >
          ALL AMERICAN ENGLISH
        </span>
      )}
    </span>
  );
}
