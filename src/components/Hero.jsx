import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import SocialLinks from "./SocialLinks.jsx";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(36,211,238,0.12),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(79,140,255,0.12),transparent_28%)]" />
      <div className="section-shell relative grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="section-kicker">Full Stack Developer</p>
          <h1 className="font-display text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I'm Vansh Mittal
          </h1>
          <div className="mt-5 flex flex-wrap gap-3 text-lg font-semibold text-slate-200 sm:text-xl">
            <span className="rounded-md border border-cyan/30 bg-cyan/10 px-4 py-2 text-cyan">Full Stack Developer</span>
            <span className="rounded-md border border-blue/30 bg-blue/10 px-4 py-2 text-blue">AI & Data Science</span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            I build practical full-stack applications and software systems while exploring AI-driven solutions.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="/resume/Vansh-Mittal-Resume.pdf" download="Vansh-Mittal-Resume.pdf" className="btn-secondary">
              <Download size={18} aria-hidden="true" />
              Download Resume
            </a>
          </div>
          <SocialLinks className="mt-8" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="relative"
          aria-label="Developer profile visual"
        >
          <div className="rounded-md border border-line bg-panel/80 p-6 shadow-glow">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-300" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs font-semibold text-slate-400">vansh.profile.jsx</span>
            </div>
            <pre className="mt-6 overflow-hidden text-sm leading-7 text-slate-300" aria-hidden="true">
              <code>{`const vansh = {
  education: "B.Tech CSE",
  university: "Graphic Era University",
  focus: ["Full Stack", "AI & Data Science"],
  builds: "practical software systems",
};`}</code>
            </pre>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {["React", "Node", "Python"].map((item) => (
                <div key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-4 text-center text-sm font-bold text-white">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
