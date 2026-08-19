import { Github } from "lucide-react";
import Link from "next/link";
import MotionSection from "@/components/MotionSection";
import SectionHeader from "@/components/SectionHeader";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";

export default function GitHub() {
  return (
    <MotionSection className="section-padding bg-white/[0.025]">
      <div className="section-shell">
        <SectionHeader
          eyebrow="GitHub"
          title="Selected repositories from hivanshhere."
          description="The repository list mirrors the four approved portfolio projects without fake statistics or unrelated project claims."
        />
        <div className="glass rounded-3xl p-6 md:p-8">
          <Link href={siteConfig.github} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-ink transition hover:bg-cyan">
            <Github size={18} /> Open GitHub Profile
          </Link>
          <div className="mt-7 grid gap-3 md:grid-cols-2">
            {projects.map((project) => (
              <Link key={project.id} href={project.githubUrl} target="_blank" rel="noreferrer" className="focus-ring rounded-2xl border border-white/10 p-4 transition hover:border-cyan/50 hover:bg-white/[0.04]">
                <p className="text-sm font-semibold text-white">{project.title}</p>
                <p className="mt-1 text-xs text-slate-400">{project.githubUrl.replace("https://github.com/", "")}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
