import { profile } from "@/data/profile";
import LinkedInIcon from "./icons/LinkedInIcon";
import MailIcon from "./icons/MailIcon";

const iconLink = "rounded-full p-2 text-muted transition-colors hover:text-text";

export default function SiteFooter() {
  // Evaluated at build time; updates on each deploy.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-5 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} {profile.name}
        </p>
        <div className="flex items-center gap-2">
          <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`} className={iconLink}>
            <MailIcon />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${profile.name} on LinkedIn`}
            className={iconLink}
          >
            <LinkedInIcon />
          </a>
        </div>
        <p className="text-xs text-muted">Built with Next.js</p>
      </div>
    </footer>
  );
}
