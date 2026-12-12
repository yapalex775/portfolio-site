import type { CaseStudy } from "@/lib/content/projects";
import CheckIcon from "@/components/icons/CheckIcon";

interface AchievementTilesProps {
  achievements: CaseStudy["achievements"];
}

export default function AchievementTiles({ achievements }: AchievementTilesProps) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {achievements.map((item, i) =>
        item.value !== undefined ? (
          // dt (label) comes first in the DOM; flex-col-reverse shows the value on top.
          <div key={i} className="flex flex-col-reverse gap-1 rounded-2xl border border-border bg-surface-2 p-4">
            <dt className="text-sm text-muted">{item.label}</dt>
            <dd className="font-mono text-2xl font-medium text-emerald-400">{item.value}</dd>
          </div>
        ) : (
          <div key={i} className="flex items-start gap-3 rounded-2xl border border-border bg-surface-2 p-4">
            <dt className="sr-only">Outcome</dt>
            <dd className="flex items-start gap-3 text-sm text-text">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-400" />
              {item.label}
            </dd>
          </div>
        ),
      )}
    </dl>
  );
}
