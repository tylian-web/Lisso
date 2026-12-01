// Illustration du produit en attendant vos vraies photos.
// Quand vous aurez vos photos, mettez-les dans public/images/
// et remplacez ce composant par <Image src="/images/produit.jpg" ... />.
export function RollerIllustration() {
  return (
    <svg viewBox="0 0 400 400" fill="none" className="h-auto w-[92%]" aria-hidden="true">
      <rect x="30" y="250" width="340" height="110" rx="26" fill="rgb(var(--vert))" opacity=".22" />
      <rect x="30" y="250" width="340" height="22" rx="11" fill="rgb(var(--vert))" opacity=".18" />
      <g className="hair-drift" stroke="rgb(var(--pelage))" strokeWidth="2.6" strokeLinecap="round">
        <path d="M270 282c8-4 14 2 22-1" /><path d="M300 300c6 3 12-3 19 1" /><path d="M285 320c9-2 11 5 20 2" />
        <path d="M325 285c5 5 11 0 16 4" /><path d="M318 330c7-3 12 3 19 0" /><path d="M262 312c4 4 10-1 15 3" />
        <path d="M340 310c6-2 9 4 14 1" /><path d="M296 340c5 3 10-2 16 1" />
      </g>
      <path d="M60 300 H232" stroke="rgb(var(--surface))" strokeWidth="40" strokeLinecap="round" opacity=".55" />
      <path d="M196 236 L132 92" stroke="rgb(var(--fg))" strokeWidth="22" strokeLinecap="round" />
      <path d="M196 236 L132 92" stroke="rgb(var(--jaune))" strokeWidth="10" strokeLinecap="round" opacity=".9" />
      <g transform="translate(150 222) rotate(-8)">
        <rect x="0" y="0" width="140" height="74" rx="30" fill="rgb(var(--fg))" />
        <rect x="10" y="8" width="120" height="58" rx="24" fill="rgb(var(--vert))" />
        <g stroke="rgb(var(--vert-ink))" strokeWidth="3" opacity=".45" strokeLinecap="round">
          <path d="M28 14v46" /><path d="M44 14v46" /><path d="M60 14v46" /><path d="M76 14v46" /><path d="M92 14v46" /><path d="M108 14v46" />
        </g>
        <rect x="34" y="-28" width="74" height="30" rx="10" fill="rgb(var(--surface))" stroke="rgb(var(--fg))" strokeWidth="4" />
        <g stroke="rgb(var(--pelage))" strokeWidth="2.4" strokeLinecap="round">
          <path d="M44 -14c8-5 14 4 22-1" /><path d="M60 -8c7-4 13 3 20 0" /><path d="M78 -16c6 3 10-3 18 1" />
        </g>
      </g>
      <g stroke="rgb(var(--fg))" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".7">
        <path d="M70 200 H120" /><path d="M84 186 L70 200 L84 214" />
        <path d="M330 200 H280" /><path d="M316 186 L330 200 L316 214" />
      </g>
    </svg>
  );
}
