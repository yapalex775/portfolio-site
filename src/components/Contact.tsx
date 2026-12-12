import { profile } from "@/data/profile";
import Card from "./Card";
import { accentButton, secondaryButton, tertiaryLink } from "./buttonStyles";
import LinkedInIcon from "./icons/LinkedInIcon";
import MailIcon from "./icons/MailIcon";

export default function Contact({ resumeHref }: { resumeHref: string | null }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <Card className="p-8 sm:p-12">
          <h2 id="contact-heading" className="text-3xl font-bold text-text sm:text-4xl">
            {profile.contactHeading}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{profile.contactPitch}</p>
          <p className="mt-3 font-mono text-xs text-muted">{profile.location}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className={accentButton}>
              <MailIcon className="size-4" />
              Email me
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
            {resumeHref !== null && (
              <a href={resumeHref} target="_blank" rel="noopener noreferrer" className={tertiaryLink}>
                View resume
              </a>
            )}
          </div>
          <p className="mt-4 font-mono text-sm text-text select-all">{profile.email}</p>
        </Card>
      </div>
    </section>
  );
}
