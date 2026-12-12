import { skillGroups } from "@/data/skills";
import Card from "./Card";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-24 px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 id="skills-heading" className="text-3xl font-bold text-text sm:text-4xl">
          Skills
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <Card key={group.name} className="p-6">
              <h3 className="text-lg font-medium text-text">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
