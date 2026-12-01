// Illustration en attendant vos vraies photos (à mettre dans public/images/).
// Banquette arrière vue de face, housse en hamac accrochée aux appuie-têtes, chien couché dessus.
export function SeatCoverIllustration() {
  return (
    <svg viewBox="0 0 400 400" fill="none" className="h-auto w-[94%]" aria-hidden="true">
      {/* habitacle */}
      <rect x="20" y="40" width="360" height="320" rx="36" fill="rgb(var(--fg))" opacity=".06" />
      {/* appuie-têtes avant (où s'accroche le hamac) */}
      <rect x="62" y="56" width="70" height="44" rx="16" fill="rgb(var(--fg))" opacity=".75" />
      <rect x="268" y="56" width="70" height="44" rx="16" fill="rgb(var(--fg))" opacity=".75" />
      {/* sangles avant */}
      <path d="M97 100 L110 150" stroke="rgb(var(--fg))" strokeWidth="6" strokeLinecap="round" />
      <path d="M303 100 L290 150" stroke="rgb(var(--fg))" strokeWidth="6" strokeLinecap="round" />
      {/* hamac : dossier + assise */}
      <path d="M70 150 Q200 132 330 150 L344 262 Q200 250 56 262 Z" fill="rgb(var(--vert))" />
      <path d="M56 262 Q200 250 344 262 L350 330 Q200 344 50 330 Z" fill="rgb(var(--vert))" opacity=".82" />
      {/* surpiqûres matelassées */}
      <g stroke="rgb(var(--vert-ink))" strokeOpacity=".35" strokeWidth="2" strokeDasharray="6 6">
        <path d="M80 190 Q200 176 320 190" /><path d="M76 228 Q200 214 324 228" />
        <path d="M140 156 L134 258" /><path d="M200 146 L200 254" /><path d="M260 156 L266 258" />
      </g>
      {/* fentes de ceinture */}
      <g fill="rgb(var(--jaune))">
        <rect x="122" y="256" width="26" height="8" rx="4" /><rect x="187" y="252" width="26" height="8" rx="4" /><rect x="252" y="256" width="26" height="8" rx="4" />
      </g>
      {/* chien couché */}
      <g transform="translate(116 206)">
        <ellipse cx="86" cy="64" rx="92" ry="34" fill="rgb(var(--pelage))" />
        <circle cx="168" cy="40" r="30" fill="rgb(var(--pelage))" />
        <path d="M150 18 Q140 -6 160 6 Z" fill="#8F5C2C" />
        <path d="M186 16 Q200 -4 194 22 Z" fill="#8F5C2C" />
        <circle cx="178" cy="38" r="4" fill="rgb(var(--fg))" />
        <ellipse cx="196" cy="50" rx="7" ry="5" fill="rgb(var(--fg))" />
        <path d="M8 64 Q-18 40 -8 22" stroke="rgb(var(--pelage))" strokeWidth="12" strokeLinecap="round" />
        <ellipse cx="150" cy="92" rx="22" ry="9" fill="#B87A3D" />
        <ellipse cx="96" cy="94" rx="22" ry="9" fill="#B87A3D" />
      </g>
      {/* gouttes d'eau qui perlent = imperméable */}
      <g fill="rgb(var(--surface))" opacity=".9">
        <path d="M84 296 q6 -12 12 0 a6 6 0 1 1 -12 0z" /><path d="M308 300 q6 -12 12 0 a6 6 0 1 1 -12 0z" /><path d="M284 318 q5 -10 10 0 a5 5 0 1 1 -10 0z" />
      </g>
    </svg>
  );
}
