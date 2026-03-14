export function DetecLogo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <circle cx="20" cy="20" r="18" fill="url(#detec-gradient)" />
      <path
        d="M20 8a12 12 0 0 1 0 24 12 12 0 0 1 0-24"
        stroke="var(--detec-teal)"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M20 12a8 8 0 0 1 0 16 8 8 0 0 1 0-16"
        stroke="var(--detec-orange)"
        strokeWidth="2.5"
        fill="none"
      />
      <path
        d="M20 16a4 4 0 0 1 0 8 4 4 0 0 1 0-8"
        stroke="var(--detec-purple)"
        strokeWidth="2"
        fill="none"
      />
      <defs>
        <linearGradient id="detec-gradient" x1="0" y1="0" x2="40" y2="40">
          <stop stopColor="#14b8a6" />
          <stop offset="0.5" stopColor="#f97316" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
    </svg>
  );
}
