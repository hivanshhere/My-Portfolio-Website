"use client";

import { Github, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[70] overflow-y-auto bg-black/70 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${project.id}-title`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="mx-auto my-8 max-w-5xl overflow-hidden rounded-3xl border border-white/12 bg-panel shadow-glow"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
          >
            <div className="relative h-72">
              <Image src={project.image} alt={`${project.title} interface preview`} fill className="object-cover" sizes="100vw" />
              <button
                type="button"
                onClick={onClose}
                className="focus-ring absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-ink/80 text-white"
                aria-label="Close case study"
              >
                <X size={20} />
              </button>
            </div>
            <div className="grid gap-8 p-6 md:p-9 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="eyebrow">{project.number} Case Study</p>
                <h3 id={`${project.id}-title`} className="mt-3 font-display text-3xl font-semibold text-white">
                  {project.title} — {project.subtitle}
                </h3>
                <p className="mt-4 leading-7 text-slate-300">{project.longDescription}</p>
                <Link href={project.githubUrl} target="_blank" rel="noreferrer" className="focus-ring mt-6 inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 font-semibold text-ink">
                  <Github size={18} /> View Repository
                </Link>
              </div>
              <div className="grid gap-5">
                <ModalBlock title="Problem" items={[project.problem]} />
                <ModalBlock title="Solution" items={[project.solution]} />
                <ModalBlock title="Key Features" items={project.features} />
                <ModalBlock title="Architecture Overview" items={project.architecture} />
                <ModalBlock title="Important Technical Concepts" items={project.technicalConcepts} />
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan">Tech Stack</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ModalBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
