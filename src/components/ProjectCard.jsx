import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export default function ProjectCard({ project, onOpen }) {
  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <motion.article
      layout
      whileHover={{ y: -8 }}
      onPointerMove={handlePointerMove}
      className={`card-spotlight group rounded-md border border-line bg-panel/80 shadow-glow transition hover:border-cyan/60 ${
        project.featured ? "lg:col-span-2" : ""
      }`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent opacity-0 transition group-hover:opacity-100" />
      <button type="button" onClick={() => onOpen(project)} className="block w-full p-0 text-left" aria-label={`Open details for ${project.title}`}>
        <div className={`grid gap-0 ${project.featured ? "lg:grid-cols-[0.95fr_1.05fr]" : ""}`}>
          <div className="overflow-hidden rounded-t-md bg-white/[0.03] lg:rounded-l-md lg:rounded-tr-none">
            <img
              src={project.image}
              alt={`${project.title} interface illustration`}
              className="h-56 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-64"
            />
          </div>
          <div className="p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="font-display text-sm font-bold text-cyan">{project.number}</span>
              {project.featured ? (
                <span className="rounded-md border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-bold text-cyan">
                  Featured
                </span>
              ) : null}
            </div>
            <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
            <p className="mt-3 line-clamp-4 leading-7 text-slate-300">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.slice(0, project.featured ? 8 : 5).map((tech) => (
                <span key={tech} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition group-hover:border-cyan/20">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </button>

      <div className="flex flex-wrap gap-3 border-t border-white/10 p-5 sm:p-6">
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
          <Github size={17} aria-hidden="true" />
          GitHub
        </a>
        {project.liveUrl ? (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
            <ExternalLink size={17} aria-hidden="true" />
            Live Website
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}
