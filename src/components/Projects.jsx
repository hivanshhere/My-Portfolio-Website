import { useState } from "react";
import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";
import ProjectModal from "./ProjectModal.jsx";
import SectionHeader from "./SectionHeader.jsx";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="border-y border-white/10 bg-panel/30">
      <div className="section-shell">
        <SectionHeader kicker="Projects" title="Selected work.">
          Four focused projects spanning full-stack web development, AI integration, Java software, DSA concepts, and Python GUI simulation.
        </SectionHeader>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />
          ))}
        </div>
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
