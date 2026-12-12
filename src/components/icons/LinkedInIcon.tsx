// Self-drawn rounded-square "in" monogram (not copied from a brand-icon pack).
// Decorative: the surrounding link carries the label.
export default function LinkedInIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 10.5V16" />
      <circle cx="8" cy="7.75" r="0.6" fill="currentColor" />
      <path d="M12 16v-5.5M12 13c0-1.5 1-2.5 2.25-2.5S16.5 11.5 16.5 13v3" />
    </svg>
  );
}
