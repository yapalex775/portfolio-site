// Split triangle: left half solid, right half outlined. Pure geometry, so it needs no font
// and stays crisp at any size.
// Same geometry as src/app/icon.svg (favicon) and src/app/apple-icon.png (180×180 PNG for iOS):
// if you change the paths here, update those too.
type LogoProps = {
  className?: string;
  /** Draw the rounded dark tile behind the mark (as in the favicon). */
  tile?: boolean;
};

// Decorative: the parent link/heading carries the accessible name.
export default function Logo({ className, tile = false }: LogoProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      {tile && <rect width="64" height="64" rx="14" className="fill-surface" />}
      <g stroke="currentColor" strokeWidth={5} strokeLinejoin="round">
        <path d="M32 13 54 51H32Z" fill="none" />
        <path d="M32 13V51H10Z" fill="currentColor" />
      </g>
    </svg>
  );
}
