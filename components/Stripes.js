export const STREPEN = ['M8 0H26L18 20H0Z', 'M30 0H42L34 20H22Z', 'M46 0H54L46 20H38Z'];

export default function Stripes({ className = '', kleur = '#E30613', ...rest }) {
  return (
    <svg viewBox="0 0 54 20" className={`stripes ${className}`} aria-hidden="true" focusable="false" {...rest}>
      {STREPEN.map((d, i) => (
        <path key={i} d={d} fill={kleur} style={{ '--s': i }} />
      ))}
    </svg>
  );
}
