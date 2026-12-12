import { profile } from "@/data/profile";
import Logo from "./Logo";

const navLink = "rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-text";

// Plain <a href="#…"> anchors: in-page links need no router (no routerLink equivalent).
export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 mx-auto w-fit">
      <nav
        aria-label="Primary"
        className="flex items-center gap-1 rounded-full border border-border bg-surface/80 p-1.5 shadow-lg shadow-black/30 backdrop-blur-md"
      >
        <a
          href="#top"
          aria-label={`${profile.name}, back to top`}
          className="flex items-center rounded-full px-2.5 py-1.5 text-accent"
        >
          <Logo className="size-5" />
        </a>
        <a href="#skills" className={navLink}>
          Skills
        </a>
        <a href="#projects" className={navLink}>
          Work
        </a>
        <a
          href="#contact"
          className="ml-1 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
