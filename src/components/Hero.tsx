import { profile } from "@/data/profile";
import TagList from "./TagList";
import { accentButton, secondaryButton } from "./buttonStyles";

export default function Hero({ resumeHref }: { resumeHref: string | null }) {
  return (
    <section id="top" aria-labelledby="top-heading" className="scroll-mt-24 px-5 pt-32 pb-16 sm:pt-40">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {profile.headlineStack.join(" · ")}
        </p>
        <h1 id="top-heading" className="mt-4 text-4xl font-bold tracking-tight text-text sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 font-heading text-xl font-medium text-text/90 sm:text-2xl">{profile.title}</p>

        <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
          <p>{profile.bio}</p>
          <p>{profile.focus}</p>
          <p className="text-sm">
            <span className="text-text">Worked with:</span> {profile.workedWith.join(" · ")}
          </p>
        </div>

        <TagList tags={profile.heroTags} label="Core technologies" className="mt-8" />

        <div className="mt-8 flex flex-wrap gap-3">
          {resumeHref !== null && (
            <a href={resumeHref} target="_blank" rel="noopener noreferrer" className={accentButton}>
              View resume
            </a>
          )}
          <a href="#contact" className={resumeHref !== null ? secondaryButton : accentButton}>
            Get in touch
          </a>
        </div>

        <p className="mt-6 font-mono text-xs text-muted">{profile.location}</p>
      </div>
    </section>
  );
}
