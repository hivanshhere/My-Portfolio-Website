import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, Sparkles } from "lucide-react";
import SocialLinks from "./SocialLinks.jsx";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(36,211,238,0.14),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(79,140,255,0.12),transparent_28%)]" />
      <motion.div
        aria-hidden="true"
        className="absolute left-[7%] top-28 hidden h-28 w-28 rounded-full border border-cyan/25 bg-cyan/5 blur-[1px] sm:block"
        animate={{ y: [0, 18, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-24 right-[8%] hidden h-36 w-36 rounded-full border border-blue/20 bg-blue/5 sm:block"
        animate={{ y: [0, -18, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="section-shell relative grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={item} className="section-kicker inline-flex items-center gap-2 rounded-md border border-cyan/20 bg-cyan/10 px-3 py-2">
            <Sparkles size={15} aria-hidden="true" />
            Full Stack Developer
          </motion.p>
          <motion.h1 variants={item} className="font-display text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I'm Vansh Mittal
          </motion.h1>
          <motion.div variants={item} className="mt-5 flex flex-wrap gap-3 text-lg font-semibold text-slate-200 sm:text-xl">
            <span className="rounded-md border border-cyan/30 bg-cyan/10 px-4 py-2 text-cyan">Full Stack Developer</span>
            <span className="rounded-md border border-blue/30 bg-blue/10 px-4 py-2 text-blue">AI & Data Science</span>
          </motion.div>
          <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            I build practical full-stack applications and software systems while exploring AI-driven solutions.
          </motion.p>
          <motion.div variants={item} className="mt-8 grid max-w-xl gap-3 text-sm text-slate-300 sm:grid-cols-3">
            {["React + APIs", "AI integrations", "Clean UX"].map((label) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2">
                <CheckCircle2 size={16} className="text-cyan" aria-hidden="true" />
                {label}
              </span>
            ))}
          </motion.div>
          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="/resume/Vansh-Mittal-Resume.pdf" download="Vansh-Mittal-Resume.pdf" className="btn-secondary">
              <Download size={18} aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>
          <motion.div variants={item}>
            <SocialLinks className="mt-8" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="relative"
          aria-label="Developer profile visual"
        >
          <motion.div
            aria-hidden="true"
            className="absolute -inset-4 rounded-md bg-cyan/10 blur-3xl"
            animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.04, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="card-spotlight relative rounded-md border border-line bg-panel/85 p-6 shadow-glow">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
            <div className="pointer-events-none absolute inset-x-6 top-16 h-16 bg-gradient-to-b from-cyan/10 to-transparent opacity-60 [animation:scan-line_5s_linear_infinite]" />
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
                <motion.div
                  key={item}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-4 text-center text-sm font-bold text-white"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
