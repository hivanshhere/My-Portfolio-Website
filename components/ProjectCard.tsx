"use client";

import { ExternalLink, Github, Maximize2 } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project, onOpen, featured = false }: { project: Project; onOpen: () => void; featured?: boolean }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className={`group glass overflow-hidden rounded-3xl ${featured ? "grid gap-0 lg:grid-cols-[1.02fr_0.98fr]" : ""}`}
    >
      <button type="button" onClick={onOpen} className="focus-ring relative min-h-64 w-full overflow-hidden text-left" aria-label={`Open ${project.title} case study`}>
        <Image
          src={project.image}
          alt={`${project.title} interface preview`}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
        />
        <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-ink/70 text-white backdrop-blur">
          <Maximize2 size={17} />
        </span>
      </button>
      <div className={featured ? "p-7 md:p-9" : "p-6"}>
        <div className="flex items-center justify-between gap-4">
          <span className="font-display text-sm font-semibold text-cyan">{project.number}</span>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{project.category}</span>
        </div>
        <h3 className={`${featured ? "mt-8 text-3xl md:text-4xl" : "mt-6 text-2xl"} font-display font-semibold text-white`}>
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-cyan">{project.subtitle}</p>
        <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, featured ? 8 : 5).map((tech) => (
            <span key={tech} className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-slate-200">
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={onOpen} className="focus-ring rounded-full border border-cyan/40 px-4 py-2 text-sm font-semibold text-cyan transition hover:bg-cyan hover:text-ink">
            Case Study
          </button>
          <Link href={project.githubUrl} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/30">
            <Github size={16} /> GitHub
          </Link>
          {project.liveUrl ? (
            <Link href={project.liveUrl} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">
              <ExternalLink size={16} /> Live Demo
            </Link>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
