import type { CaseStudy } from "@/lib/content/projects";
import Card from "@/components/Card";
import TagList from "@/components/TagList";
import AchievementTiles from "./AchievementTiles";
import ArchitecturePanel from "./ArchitecturePanel";
import MarkdownBody from "./MarkdownBody";
import PointList from "./PointList";

const kindLabel: Record<CaseStudy["kind"], string> = {
  professional: "Professional",
  personal: "Personal",
  freelance: "Freelance",
};

export default function CaseStudyCard({ project }: { project: CaseStudy }) {
  const { slug } = project;
  const titleId = `${slug}-title`;
  const eyebrow = [project.company, project.role, project.period].filter(Boolean).join(" · ");

  return (
    <Card as="article" id={slug} labelledBy={titleId} className="scroll-mt-24 p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-6">
          <div>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-muted">
              <span>{eyebrow}</span>
              <span className="rounded-full border border-border px-2 py-0.5 text-[11px] uppercase tracking-wider">
                {kindLabel[project.kind]}
              </span>
            </p>
            <h3 id={titleId} className="mt-3 text-2xl font-bold text-text sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 text-lg text-text/90">{project.tagline}</p>
          </div>

          <MarkdownBody root={project.body} />

          <TagList tags={project.stack} label="Tech stack" />

          <div className="grid gap-6 sm:grid-cols-2">
            {project.highlights.map((h, i) => (
              <PointList key={i} title={h.title} layer={h.layer} points={h.points} />
            ))}
          </div>

          <AchievementTiles achievements={project.achievements} />

          {project.links && (project.links.live || project.links.source) && (
            <div className="flex flex-wrap gap-3">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border px-4 py-1.5 text-sm text-text hover:border-accent"
                >
                  Live site
                </a>
              )}
              {project.links.source && (
                <a
                  href={project.links.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border px-4 py-1.5 text-sm text-text hover:border-accent"
                >
                  Source
                </a>
              )}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <ArchitecturePanel slug={slug} architecture={project.architecture} />
        </div>
      </div>
    </Card>
  );
}
