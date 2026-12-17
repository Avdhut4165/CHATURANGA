import logo from '../../assets/logo.webp';

/** Game logo: transparent-background WebP, embedded in the bundle as a data URI. */
export function Logo({ className = '' }: { className?: string }) {
  return <img className={`logo ${className}`} src={logo} width={1200} height={502} alt="Chaturanga" draggable={false} />;
}
