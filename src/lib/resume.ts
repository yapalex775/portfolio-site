import fs from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";

let warned = false;

/**
 * Returns the public URL of the resume PDF, or null when the file is absent so
 * every resume link can be hidden. Evaluated at build time (static export).
 */
export function getResumeHref(): string | null {
  if (fs.existsSync(path.join(process.cwd(), "public", profile.resumeFile))) {
    return "/" + profile.resumeFile;
  }
  if (!warned) {
    warned = true;
    console.warn("[resume] public/alexius-yap-resume.pdf not found; resume links hidden");
  }
  return null;
}
