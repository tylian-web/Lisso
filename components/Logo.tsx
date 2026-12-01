export function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 214 76" className={className} role="img" aria-label="lisso">
      <g transform="translate(0 8)">
        <rect x="0" y="6" width="54" height="50" rx="20" fill="rgb(var(--vert))" />
        <path d="M17 18v26M27 18v26M37 18v26" stroke="rgb(var(--bg))" strokeWidth="4" strokeLinecap="round" />
      </g>
      <text
        x="68" y="58"
        fontFamily='"Bricolage Grotesque Variable", sans-serif'
        fontWeight="800" fontSize="62" letterSpacing="-3"
        fill="currentColor"
      >
        lisso<tspan fill="rgb(var(--jaune))">.</tspan>
      </text>
    </svg>
  );
}
