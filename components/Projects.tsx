"use client";

import { useState } from "react";
import MotionSection from "@/components/MotionSection";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import SectionHeader from "@/components/SectionHeader";
import { Project, projects } from "@/data/projects";

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [featured, ...others] = projects;

  return (
    <MotionSection id="projects" className="section-padding">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Four real builds, each showing a different side of software development."
          description="Project information is limited to the approved GitHub repositories and avoids fake metrics, demo URLs, or invented experience."
        />
        <div className="grid gap-5">
          <ProjectCard project={featured} onOpen={() => setSelected(featured)} featured />
          <div className="grid gap-5 lg:grid-cols-3">
            {others.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={() => setSelected(project)} />
            ))}
          </div>
        </div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </MotionSection>
  );
}
