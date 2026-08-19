"use client";

import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Hero() {
  return (
    <section id="home" className="section-shell flex min-h-screen items-center pt-28">
      <div className="grid w-full gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="eyebrow">Full Stack Developer</p>
          <h1 className="mt-5 font-display text-5xl font-semibold tracking-normal text-white sm:text-6xl lg:text-7xl">
            Vansh Mittal
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-8 text-slate-300">
            B.Tech CSE student focused on building full-stack web applications, practical software systems, and AI-powered tools for real-world problems.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-sm font-medium text-slate-200">
            <span className="rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-cyan">Full Stack Developer</span>
            <span className="rounded-full border border-blue/30 bg-blue/10 px-4 py-2 text-blue">AI & Data Science</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Software Development</span>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="#projects" className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-6 py-3 font-semibold text-ink transition hover:bg-white">
              View My Projects <ArrowDown size={18} />
            </Link>
            <Link href={siteConfig.resume} className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/14 px-6 py-3 font-semibold text-white transition hover:border-cyan/60 hover:text-cyan">
              Download Resume <Download size={18} />
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <SocialLink href={siteConfig.github} label="GitHub" icon={<Github size={18} />} />
            <SocialLink href={siteConfig.linkedin} label="LinkedIn" icon={<Linkedin size={18} />} />
            <SocialLink href={siteConfig.email ? `mailto:${siteConfig.email}` : ""} label="Email" icon={<Mail size={18} />} />
          </div>
        </motion.div>
        <motion.div
          className="glass rounded-[2rem] p-5"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <div className="rounded-[1.5rem] border border-white/10 bg-ink p-5">
            <div className="mb-5 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <pre className="whitespace-pre-wrap font-mono text-sm leading-7 text-slate-300">
              <code>{`vansh@portfolio:~$ whoami
Vansh Mittal
Full Stack Developer
AI & Data Science

vansh@portfolio:~$ projects
> FreshMart
> CampusBot
> RapidRack
> Firewall Simulator`}</code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  const disabled = !href;
  return disabled ? (
    <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-500" title={`${label} can be configured in config/site.ts`}>
      {icon} {label}
    </span>
  ) : (
    <Link href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan/50 hover:text-cyan">
      {icon} {label}
    </Link>
  );
}
