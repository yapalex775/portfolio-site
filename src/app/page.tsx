import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Skills from "@/components/Skills";
import { getProjects } from "@/lib/content/projects";
import { getResumeHref } from "@/lib/resume";

export default function Home() {
  const resumeHref = getResumeHref();

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero resumeHref={resumeHref} />
        <Skills />
        <Projects projects={getProjects()} />
        <Contact resumeHref={resumeHref} />
      </main>
      <SiteFooter />
    </>
  );
}
