import Stripes from './Stripes';

export default function Logo({ className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <span className="logo-mazel">Mazel</span>
      <Stripes className="logo-stripes" />
      <span className="logo-auto">Automotives</span>
    </span>
  );
}
