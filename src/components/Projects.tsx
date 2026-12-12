import type { CaseStudy } from "@/lib/content/projects";
import CaseStudyCard from "./case-study/CaseStudyCard";

export default function Projects({ projects }: { projects: readonly CaseStudy[] }) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24 px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 id="projects-heading" className="text-3xl font-bold text-text sm:text-4xl">
          Case studies
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Selected professional work. Architecture diagrams are simplified and kept at a high level.
        </p>
        <div className="mt-10 space-y-10">
          {projects.map((project) => (
            <CaseStudyCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
