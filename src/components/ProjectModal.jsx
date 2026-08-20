import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { useEffect } from "react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onMouseDown={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-md border border-line bg-panel shadow-2xl"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-panel/95 p-5 backdrop-blur">
              <div>
                <p className="section-kicker mb-1">Project Details</p>
                <h3 id="project-modal-title" className="font-display text-2xl font-bold text-white">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-white/5 text-white transition hover:border-cyan hover:text-cyan"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-8 p-5 sm:p-6 lg:grid-cols-[0.9fr_1.1fr]">
              <img src={project.image} alt={`${project.title} visual summary`} className="w-full rounded-md border border-white/10 bg-ink object-cover" />
              <div>
                <h4 className="font-display text-lg font-semibold text-white">Overview</h4>
                <p className="mt-2 leading-7 text-slate-300">{project.description}</p>

                <h4 className="mt-6 font-display text-lg font-semibold text-white">Problem</h4>
                <p className="mt-2 leading-7 text-slate-300">{project.problem}</p>

                <h4 className="mt-6 font-display text-lg font-semibold text-white">Solution</h4>
                <p className="mt-2 leading-7 text-slate-300">{project.solution}</p>
              </div>
            </div>

            <div className="grid gap-6 border-t border-white/10 p-5 sm:p-6 lg:grid-cols-3">
              <DetailList title="Features" items={project.features} />
              <DetailList title="Technologies" items={project.technologies} />
              <DetailList title="Technical Concepts" items={project.concepts} />
            </div>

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
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function DetailList({ title, items }) {
  return (
    <div>
      <h4 className="font-display text-lg font-semibold text-white">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
