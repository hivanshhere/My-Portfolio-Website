"use client";

import { ArrowDown, Code2, Database, Download, Github, Linkedin, Mail, Phone, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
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
            <SocialLink href={siteConfig.phone ? `tel:${siteConfig.phone}` : ""} label="Phone" icon={<Phone size={18} />} />
          </div>
        </motion.div>
        <motion.div
          className="glass relative overflow-hidden rounded-[2rem] p-5"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(54,197,240,0.24),transparent_34%),radial-gradient(circle_at_80%_70%,rgba(79,140,255,0.18),transparent_30%)]" />
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-ink">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/hero-showcase.svg"
                alt="Polished developer workspace illustration for Vansh Mittal"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-ink/72 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-cyan">Portfolio Focus</p>
                    <p className="mt-1 font-display text-xl font-semibold text-white">Real software projects</p>
                  </div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cyan text-ink">
                    <Sparkles size={19} />
                  </span>
                </div>
              </div>
            </div>
            <div className="grid gap-3 border-t border-white/10 p-4 sm:grid-cols-3">
              <HeroMetric icon={<Code2 size={16} />} label="Full Stack" value="Web Apps" />
              <HeroMetric icon={<Database size={16} />} label="Data" value="MongoDB + MySQL" />
              <HeroMetric icon={<Sparkles size={16} />} label="AI" value="Gemini API" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroMetric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
      <div className="flex items-center gap-2 text-cyan">
        {icon}
        <span className="text-xs font-semibold uppercase tracking-[0.14em]">{label}</span>
      </div>
      <p className="mt-2 text-sm font-medium text-white">{value}</p>
    </div>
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
