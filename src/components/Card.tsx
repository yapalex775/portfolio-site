import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  as?: "div" | "article";
  id?: string;
  labelledBy?: string;
  className?: string;
}

/** D-002 surface card: rounded-3xl, hairline border and a faint top-edge highlight. */
export default function Card({ children, as: Tag = "div", id, labelledBy, className = "" }: CardProps) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={`relative overflow-hidden rounded-3xl border border-border bg-surface ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent"
      />
      {children}
    </Tag>
  );
}
