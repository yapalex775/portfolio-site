interface TagListProps {
  tags: readonly string[];
  label?: string;
  className?: string;
}

/** A row of small mono tags, rendered as a list. */
export default function TagList({ tags, label, className = "" }: TagListProps) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
