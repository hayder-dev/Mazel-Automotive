export default function CarOutline({ className = '' }) {
  return (
    <svg viewBox="0 0 200 80" className={`auto-lijn ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path pathLength="1" d="M10 58 L14 44 Q18 38 30 36 L62 32 L84 18 Q90 14 100 14 L136 14 Q146 14 154 22 L168 34 Q186 36 190 44 L192 58" />
      <path pathLength="1" d="M88 30 L100 20 L132 20 Q140 20 146 26 L152 32 Z" />
      <circle pathLength="1" cx="48" cy="60" r="11" />
      <circle pathLength="1" cx="158" cy="60" r="11" />
      <path pathLength="1" d="M59 58 H147 M10 58 H37 M169 58 H192" />
    </svg>
  );
}
