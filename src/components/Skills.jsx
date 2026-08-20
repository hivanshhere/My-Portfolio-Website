import { motion } from "framer-motion";
import { Braces, Brain, Code, Database, Server, Wrench } from "lucide-react";
import { skillGroups } from "../data/skills.js";
import SectionHeader from "./SectionHeader.jsx";

const icons = {
  Languages: Braces,
  Frontend: Code,
  Backend: Server,
  Databases: Database,
  "AI / ML": Brain,
  Tools: Wrench,
};

export default function Skills() {
  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <section id="skills">
      <div className="section-shell">
        <SectionHeader kicker="Skills" title="Tools I use to build.">
          A focused set of languages, frameworks, databases, and tools used across my web, software, and AI-oriented projects.
        </SectionHeader>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.title];
            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                onPointerMove={handlePointerMove}
                className="card-spotlight rounded-md border border-line bg-panel/70 p-5 transition hover:-translate-y-1 hover:border-cyan/60"
              >
                <div className="flex items-center gap-3">
                  <Icon className="text-cyan" size={22} aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold">{group.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-semibold text-slate-200">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
